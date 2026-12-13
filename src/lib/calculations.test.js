import test from "node:test";
import assert from "node:assert/strict";

import {
  calculateGPA,
  calculateCGPA,
  calculateGroupGPA,
  calculatePredictedCGPA,
  calculateRequiredGPA,
  calculateImprovementCGPA,
  isValidSubject,
} from "./calculations.js";

const subjects = [
  {
    id: "1",
    name: "Mathematics",
    credit: 3,
    grade: "A",
    yearSemester: "1st Year - 1st Semester",
  },
  {
    id: "2",
    name: "English",
    credit: 3,
    grade: "B",
    yearSemester: "1st Year - 1st Semester",
  },
];

test("calculates weighted GPA correctly", () => {
  const result = calculateGPA(subjects);

  assert.equal(result.gpa, 3.38);
  assert.equal(result.totalCredits, 6);
  assert.equal(result.subjectCount, 2);
});

test("includes previous academic results in CGPA", () => {
  const result = calculateCGPA(subjects, 3.5, 30);

  assert.equal(result.cgpa, 3.48);
  assert.equal(result.totalCredits, 36);
});

test("preserves previous CGPA without new subjects", () => {
  const result = calculateCGPA([], 3.25, 60);

  assert.equal(result.cgpa, 3.25);
  assert.equal(result.totalCredits, 60);
});

test("calculates semester GPA", () => {
  const result = calculateGroupGPA(subjects);

  assert.equal(result.length, 1);
  assert.equal(result[0].gpa, 3.38);
});

test("predicts future CGPA", () => {
  const result = calculatePredictedCGPA({
    currentCGPA: 3,
    completedCredits: 60,
    futureGPA: 4,
    futureCredits: 20,
  });

  assert.equal(result, 3.25);
});

test("detects impossible CGPA targets", () => {
  const result = calculateRequiredGPA({
    currentCGPA: 2.5,
    completedCredits: 100,
    targetCGPA: 3.8,
    remainingCredits: 20,
  });

  assert.equal(result.achievable, false);
  assert.ok(result.requiredGPA > 4);
});

test("simulates improvement without lowering grades", () => {
  const result = calculateImprovementCGPA({
    subjects,
    selectedIds: ["1", "2"],
    improvementGrade: "B",
  });

  assert.equal(result.cgpa, 3.38);
});

test("ignores invalid subjects", () => {
  const result = calculateGPA([
    {
      name: "",
      credit: 3,
      grade: "A",
    },
    {
      name: "Invalid",
      credit: -2,
      grade: "A",
    },
  ]);

  assert.equal(result.gpa, 0);
  assert.equal(result.totalCredits, 0);
});

const presetSubjects = [
  ...subjects,
  {
    id: "3",
    name: "Mechanics",
    credit: 4,
    grade: "",
    yearSemester: "1st Year",
    courseCode: "212701",
    type: "core",
  },
  {
    id: "4",
    name: "English (Compulsory)",
    credit: 0,
    grade: "",
    yearSemester: "2nd Year",
    courseCode: "221109",
    type: "compulsory",
    nonCredit: true,
  },
];

test("excludes ungraded and non-credit preset subjects from GPA", () => {
  assert.equal(isValidSubject(presetSubjects[2]), false);
  assert.equal(isValidSubject(presetSubjects[3]), false);
  assert.equal(
    isValidSubject({ ...presetSubjects[3], grade: "A" }),
    false,
  );

  const result = calculateGPA(presetSubjects);

  assert.equal(result.gpa, 3.38);
  assert.equal(result.totalCredits, 6);
  assert.equal(result.subjectCount, 2);
});

test("all-ungraded subjects produce zero GPA but keep previous CGPA", () => {
  const ungradedOnly = presetSubjects.slice(2);

  const gpa = calculateGPA(ungradedOnly);
  assert.equal(gpa.gpa, 0);
  assert.equal(gpa.totalCredits, 0);
  assert.equal(gpa.subjectCount, 0);

  const cgpa = calculateCGPA(ungradedOnly, 3.25, 60);
  assert.equal(cgpa.cgpa, 3.25);
  assert.equal(cgpa.totalCredits, 60);
  assert.equal(cgpa.currentCredits, 0);
  assert.equal(cgpa.subjectCount, 0);
});

test("group GPA ignores periods with only ungraded subjects", () => {
  const groups = calculateGroupGPA(presetSubjects);

  assert.equal(groups.length, 1);
  assert.equal(groups[0].gpa, 3.38);
  assert.equal(groups[0].subjectCount, 2);
});

test("improvement simulation does not count ungraded subjects", () => {
  const result = calculateImprovementCGPA({
    subjects: presetSubjects,
    selectedIds: ["1", "3"],
    improvementGrade: "A+",
  });

  // Subject 1 improves A -> A+; the ungraded selected subject stays excluded.
  assert.equal(result.subjectCount, 2);
  assert.equal(result.totalCredits, 6);
});
