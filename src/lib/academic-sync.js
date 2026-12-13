const ACADEMIC_FIELDS = [
  "university",
  "subjects",
  "previousCGPA",
  "previousCredits",
  "targetCGPA",
  "remainingCredits",
  "universityProfiles",
];

const NUMERIC_PROFILE_FIELDS = [
  "previousCGPA",
  "previousCredits",
  "targetCGPA",
  "remainingCredits",
];

function hasValue(value) {
  return value !== "" && value !== null && value !== undefined;
}

function isMeaningfulSubject(subject) {
  if (!subject || typeof subject !== "object") {
    return false;
  }

  // Ungraded subjects (empty default rows, freshly loaded preset courses)
  // are not meaningful user data on their own — only a chosen grade counts.
  const grade = typeof subject.grade === "string" ? subject.grade.trim() : "";

  if (grade === "") {
    return false;
  }

  if (typeof subject.name === "string" && subject.name.trim() !== "") {
    return true;
  }

  if (grade !== "B+") {
    return true;
  }

  if (hasValue(subject.credit)) {
    const credit = Number(subject.credit);

    if (Number.isFinite(credit) && credit !== 3) {
      return true;
    }
  }

  return false;
}

export function hasMeaningfulAcademicState(state) {
  if (!state || typeof state !== "object") {
    return false;
  }

  const subjects = Array.isArray(state.subjects) ? state.subjects : [];

  if (subjects.some(isMeaningfulSubject)) {
    return true;
  }

  return NUMERIC_PROFILE_FIELDS.some((field) => hasValue(state[field]));
}

export function getAcademicSignature(state) {
  const signature = {};

  for (const field of ACADEMIC_FIELDS) {
    signature[field] = state?.[field] ?? null;
  }

  return JSON.stringify(signature);
}

export function resolveSyncDecision({ cloudState, localState, guestState }) {
  const localMeaningful = hasMeaningfulAcademicState(localState);

  if (!cloudState) {
    if (hasMeaningfulAcademicState(guestState) && !localMeaningful) {
      return "prompt-guest";
    }

    return "ready-new";
  }

  if (getAcademicSignature(cloudState) === getAcademicSignature(localState)) {
    return "adopt-cloud";
  }

  return localMeaningful ? "prompt-conflict" : "adopt-cloud";
}
