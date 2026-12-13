import test from "node:test";
import assert from "node:assert/strict";

import { expandPreset, loadSyllabus, mergePreset } from "./syllabus.js";
import { normalizeSubjects } from "./storage.js";
import { validateAcademicData } from "../../server/academic/academic-validation.js";

function cloudPayload(subjects) {
  return {
    university: "national",
    subjects,
    previousCGPA: "",
    previousCredits: "",
    targetCGPA: "",
    remainingCredits: "",
    universityProfiles: {},
    theme: "light",
    sidebarCollapsed: false,
  };
}

test("preset rows survive storage normalization unchanged", async () => {
  const physics = await loadSyllabus("physics", "2024-2025");
  const rows = expandPreset(
    physics,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "B"] } },
    () => crypto.randomUUID(),
  );

  const normalized = normalizeSubjects(rows, "national");

  assert.equal(normalized.length, rows.length);
  for (let i = 0; i < rows.length; i += 1) {
    assert.equal(normalized[i].courseCode, rows[i].courseCode);
    assert.equal(normalized[i].type, rows[i].type);
    assert.equal(normalized[i].grade, "");
    assert.equal(normalized[i].name, rows[i].name);
    assert.equal(normalized[i].credit, rows[i].credit);
  }

  const bangla = await loadSyllabus("bangla", "2013-2014");
  const banglaRows = expandPreset(
    bangla,
    { years: ["2nd Year"], selectedPackages: { allied: ["sociology-of-bangladesh"] } },
    () => crypto.randomUUID(),
  );
  const normalizedBangla = normalizeSubjects(banglaRows, "national");
  const english = normalizedBangla.find((subject) => subject.courseCode === "221109");
  assert.equal(english.credit, 0);
  assert.equal(english.nonCredit, true);
});

test("grades survive a syllabus reload plus storage round-trip", async () => {
  const physics = await loadSyllabus("physics", "2024-2025");
  const firstLoad = expandPreset(
    physics,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "B"] } },
    () => crypto.randomUUID(),
  ).map((row) =>
    row.courseCode === "212701" ? { ...row, grade: "A+" } : row,
  );

  const secondLoad = expandPreset(
    physics,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "C"] } },
    () => crypto.randomUUID(),
  );

  const merged = normalizeSubjects(mergePreset(firstLoad, secondLoad), "national");
  const mechanics = merged.find((subject) => subject.courseCode === "212701");

  assert.equal(mechanics.grade, "A+");
  assert.equal(mechanics.name, "Mechanics");
});

test("server validation accepts preset payloads for cross-device restore", async () => {
  const physics = await loadSyllabus("physics", "2024-2025");
  const rows = expandPreset(
    physics,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "B"] } },
    () => crypto.randomUUID(),
  ).map((row) => (row.courseCode === "212701" ? { ...row, grade: "A+" } : row));

  const result = validateAcademicData(cloudPayload(normalizeSubjects(rows, "national")));

  assert.equal(result.valid, true);
  const mechanics = result.data.subjects.find(
    (subject) => subject.courseCode === "212701",
  );
  assert.equal(mechanics.grade, "A+");
  const ungraded = result.data.subjects.find(
    (subject) => subject.courseCode === "212703",
  );
  assert.equal(ungraded.grade, "");
  assert.equal(ungraded.type, "core");
});

test("server validation rejects malformed preset fields", async () => {
  const badCode = validateAcademicData(
    cloudPayload([
      {
        id: "bad-1",
        name: "Bad Code",
        credit: 3,
        grade: "A",
        yearSemester: "1st Year",
        courseCode: "123",
        type: "core",
      },
    ]),
  );
  assert.equal(badCode.valid, false);

  const badGrade = validateAcademicData(
    cloudPayload([
      {
        id: "bad-2",
        name: "Bad Grade",
        credit: 3,
        grade: "Z",
        yearSemester: "1st Year",
        courseCode: "212701",
        type: "core",
      },
    ]),
  );
  assert.equal(badGrade.valid, false);
});
