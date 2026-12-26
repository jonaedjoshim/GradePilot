import test from "node:test";
import assert from "node:assert/strict";

import {
  NU_DEPARTMENTS,
  NU_FACULTIES,
  getNuDepartment,
  getNuFaculty,
  isValidNuDepartment,
  listDepartmentsByFaculty,
  loadNuSyllabus,
} from "../data/nu/index.js";

const COURSE_CODE_RE = /^\d{6,7}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_TYPES = new Set(["core", "practical", "compulsory", "optional"]);
const ALLOWED_YEARS = new Set(["1st Year", "2nd Year", "3rd Year", "4th Year"]);

function assertValidCourse(course, context) {
  assert.match(course.code, COURSE_CODE_RE, `${context}: bad course code ${course.code}`);
  assert.equal(typeof course.title, "string", `${context} ${course.code}: title must be a string`);
  assert.ok(course.title.trim().length > 0, `${context} ${course.code}: title must not be empty`);
  assert.equal(typeof course.credits, "number", `${context} ${course.code}: credits must be a number`);
  assert.ok(
    course.credits >= 0 && course.credits <= 10,
    `${context} ${course.code}: credits out of range (${course.credits})`,
  );
  if (course.credits === 0) {
    assert.equal(
      course.nonCredit,
      true,
      `${context} ${course.code}: zero-credit course must be marked nonCredit`,
    );
  }
  assert.ok(ALLOWED_TYPES.has(course.type), `${context} ${course.code}: unknown type ${course.type}`);
}

function assertValidYearDataset(department, session, dataset) {
  assert.equal(dataset.department, department.slug);
  assert.equal(dataset.title, department.title);
  assert.equal(dataset.programme, department.programme);
  assert.equal(dataset.session, session);
  assert.ok(Object.keys(dataset.years).length > 0, `${department.slug}/${session}: no years`);

  if (session === "2013-2014") {
    assert.deepEqual(
      Object.keys(dataset.years).sort(),
      ["1st Year", "2nd Year", "3rd Year", "4th Year"],
      `${department.slug}/${session}: old session must cover all 4 years`,
    );
  }
  if (session === "2024-2025") {
    assert.ok(dataset.years["1st Year"], `${department.slug}/${session}: must cover 1st Year`);
  }

  for (const [yearName, year] of Object.entries(dataset.years)) {
    const context = `${department.slug}/${session}/${yearName}`;
    assert.ok(ALLOWED_YEARS.has(yearName), `${context}: unexpected year key`);
    assert.ok(
      year.sourceUrl.startsWith("https://www.nu.ac.bd/"),
      `${context}: sourceUrl must be an official NU URL`,
    );
    assert.ok(
      year.publishedAt === null || DATE_RE.test(year.publishedAt),
      `${context}: publishedAt must be null or YYYY-MM-DD`,
    );
    assert.ok(year.totalCredits > 0, `${context}: totalCredits must be positive`);
    assert.ok(year.totalMarks > 0, `${context}: totalMarks must be positive`);
    assert.ok(year.courses.length > 0, `${context}: courses must not be empty`);

    const codes = [];
    for (const course of year.courses) {
      assertValidCourse(course, context);
      codes.push(course.code);
    }

    let expectedMin = year.courses.reduce((sum, course) => sum + course.credits, 0);
    let expectedMax = expectedMin;

    const groupIds = new Set();

    const validateGroup = (group) => {
      assert.ok(!groupIds.has(group.id), `${context}: duplicate option group ${group.id}`);
      groupIds.add(group.id);
      assert.ok(group.label.trim().length > 0, `${context}/${group.id}: label must not be empty`);
      assert.ok(
        Number.isInteger(group.choose) && group.choose >= 1,
        `${context}/${group.id}: choose must be a positive integer`,
      );
      assert.ok(
        group.choose <= group.packages.length,
        `${context}/${group.id}: choose (${group.choose}) exceeds packages (${group.packages.length})`,
      );

      const packageIds = new Set();
      const packageSums = [];
      for (const pkg of group.packages) {
        assert.ok(!packageIds.has(pkg.id), `${context}/${group.id}: duplicate package ${pkg.id}`);
        packageIds.add(pkg.id);
        assert.ok(pkg.courses.length > 0, `${context}/${group.id}/${pkg.id}: package must not be empty`);
        let packageCredits = 0;
        for (const course of pkg.courses) {
          assertValidCourse(course, context);
          codes.push(course.code);
          packageCredits += course.credits;
        }
        packageSums.push(packageCredits);
      }

      packageSums.sort((a, b) => a - b);
      return {
        min: packageSums.slice(0, group.choose).reduce((sum, n) => sum + n, 0),
        max: packageSums.slice(-group.choose).reduce((sum, n) => sum + n, 0),
      };
    };

    for (const group of year.optionGroups) {
      const range = validateGroup(group);
      expectedMin += range.min;
      expectedMax += range.max;
    }

    // Exclusive groups are alternatives: exactly one group is taken, so the
    // range contribution is the min/max across the alternative groups.
    const exclusiveGroups = year.exclusiveOptionGroups ?? [];
    if (exclusiveGroups.length > 0) {
      let exclusiveMin = Infinity;
      let exclusiveMax = 0;
      for (const group of exclusiveGroups) {
        const range = validateGroup(group);
        exclusiveMin = Math.min(exclusiveMin, range.min);
        exclusiveMax = Math.max(exclusiveMax, range.max);
      }
      expectedMin += exclusiveMin;
      expectedMax += exclusiveMax;
    }

    assert.equal(
      new Set(codes).size,
      codes.length,
      `${context}: duplicate course code(s) in year dataset`,
    );
    assert.ok(
      year.totalCredits >= expectedMin && year.totalCredits <= expectedMax,
      `${context}: stated totalCredits ${year.totalCredits} outside computed range ${expectedMin}-${expectedMax}`,
    );
  }
}

test("NU registry lists departments with valid slugs and sessions", () => {
  assert.ok(NU_DEPARTMENTS.length >= 8, "Release 1 must have at least 8 departments");
  const slugs = new Set();
  for (const department of NU_DEPARTMENTS) {
    assert.ok(!slugs.has(department.slug), `duplicate department slug ${department.slug}`);
    slugs.add(department.slug);
    assert.ok(isValidNuDepartment(department.slug));
    assert.equal(getNuDepartment(department.slug), department);
    assert.ok(department.sessions.length > 0);
    assert.ok(getNuFaculty(department.faculty), `unknown faculty ${department.faculty}`);
  }
  assert.equal(getNuDepartment("not-a-department"), null);
  assert.equal(isValidNuDepartment("not-a-department"), false);
  assert.equal(NU_FACULTIES.length, 5);
  assert.equal(getNuFaculty("not-a-faculty"), null);

  const groupedSlugs = listDepartmentsByFaculty().flatMap((group) =>
    group.departments.map((department) => department.slug),
  );
  assert.deepEqual(new Set(groupedSlugs), slugs);
});

test("NU loader rejects unknown department/session", async () => {
  await assert.rejects(() => loadNuSyllabus("not-a-department", "2024-2025"));
  await assert.rejects(() => loadNuSyllabus(NU_DEPARTMENTS[0].slug, "1999-2000"));
});

for (const department of NU_DEPARTMENTS) {
  for (const session of department.sessions) {
    test(`NU dataset is valid: ${department.slug}/${session}`, async () => {
      const dataset = await loadNuSyllabus(department.slug, session);
      assertValidYearDataset(department, session, dataset);
    });
  }
}
