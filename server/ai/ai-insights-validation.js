// Pure validation helpers for the AI insights endpoint. The client-supplied
// payload is never trusted: numbers are range-checked here and each
// subject's grade point is recomputed server-side from its grade letter.

const GRADE_POINTS = {
  "A+": 4.0,
  A: 3.75,
  "A-": 3.5,
  "B+": 3.25,
  B: 3.0,
  "B-": 2.75,
  "C+": 2.5,
  C: 2.25,
  D: 2.0,
  F: 0.0,
};

const MAX_SUBJECTS = 200;
const RISK_LEVELS = ["Low", "Medium", "High"];

function toBoundedNumber(value, min, max) {
  if (value === "" || value === null || value === undefined || typeof value === "boolean") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) && number >= min && number <= max
    ? number
    : null;
}

function toShortString(value, maxLength) {
  if (typeof value !== "string") return null;

  const trimmed = value.trim().slice(0, maxLength);

  return trimmed.length > 0 ? trimmed : null;
}

export function sanitizeAcademicPayload(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { valid: false, message: "Invalid academic payload" };
  }

  const currentCGPA = toBoundedNumber(input.currentCGPA, 0, 4);
  const targetCGPA = toBoundedNumber(input.targetCGPA, 0, 4);
  const completedCredits = toBoundedNumber(input.completedCredits, 0, 10000);
  const remainingCredits = toBoundedNumber(input.remainingCredits, 0, 10000);

  if (
    currentCGPA === null ||
    targetCGPA === null ||
    completedCredits === null ||
    remainingCredits === null
  ) {
    return { valid: false, message: "Invalid CGPA or credit values" };
  }

  if (!Array.isArray(input.subjects)) {
    return { valid: false, message: "subjects must be an array" };
  }

  const subjects = [];

  for (const subject of input.subjects.slice(0, MAX_SUBJECTS)) {
    if (!subject || typeof subject !== "object") continue;

    const name = toShortString(subject.name, 120);
    const credit = toBoundedNumber(subject.credit, 0, 30);

    if (!name || credit === null || credit <= 0) continue;
    if (!Object.hasOwn(GRADE_POINTS, subject.grade)) continue;

    subjects.push({
      name,
      credit,
      grade: subject.grade,
      gpa: GRADE_POINTS[subject.grade],
    });
  }

  if (subjects.length === 0) {
    return { valid: false, message: "At least one valid subject is required" };
  }

  return {
    valid: true,
    data: {
      currentCGPA,
      targetCGPA,
      completedCredits,
      remainingCredits,
      subjects,
    },
  };
}

export function sanitizeAIResult(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const status = toShortString(value.status, 40);
  const verdict = toShortString(value.verdict, 500);
  const requiredGPA = toBoundedNumber(value.requiredGPA, -1, 4);

  if (!status || !verdict || requiredGPA === null) return null;
  if (!RISK_LEVELS.includes(value.riskLevel)) return null;

  const toStringList = (list, maxItems, maxLength) =>
    Array.isArray(list)
      ? list
          .map((item) => toShortString(item, maxLength))
          .filter(Boolean)
          .slice(0, maxItems)
      : [];

  const weakAreas = toStringList(value.weakAreas, 20, 120);
  const suggestions = toStringList(value.suggestions, 20, 300);

  if (suggestions.length === 0) return null;

  return {
    status,
    requiredGPA: Number(requiredGPA.toFixed(2)),
    riskLevel: value.riskLevel,
    weakAreas,
    suggestions,
    verdict,
  };
}
