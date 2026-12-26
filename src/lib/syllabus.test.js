import test from "node:test";
import assert from "node:assert/strict";

import {
  expandPreset,
  getStalePresetSubjects,
  getSyllabusProgress,
  listDepartments,
  loadSyllabus,
  mergePreset,
  mergePresetForYears,
  sortSubjectsByPeriod,
  suggestSession,
} from "./syllabus.js";

function createIdFactory(prefix = "row") {
  let counter = 0;
  return () => `${prefix}-${++counter}`;
}

test("listDepartments returns a defensive copy of the registry", () => {
  const departments = listDepartments();
  assert.ok(departments.length >= 8);
  assert.ok(departments.some((department) => department.slug === "physics"));

  departments[0].sessions.push("1999-2000");
  assert.ok(!listDepartments()[0].sessions.includes("1999-2000"));
});

test("loadSyllabus loads a registered dataset", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  assert.equal(dataset.department, "physics");
  assert.equal(dataset.session, "2024-2025");
  await assert.rejects(() => loadSyllabus("physics", "1999-2000"));
});

test("suggestSession maps admission years to syllabus sessions", () => {
  assert.equal(suggestSession(2024), "2024-2025");
  assert.equal(suggestSession("2025-2026"), "2024-2025");
  assert.equal(suggestSession(2023), "2013-2014");
  assert.equal(suggestSession("2019-2020"), "2013-2014");
  assert.equal(suggestSession(" 2024-25 "), "2024-2025");
  assert.equal(suggestSession(""), null);
  assert.equal(suggestSession("unknown"), null);
  assert.equal(suggestSession(null), null);
  assert.equal(suggestSession(undefined), null);
});

test("expandPreset loads fixed courses plus selected packages, ungraded", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const rows = expandPreset(
    dataset,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "C"] } },
    createIdFactory(),
  );

  assert.equal(rows.length, 11);
  assert.deepEqual(
    rows.map((row) => row.courseCode),
    [
      "212701",
      "212703",
      "212705",
      "212706",
      "219901",
      "219903",
      "219904",
      "213709",
      "213711",
      "213607",
      "213610",
    ],
  );
  assert.ok(rows.every((row) => row.grade === ""));
  assert.ok(rows.every((row) => row.yearSemester === "1st Year"));
  assert.equal(rows.reduce((sum, row) => sum + row.credit, 0), 36);
  assert.deepEqual(rows[0], {
    id: "row-1",
    name: "Mechanics",
    credit: 4,
    grade: "",
    yearSemester: "1st Year",
    courseCode: "212701",
    type: "core",
    departmentSlug: "physics",
  });
  assert.equal(rows.find((row) => row.courseCode === "212706").type, "practical");
  assert.equal(rows.find((row) => row.courseCode === "219904").type, "practical");
  assert.equal(rows.find((row) => row.courseCode === "219901").type, "compulsory");
});

test("expandPreset without package selection loads only fixed courses", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const rows = expandPreset(dataset, { years: ["1st Year"] }, createIdFactory());
  assert.equal(rows.length, 7);
  assert.ok(!rows.some((row) => row.courseCode === "213709"));
});

test("expandPreset supports multiple years and keeps non-credit flag", async () => {
  const dataset = await loadSyllabus("bangla", "2013-2014");
  const rows = expandPreset(
    dataset,
    { years: ["2nd Year"], selectedPackages: { allied: ["sociology-of-bangladesh"] } },
    createIdFactory(),
  );

  const english = rows.find((row) => row.courseCode === "221109");
  assert.equal(english.credit, 0);
  assert.equal(english.nonCredit, true);
  assert.equal(english.type, "compulsory");
  assert.ok(rows.some((row) => row.courseCode === "222009"));
  assert.ok(!rows.some((row) => row.courseCode === "222115"));
  assert.ok(rows.some((row) => row.courseCode === "221909"));
});

test("expandPreset rejects unknown years, packages, and over-selection", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");

  assert.throws(
    () => expandPreset(dataset, { years: ["5th Year"] }, createIdFactory()),
    /Unknown year/,
  );
  assert.throws(
    () =>
      expandPreset(
        dataset,
        { years: ["1st Year"], selectedPackages: { allied: ["Z"] } },
        createIdFactory(),
      ),
    /Unknown package/,
  );
  assert.throws(
    () =>
      expandPreset(
        dataset,
        { years: ["1st Year"], selectedPackages: { allied: ["A", "B", "C"] } },
        createIdFactory(),
      ),
    /at most 2/,
  );
  assert.throws(() => expandPreset(null), /requires a syllabus dataset/);
});

test("expandPreset expands only the chosen exclusive group", () => {
  const course = (code) => ({
    code,
    title: `Course ${code}`,
    credits: 4,
    type: "core",
  });
  const dataset = {
    department: "test-dept",
    session: "2024-2025",
    years: {
      "1st Year": {
        courses: [course("100001")],
        optionGroups: [],
        exclusiveOptionGroups: [
          {
            id: "group-a",
            label: "Group-A (Any Two)",
            choose: 2,
            packages: [
              { id: "a1", label: "A1", courses: [course("100101")] },
              { id: "a2", label: "A2", courses: [course("100102")] },
            ],
          },
          {
            id: "group-b",
            label: "Group-B (Any One)",
            choose: 1,
            packages: [
              { id: "b1", label: "B1", courses: [course("100201")] },
              { id: "b2", label: "B2", courses: [course("100202")] },
            ],
          },
        ],
      },
    },
  };

  const rows = expandPreset(
    dataset,
    {
      years: ["1st Year"],
      selectedPackages: { "group-b": ["b2"] },
      selectedExclusiveGroups: ["group-b"],
    },
    createIdFactory(),
  );
  assert.deepEqual(
    rows.map((row) => row.courseCode),
    ["100001", "100202"],
  );

  assert.throws(
    () =>
      expandPreset(
        dataset,
        {
          years: ["1st Year"],
          selectedPackages: { "group-b": ["b2"] },
          selectedExclusiveGroups: ["group-a", "group-b"],
        },
        createIdFactory(),
      ),
    /At most one exclusive group/,
  );
});

test("mergePreset preserves grades by courseCode and keeps custom subjects", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const incoming = expandPreset(
    dataset,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "B"] } },
    createIdFactory(),
  );

  const existing = [
    {
      id: "keep-mechanics",
      name: "Old Mechanics Name",
      credit: 3,
      grade: "A+",
      yearSemester: "1st Year",
      courseCode: "212701",
      type: "core",
    },
    {
      id: "removed-course",
      name: "Removed Course",
      credit: 2,
      grade: "B",
      yearSemester: "1st Year",
      courseCode: "212799",
      type: "core",
    },
    {
      id: "custom-1",
      name: "My Custom Subject",
      credit: 3,
      grade: "A-",
      yearSemester: "1st Year",
      courseCode: null,
      type: "custom",
    },
  ];

  const merged = mergePreset(existing, incoming);
  const mechanics = merged.find((row) => row.courseCode === "212701");
  assert.equal(mechanics.id, "keep-mechanics");
  assert.equal(mechanics.grade, "A+");
  assert.equal(mechanics.name, "Mechanics");
  assert.equal(mechanics.credit, 4);

  const removed = merged.find((row) => row.id === "removed-course");
  assert.equal(removed.courseCode, null);
  assert.equal(removed.type, "custom");
  assert.equal(removed.grade, "B");
  assert.equal(removed.name, "Removed Course");

  const custom = merged.find((row) => row.id === "custom-1");
  assert.equal(custom.name, "My Custom Subject");
  assert.equal(custom.grade, "A-");
  assert.equal(custom.courseCode, null);

  const presetCodes = merged.map((row) => row.courseCode).filter(Boolean);
  assert.equal(new Set(presetCodes).size, presetCodes.length);
  assert.equal(merged.length, incoming.length + 2);
});

test("mergePreset drops empty placeholder subjects but keeps named or graded customs", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const incoming = expandPreset(
    dataset,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "B"] } },
    createIdFactory(),
  );

  const emptyPlaceholder = (id) => ({
    id,
    name: "",
    credit: 3,
    grade: "",
    yearSemester: "1st Year",
    courseCode: null,
    type: "custom",
  });

  const existing = [
    emptyPlaceholder("empty-1"),
    emptyPlaceholder("empty-2"),
    emptyPlaceholder("empty-3"),
    {
      id: "named-ungraded",
      name: "My Subject",
      credit: 3,
      grade: "",
      yearSemester: "2nd Year",
      courseCode: null,
      type: "custom",
    },
    {
      id: "unnamed-graded",
      name: "",
      credit: 3,
      grade: "A",
      yearSemester: "1st Year",
      courseCode: null,
      type: "custom",
    },
  ];

  const merged = mergePreset(existing, incoming);
  const ids = merged.map((subject) => subject.id);

  assert.ok(!ids.includes("empty-1"));
  assert.ok(!ids.includes("empty-2"));
  assert.ok(!ids.includes("empty-3"));
  assert.ok(ids.includes("named-ungraded"));
  assert.ok(ids.includes("unnamed-graded"));
  assert.equal(merged.length, incoming.length + 2);
});

test("mergePreset keeps a switched package's grades by code", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const firstLoad = expandPreset(
    dataset,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "B"] } },
    createIdFactory(),
  ).map((row) => (row.courseCode === "212807" ? { ...row, grade: "B+" } : row));

  const secondLoad = expandPreset(
    dataset,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "C"] } },
    createIdFactory("second"),
  );
  const merged = mergePreset(firstLoad, secondLoad);
  const switchedOut = firstLoad.find((row) => row.courseCode === "212807");
  const kept = merged.find((row) => row.id === switchedOut.id);
  assert.equal(kept.grade, "B+");
  assert.equal(kept.courseCode, null);
  assert.equal(kept.type, "custom");
  assert.ok(merged.some((row) => row.courseCode === "213607"));
});

test("mergePresetForYears replaces stale preset rows but keeps other years", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const firstLoad = expandPreset(
    dataset,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "B"] } },
    createIdFactory(),
  );
  const otherYear = {
    id: "other-year",
    name: "Kept",
    credit: 4,
    grade: "",
    yearSemester: "2nd Year",
    courseCode: "299999",
    type: "core",
  };
  const existing = [...firstLoad, otherYear];

  const secondLoad = expandPreset(
    dataset,
    { years: ["1st Year"], selectedPackages: { allied: ["A", "C"] } },
    createIdFactory("second"),
  );

  const stale = getStalePresetSubjects(existing, secondLoad);
  const staleIds = new Set(stale.map((subject) => subject.id));
  assert.ok(stale.some((subject) => subject.courseCode === "212807"));
  assert.ok(stale.every((subject) => subject.yearSemester === "1st Year"));

  const replaced = mergePresetForYears(existing, secondLoad, {
    replaceStale: true,
  });
  for (const id of staleIds) {
    assert.ok(!replaced.some((subject) => subject.id === id));
  }
  assert.ok(replaced.some((subject) => subject.id === "other-year"));
  assert.ok(replaced.some((subject) => subject.courseCode === "213607"));

  const kept = mergePresetForYears(existing, secondLoad, { replaceStale: false });
  for (const id of staleIds) {
    const row = kept.find((subject) => subject.id === id);
    assert.equal(row.courseCode, null);
    assert.equal(row.type, "custom");
  }
  assert.ok(kept.some((subject) => subject.id === "other-year"));
});

test("sortSubjectsByPeriod orders by academic period and stays stable within a period", () => {
  const subjects = [
    { id: "y2", yearSemester: "2nd Year" },
    { id: "y1a", yearSemester: "1st Year" },
    { id: "y4", yearSemester: "4th Year" },
    { id: "y1b", yearSemester: "1st Year" },
    { id: "unknown", yearSemester: "Summer" },
    { id: "y3", yearSemester: "3rd Year" },
  ];

  assert.deepEqual(
    sortSubjectsByPeriod(subjects).map((subject) => subject.id),
    ["y1a", "y1b", "y2", "y3", "y4", "unknown"],
  );
});

test("mergePresetForYears keeps period order when untouched years exist", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const otherYear = {
    id: "other-year",
    name: "Kept",
    credit: 4,
    grade: "",
    yearSemester: "2nd Year",
    courseCode: "299999",
    type: "core",
  };
  const incoming = expandPreset(
    dataset,
    { years: ["1st Year"] },
    createIdFactory("incoming"),
  );

  const merged = mergePresetForYears([otherYear], incoming);

  assert.equal(merged.at(-1).id, "other-year");
  assert.ok(
    merged
      .slice(0, -1)
      .every((subject) => subject.yearSemester === "1st Year"),
  );
});

test("mergePresetForYears treats other-department preset rows as stale", async () => {
  const dataset = await loadSyllabus("physics", "2024-2025");
  const incoming = expandPreset(
    dataset,
    { years: ["1st Year"] },
    createIdFactory("incoming"),
  );

  const otherDepartment = {
    id: "acct-y2",
    name: "Advanced Accounting",
    credit: 4,
    grade: "B+",
    yearSemester: "2nd Year",
    courseCode: "222501",
    type: "core",
    departmentSlug: "accounting",
  };
  const legacyNoSlug = {
    id: "legacy-y2",
    name: "Legacy Course",
    credit: 4,
    grade: "",
    yearSemester: "2nd Year",
    courseCode: "299998",
    type: "core",
  };
  const existing = [otherDepartment, legacyNoSlug];

  const stale = getStalePresetSubjects(existing, incoming);
  assert.deepEqual(
    stale.map((subject) => subject.id),
    ["acct-y2"],
  );

  const replaced = mergePresetForYears(existing, incoming, {
    replaceStale: true,
  });
  assert.ok(!replaced.some((subject) => subject.id === "acct-y2"));
  assert.ok(replaced.some((subject) => subject.id === "legacy-y2"));

  const kept = mergePresetForYears(existing, incoming, {
    replaceStale: false,
  });
  const demoted = kept.find((subject) => subject.id === "acct-y2");
  assert.equal(demoted.courseCode, null);
  assert.equal(demoted.type, "custom");
  assert.equal(demoted.grade, "B+");
  assert.equal(demoted.departmentSlug, undefined);
});

test("getSyllabusProgress counts only graded preset subjects in the period", () => {
  const subjects = [
    { id: "1", courseCode: "212701", grade: "A+", credit: 4, yearSemester: "1st Year" },
    { id: "2", courseCode: "212703", grade: "", credit: 4, yearSemester: "1st Year" },
    { id: "3", courseCode: null, grade: "A", credit: 3, yearSemester: "1st Year" },
    { id: "4", courseCode: "222701", grade: "B", credit: 4, yearSemester: "2nd Year" },
  ];

  assert.deepEqual(getSyllabusProgress(subjects, "1st Year"), {
    graded: 1,
    total: 2,
    gradedCredits: 4,
    totalCredits: 8,
    complete: false,
  });

  const completed = subjects.map((subject) =>
    subject.id === "2" ? { ...subject, grade: "B-" } : subject,
  );
  assert.equal(getSyllabusProgress(completed, "1st Year").complete, true);
  assert.deepEqual(getSyllabusProgress([], "1st Year"), {
    graded: 0,
    total: 0,
    gradedCredits: 0,
    totalCredits: 0,
    complete: false,
  });
});

test("getSyllabusProgress ignores zero-credit preset subjects", () => {
  const subjects = [
    {
      id: "1",
      courseCode: "212701",
      grade: "A+",
      credit: 4,
      yearSemester: "1st Year",
    },
    {
      id: "2",
      courseCode: "221109",
      grade: "",
      credit: 0,
      yearSemester: "1st Year",
      nonCredit: true,
    },
  ];

  assert.deepEqual(getSyllabusProgress(subjects, "1st Year"), {
    graded: 1,
    total: 1,
    gradedCredits: 4,
    totalCredits: 4,
    complete: true,
  });
});
