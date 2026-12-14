const GRADE_POINTS = new Set([
  "A+",
  "A",
  "A-",
  "B+",
  "B",
  "B-",
  "C+",
  "C",
  "D",
  "F",
]);

const UNIVERSITY_PERIODS = {
  national: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
  other: Array.from({ length: 12 }, (_, index) => `Semester ${index + 1}`),
};

const PROFILE_FIELDS = [
  "subjects",
  "previousCGPA",
  "previousCredits",
  "targetCGPA",
  "remainingCredits",
];

const MAX_SUBJECTS = 500;

function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.getPrototypeOf(value) === Object.prototype
  );
}

function isValidNumber(value, minimum, maximum = Infinity) {
  if (value === "" || value === null || value === undefined) {
    return true;
  }

  if (typeof value !== "string" && typeof value !== "number") {
    return false;
  }

  if (typeof value === "string" && !value.trim()) {
    return false;
  }

  const number = Number(value);

  return Number.isFinite(number) && number >= minimum && number <= maximum;
}

function normalizeNumber(value) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  return String(Number(value));
}

const SUBJECT_TYPES = new Set(["core", "practical", "compulsory", "optional", "custom"]);

// 2024-2025 second-year syllabi use 7-digit codes (e.g. 8222551) alongside
// the older 6-digit ones.
const COURSE_CODE_RE = /^\d{6,7}$/;

// NU department slugs ("accounting", "finance-and-banking", ...) identify
// which syllabus a preset subject came from, so a later load for a different
// department can recognize (and offer to replace) stale preset rows.
const DEPARTMENT_SLUG_RE = /^[a-z0-9][a-z0-9-]{0,49}$/;

function validateSubject(subject, university) {
  if (!isPlainObject(subject)) {
    return null;
  }

  if (
    typeof subject.id !== "string" ||
    !subject.id.trim() ||
    subject.id.length > 150
  ) {
    return null;
  }

  if (typeof subject.name !== "string" || subject.name.length > 150) {
    return null;
  }

  if (!isValidNumber(subject.credit, 0, 30)) {
    return null;
  }

  if (
    subject.credit === "" ||
    subject.credit === null ||
    subject.credit === undefined
  ) {
    return null;
  }

  // Ungraded syllabus subjects carry grade "" until the student picks a grade.
  if (subject.grade !== "" && !GRADE_POINTS.has(subject.grade)) {
    return null;
  }

  let courseCode = null;
  if (subject.courseCode !== null && subject.courseCode !== undefined) {
    if (typeof subject.courseCode !== "string" || !COURSE_CODE_RE.test(subject.courseCode)) {
      return null;
    }
    courseCode = subject.courseCode;
  }

  let type = "custom";
  if (subject.type !== null && subject.type !== undefined) {
    if (!SUBJECT_TYPES.has(subject.type)) {
      return null;
    }
    type = subject.type;
  }

  if (subject.nonCredit !== undefined && typeof subject.nonCredit !== "boolean") {
    return null;
  }

  let departmentSlug;
  if (subject.departmentSlug !== undefined && subject.departmentSlug !== null) {
    if (
      typeof subject.departmentSlug !== "string" ||
      !DEPARTMENT_SLUG_RE.test(subject.departmentSlug)
    ) {
      return null;
    }
    departmentSlug = subject.departmentSlug;
  }

  if (!UNIVERSITY_PERIODS[university].includes(subject.yearSemester)) {
    return null;
  }

  return {
    id: subject.id,
    name: subject.name,
    credit: Number(subject.credit),
    grade: subject.grade,
    yearSemester: subject.yearSemester,
    courseCode,
    type,
    ...(subject.nonCredit === true ? { nonCredit: true } : {}),
    ...(departmentSlug ? { departmentSlug } : {}),
  };
}

function validateProfile(profile, university) {
  if (!isPlainObject(profile)) {
    return null;
  }

  if (
    !Array.isArray(profile.subjects) ||
    profile.subjects.length > MAX_SUBJECTS
  ) {
    return null;
  }

  const subjects = [];
  const subjectIds = new Set();

  for (const subject of profile.subjects) {
    const validated = validateSubject(subject, university);

    if (!validated || subjectIds.has(validated.id)) {
      return null;
    }

    subjectIds.add(validated.id);
    subjects.push(validated);
  }

  const numericFields = {
    previousCGPA: [0, 4],
    previousCredits: [0, 10000],
    targetCGPA: [0, 4],
    remainingCredits: [0, 10000],
  };

  const normalized = { subjects };

  for (const [field, [minimum, maximum]] of Object.entries(numericFields)) {
    if (!isValidNumber(profile[field], minimum, maximum)) {
      return null;
    }

    normalized[field] = normalizeNumber(profile[field]);
  }

  return normalized;
}

export function validateAcademicData(data) {
  if (!isPlainObject(data)) {
    return {
      valid: false,
      message: "Academic data must be a valid object",
    };
  }

  const university = data.university;

  if (!Object.hasOwn(UNIVERSITY_PERIODS, university)) {
    return {
      valid: false,
      message: "Invalid university type",
    };
  }

  const currentProfile = validateProfile(data, university);

  if (!currentProfile) {
    return {
      valid: false,
      message: "Invalid academic subjects or profile values",
    };
  }

  const savedProfiles = data.universityProfiles ?? {};

  if (!isPlainObject(savedProfiles)) {
    return {
      valid: false,
      message: "Invalid university profiles",
    };
  }

  const universityProfiles = {};

  for (const profileUniversity of Object.keys(savedProfiles)) {
    if (!Object.hasOwn(UNIVERSITY_PERIODS, profileUniversity)) {
      return {
        valid: false,
        message: "Unsupported university profile",
      };
    }

    const profile = validateProfile(
      savedProfiles[profileUniversity],
      profileUniversity,
    );

    if (!profile) {
      return {
        valid: false,
        message: `Invalid ${profileUniversity} university profile`,
      };
    }

    universityProfiles[profileUniversity] = profile;
  }

  if (
    data.theme !== undefined &&
    data.theme !== "light" &&
    data.theme !== "dark"
  ) {
    return {
      valid: false,
      message: "Invalid theme preference",
    };
  }

  if (
    data.sidebarCollapsed !== undefined &&
    typeof data.sidebarCollapsed !== "boolean"
  ) {
    return {
      valid: false,
      message: "Invalid sidebar preference",
    };
  }

  const normalized = {
    university,
    ...currentProfile,
    universityProfiles,
    theme: data.theme === "dark" ? "dark" : "light",
    sidebarCollapsed: data.sidebarCollapsed === true,
  };

  return {
    valid: true,
    data: normalized,
  };
}

export function getAcademicProfileFields() {
  return [...PROFILE_FIELDS];
}
