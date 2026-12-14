import test from "node:test";
import assert from "node:assert/strict";

import { normalizeSubjects, validateAcademicState } from "./storage.js";
import { DEFAULT_SUBJECT } from "../data/gradeData.js";

const defaults = {
  subjects: [],
  previousCGPA: "",
  previousCredits: "",
  targetCGPA: "",
  remainingCredits: "",
  theme: "light",
  sidebarCollapsed: false,
  aiInsights: null,
  aiLoading: false,
};

test("migrates subjects without semester data", () => {
  const subjects = normalizeSubjects([
    {
      id: "1",
      name: "Mathematics",
      credit: 3,
      grade: "A",
    },
  ]);

  assert.equal(subjects.length, 1);
  assert.equal(subjects[0].yearSemester, "1st Year");
});

test("preserves valid academic data", () => {
  const result = validateAcademicState(
    {
      subjects: [],
      previousCGPA: "3.25",
      previousCredits: "60",
      theme: "dark",
      sidebarCollapsed: true,
    },
    defaults,
  );

  assert.equal(result.previousCGPA, "3.25");
  assert.equal(result.previousCredits, "60");
  assert.equal(result.theme, "dark");
  assert.equal(result.sidebarCollapsed, true);
});

test("rejects invalid CGPA values", () => {
  const result = validateAcademicState(
    {
      previousCGPA: "5.50",
      previousCredits: "-10",
    },
    defaults,
  );

  assert.equal(result.previousCGPA, "");
  assert.equal(result.previousCredits, "");
});

test("rejects invalid theme values", () => {
  const result = validateAcademicState(
    {
      theme: "unknown",
    },
    defaults,
  );

  assert.equal(result.theme, "light");
});

test("removes invalid subjects", () => {
  const subjects = normalizeSubjects([
    null,
    "invalid",
    {
      id: "1",
      name: "English",
      credit: 3,
      grade: "B+",
    },
  ]);

  assert.equal(subjects.length, 1);
});

test("generates unique subject IDs", () => {
  const subjects = normalizeSubjects([
    {
      id: "same-id",
      name: "Math",
      credit: 3,
      grade: "A",
    },
    {
      id: "same-id",
      name: "English",
      credit: 3,
      grade: "B",
    },
  ]);

  assert.notEqual(subjects[0].id, subjects[1].id);
});

test("removes temporary AI state", () => {
  const result = validateAcademicState(
    {
      aiInsights: { status: "High" },
      aiLoading: true,
    },
    defaults,
  );

  assert.equal(result.aiInsights, null);
  assert.equal(result.aiLoading, false);
});

test("default subject starts ungraded and custom", () => {
  const subject = DEFAULT_SUBJECT();

  assert.equal(subject.grade, "");
  assert.equal(subject.courseCode, null);
  assert.equal(subject.type, "custom");
  assert.equal(typeof subject.id, "string");
});

test("migrates legacy subjects with syllabus fields and no invented grade", () => {
  const subjects = normalizeSubjects([
    {
      id: "legacy-1",
      name: "Mathematics",
      credit: 3,
      grade: "A",
    },
    {
      id: "legacy-2",
      name: "No Grade Subject",
      credit: 4,
    },
  ]);

  assert.equal(subjects[0].courseCode, null);
  assert.equal(subjects[0].type, "custom");
  assert.equal(subjects[0].grade, "A");

  assert.equal(subjects[1].grade, "");
  assert.equal(subjects[1].courseCode, null);
  assert.equal(subjects[1].type, "custom");
});

test("preserves ungraded preset subjects including non-credit courses", () => {
  const subjects = normalizeSubjects([
    {
      id: "preset-1",
      name: "Mechanics",
      credit: 4,
      grade: "",
      yearSemester: "1st Year",
      courseCode: "212701",
      type: "core",
    },
    {
      id: "preset-2",
      name: "English (Compulsory)",
      credit: 0,
      grade: "",
      yearSemester: "2nd Year",
      courseCode: "221109",
      type: "compulsory",
      nonCredit: true,
    },
    {
      id: "preset-3",
      name: "Bad Code Subject",
      credit: 3,
      grade: "Z",
      yearSemester: "1st Year",
      courseCode: "123",
      type: "bogus",
    },
  ]);

  assert.equal(subjects[0].grade, "");
  assert.equal(subjects[0].courseCode, "212701");
  assert.equal(subjects[0].type, "core");

  assert.equal(subjects[1].credit, 0);
  assert.equal(subjects[1].nonCredit, true);
  assert.equal(subjects[1].courseCode, "221109");

  assert.equal(subjects[2].grade, "");
  assert.equal(subjects[2].courseCode, null);
  assert.equal(subjects[2].type, "custom");
});

test("non-credit subjects without a valid credit stay at zero", () => {
  const subjects = normalizeSubjects([
    {
      id: "non-credit",
      name: "English (Compulsory)",
      credit: "",
      grade: "",
      yearSemester: "1st Year",
      courseCode: "221109",
      type: "compulsory",
      nonCredit: true,
    },
    {
      id: "custom-blank-credit",
      name: "Custom",
      credit: "",
      grade: "",
      yearSemester: "1st Year",
      courseCode: null,
      type: "custom",
    },
  ]);

  assert.equal(subjects[0].credit, 0);
  assert.equal(subjects[1].credit, 3);
});
