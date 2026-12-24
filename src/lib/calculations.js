import { GRADE_POINTS } from "../data/gradeData.js";
import {
  calculateRequiredGPA as calculateRequiredGPACore,
  predictCGPA as predictCGPACore,
} from "./predictions.js";

export const MAX_GPA = 4.0;

// A subject counts toward GPA/CGPA only when it has a name, a real grade,
// and positive credit. Ungraded preset subjects (grade "") and non-credit
// courses (credit 0) are therefore excluded from every calculation below.
export function isValidSubject(subject) {
  if (!subject || typeof subject !== "object") {
    return false;
  }

  const name = typeof subject.name === "string" ? subject.name.trim() : "";

  const credit = Number(subject.credit);

  return (
    name.length > 0 &&
    Object.hasOwn(GRADE_POINTS, subject.grade) &&
    Number.isFinite(credit) &&
    credit > 0
  );
}

export function getValidSubjects(subjects = []) {
  if (!Array.isArray(subjects)) {
    return [];
  }

  return subjects.filter(isValidSubject);
}

export function calculateGPA(subjects = []) {
  const validSubjects = getValidSubjects(subjects);

  const weightedSum = validSubjects.reduce((total, subject) => {
    const credit = Number(subject.credit);
    const gradePoint = GRADE_POINTS[subject.grade];

    return total + gradePoint * credit;
  }, 0);

  const totalCredits = validSubjects.reduce(
    (total, subject) => total + Number(subject.credit),
    0,
  );

  const gpa = totalCredits > 0 ? weightedSum / totalCredits : 0;

  return {
    gpa: Number(gpa.toFixed(2)),
    totalCredits,
    weightedSum,
    subjectCount: validSubjects.length,
  };
}

export function calculateCGPA(subjects = []) {
  const current = calculateGPA(subjects);

  return {
    cgpa: Number(current.gpa.toFixed(2)),
    totalCredits: current.totalCredits,
    weightedSum: current.weightedSum,
    subjectCount: current.subjectCount,
    currentGPA: current.gpa,
    currentCredits: current.totalCredits,
  };
}

export function calculateGroupGPA(subjects = [], groupKey = "yearSemester") {
  const groups = {};

  for (const subject of getValidSubjects(subjects)) {
    const groupName = subject[groupKey] || "Uncategorized";

    if (!groups[groupName]) {
      groups[groupName] = [];
    }

    groups[groupName].push(subject);
  }

  return Object.entries(groups).map(([name, groupSubjects]) => ({
    name,
    ...calculateGPA(groupSubjects),
  }));
}

// The prediction formulas live in predictions.js (single source); these
// wrappers only adapt their return shape to this module's existing API.
export function calculatePredictedCGPA({
  currentCGPA,
  completedCredits,
  futureGPA,
  futureCredits,
}) {
  const result = predictCGPACore({
    currentCGPA,
    completedCredits,
    expectedGPA: futureGPA,
    futureCredits,
  });

  return result ? Number(result.cgpa.toFixed(2)) : null;
}

export function calculateRequiredGPA(input) {
  const result = calculateRequiredGPACore(input);

  if (!result) {
    return null;
  }

  return {
    requiredGPA: Number(result.requiredGPA.toFixed(2)),
    achievable: result.achievable,
    alreadyAchievable: result.alreadySecured,
  };
}

export function calculateImprovementCGPA({
  subjects = [],
  selectedIds = [],
  improvementGrade = "B",
}) {
  if (!Object.hasOwn(GRADE_POINTS, improvementGrade)) {
    return null;
  }

  const selected = new Set(selectedIds);
  const improvementPoint = GRADE_POINTS[improvementGrade];

  const improvedSubjects = subjects.map((subject) => {
    if (!selected.has(subject.id) || !isValidSubject(subject)) {
      return subject;
    }

    const currentPoint = GRADE_POINTS[subject.grade];

    if (currentPoint >= improvementPoint) {
      return subject;
    }

    return {
      ...subject,
      grade: improvementGrade,
    };
  });

  return calculateCGPA(improvedSubjects);
}
