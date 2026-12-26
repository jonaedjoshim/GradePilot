import { NU_DEPARTMENTS, loadNuSyllabus } from "../data/nu/index.js";
import {
  NATIONAL_UNIVERSITY_YEARS,
  UNIVERSITY_SEMESTERS,
} from "../data/universityData.js";

const PERIOD_ORDER = [...NATIONAL_UNIVERSITY_YEARS, ...UNIVERSITY_SEMESTERS];

/**
 * Order subjects by academic period (1st Year … 4th Year, then Semester 1 …
 * Semester 12) while preserving the existing order inside each period.
 * Unknown periods keep their relative order after the known ones.
 */
export function sortSubjectsByPeriod(subjects = [], periods = PERIOD_ORDER) {
  const order = new Map(periods.map((period, index) => [period, index]));

  return subjects
    .map((subject, index) => ({ subject, index }))
    .sort((a, b) => {
      const aOrder = order.get(a.subject?.yearSemester) ?? periods.length;
      const bOrder = order.get(b.subject?.yearSemester) ?? periods.length;

      return aOrder - bOrder || a.index - b.index;
    })
    .map(({ subject }) => subject);
}

export function listDepartments() {
  return NU_DEPARTMENTS.map((department) => ({
    ...department,
    sessions: [...department.sessions],
  }));
}

export function loadSyllabus(slug, session) {
  return loadNuSyllabus(slug, session);
}

export function suggestSession(admission) {
  let year = null;

  if (typeof admission === "number" && Number.isInteger(admission)) {
    year = admission;
  } else if (typeof admission === "string") {
    const match = admission.trim().match(/^(\d{4})/);
    if (match) {
      year = Number(match[1]);
    }
  }

  if (year === null || year < 1900 || year > 2100) {
    return null;
  }

  return year >= 2024 ? "2024-2025" : "2013-2014";
}

function toSubjectRow(course, yearName, createId, departmentSlug) {
  return {
    id: createId(),
    name: course.title,
    credit: course.credits,
    grade: "",
    yearSemester: yearName,
    courseCode: course.code,
    type: course.type,
    ...(course.nonCredit ? { nonCredit: true } : {}),
    ...(typeof departmentSlug === "string" && departmentSlug
      ? { departmentSlug }
      : {}),
  };
}

/**
 * Expand a syllabus dataset into flat subject rows for the selected years and
 * optional packages. Rows are ungraded (`grade: ""`); ungraded subjects are
 * excluded from GPA/CGPA by the calculation layer.
 *
 * @param {object} dataset dataset returned by loadSyllabus()
 * @param {object} [selections]
 * @param {string[]} [selections.years] defaults to every year in the dataset
 * @param {Record<string, string[]>} [selections.selectedPackages]
 *   map of option-group id -> selected package ids
 * @param {string[]} [selections.selectedExclusiveGroups]
 *   ids of the chosen group from each year's exclusiveOptionGroups
 *   alternatives (at most one per year)
 * @param {() => string} [createId] id factory (defaults to crypto.randomUUID)
 */
export function expandPreset(dataset, selections = {}, createId) {
  if (!dataset || typeof dataset !== "object" || !dataset.years) {
    throw new TypeError("expandPreset requires a syllabus dataset with years");
  }

  const makeId = typeof createId === "function" ? createId : () => crypto.randomUUID();
  const {
    years,
    selectedPackages = {},
    selectedExclusiveGroups = [],
  } = selections ?? {};
  const availableYears = Object.keys(dataset.years);
  const requestedYears = years ?? availableYears;

  for (const yearName of requestedYears) {
    if (!availableYears.includes(yearName)) {
      throw new Error(`Unknown year "${yearName}" for ${dataset.department}/${dataset.session}`);
    }
  }

  const rows = [];

  for (const yearName of availableYears) {
    if (!requestedYears.includes(yearName)) {
      continue;
    }

    const year = dataset.years[yearName];

    for (const course of year.courses ?? []) {
      rows.push(toSubjectRow(course, yearName, makeId, dataset.department));
    }

    // Exclusive groups are alternatives ("Either Group-A or Group-B"):
    // expand only the one group the caller selected for this year.
    const exclusiveGroups = year.exclusiveOptionGroups ?? [];
    const chosenExclusiveIds = exclusiveGroups
      .map((group) => group.id)
      .filter((id) => selectedExclusiveGroups.includes(id));

    if (chosenExclusiveIds.length > 1) {
      throw new Error(
        `At most one exclusive group may be selected (${yearName}), got ${chosenExclusiveIds.join(", ")}`,
      );
    }

    const groupsToExpand = [
      ...(year.optionGroups ?? []),
      ...exclusiveGroups.filter((group) =>
        selectedExclusiveGroups.includes(group.id),
      ),
    ];

    for (const group of groupsToExpand) {
      const selectedIds = selectedPackages[group.id] ?? [];
      const packageIds = new Set(group.packages.map((pkg) => pkg.id));

      for (const packageId of selectedIds) {
        if (!packageIds.has(packageId)) {
          throw new Error(`Unknown package "${packageId}" in group "${group.id}" (${yearName})`);
        }
      }
      if (selectedIds.length > group.choose) {
        throw new Error(
          `Group "${group.id}" (${yearName}) allows at most ${group.choose} package(s), got ${selectedIds.length}`,
        );
      }

      const selected = new Set(selectedIds);
      for (const pkg of group.packages) {
        if (!selected.has(pkg.id)) {
          continue;
        }
        for (const course of pkg.courses) {
          rows.push(toSubjectRow(course, yearName, makeId, dataset.department));
        }
      }
    }
  }

  return rows;
}

function isEmptyPlaceholderSubject(subject) {
  return (
    !subject?.courseCode &&
    !(typeof subject.name === "string" && subject.name.trim()) &&
    !(typeof subject.grade === "string" && subject.grade.trim())
  );
}

/**
 * Merge freshly expanded preset rows into existing subjects.
 * - same courseCode: keep the existing id and grade, refresh the other fields
 * - preset code no longer present: keep the subject as a custom row
 *   (courseCode cleared, grade preserved) so user data is never deleted
 * - custom subjects (no courseCode) pass through untouched, except empty
 *   placeholders (no name and no grade — e.g. the default seeded rows),
 *   which are dropped so they don't appear as blank extra inputs
 */
export function mergePreset(existingSubjects = [], incomingRows = []) {
  const existingByCode = new Map();
  for (const subject of existingSubjects) {
    if (subject?.courseCode && !existingByCode.has(subject.courseCode)) {
      existingByCode.set(subject.courseCode, subject);
    }
  }

  const usedExistingIds = new Set();
  const seenIncomingCodes = new Set();
  const merged = [];

  for (const row of incomingRows) {
    if (row.courseCode && seenIncomingCodes.has(row.courseCode)) {
      continue;
    }
    if (row.courseCode) {
      seenIncomingCodes.add(row.courseCode);
    }

    const existing = row.courseCode ? existingByCode.get(row.courseCode) : null;
    if (existing && !usedExistingIds.has(existing.id)) {
      usedExistingIds.add(existing.id);
      merged.push({ ...row, id: existing.id, grade: existing.grade ?? "" });
    } else {
      merged.push(row);
    }
  }

  for (const subject of existingSubjects) {
    if (usedExistingIds.has(subject.id)) {
      continue;
    }
    if (subject?.courseCode) {
      const demoted = { ...subject, courseCode: null, type: "custom" };
      delete demoted.departmentSlug;
      merged.push(demoted);
    } else if (!isEmptyPlaceholderSubject(subject)) {
      merged.push(subject);
    }
  }

  return merged;
}

/**
 * Preset subjects that are no longer part of the incoming selection: either
 * they sit in a year being (re)loaded but their courseCode is not selected,
 * or they belong to a different department than the incoming rows. These
 * are the rows that would otherwise be demoted to custom rows when
 * switching session, optional package or department.
 */
export function getStalePresetSubjects(existingSubjects = [], incomingRows = []) {
  const incomingYears = new Set(incomingRows.map((row) => row.yearSemester));
  const incomingCodes = new Set(
    incomingRows.map((row) => row.courseCode).filter(Boolean),
  );
  const incomingDepartment = incomingRows.find(
    (row) => row.departmentSlug,
  )?.departmentSlug;

  return existingSubjects.filter(
    (subject) =>
      subject?.courseCode &&
      !incomingCodes.has(subject.courseCode) &&
      (incomingYears.has(subject.yearSemester) ||
        (incomingDepartment &&
          subject.departmentSlug &&
          subject.departmentSlug !== incomingDepartment)),
  );
}

/**
 * Merge freshly expanded preset rows for the years they cover while leaving
 * other years' preset rows untouched. With `replaceStale`, preset rows in the
 * reloaded years that are no longer selected are dropped instead of being
 * demoted to custom rows; grades for still-matching codes are kept.
 */
export function mergePresetForYears(
  existingSubjects = [],
  incomingRows = [],
  { replaceStale = false } = {},
) {
  const incomingYears = new Set(incomingRows.map((row) => row.yearSemester));
  const incomingCodes = new Set(
    incomingRows.map((row) => row.courseCode).filter(Boolean),
  );
  const incomingDepartment = incomingRows.find(
    (row) => row.departmentSlug,
  )?.departmentSlug;

  // Preset rows from a different department are stale even in years that are
  // not being reloaded; legacy rows without a departmentSlug cannot be
  // attributed and are treated as belonging to the incoming department.
  const isOtherDepartment = (subject) =>
    Boolean(
      incomingDepartment &&
        subject?.departmentSlug &&
        subject.departmentSlug !== incomingDepartment,
    );

  const scopedExisting = existingSubjects.filter((subject) => {
    if (!subject?.courseCode) return true;
    if (isOtherDepartment(subject)) return !replaceStale;
    if (!incomingYears.has(subject.yearSemester)) return false;
    return !replaceStale || incomingCodes.has(subject.courseCode);
  });

  const untouchedPreset = existingSubjects.filter(
    (subject) =>
      subject?.courseCode &&
      !incomingYears.has(subject.yearSemester) &&
      !isOtherDepartment(subject),
  );

  return sortSubjectsByPeriod([
    ...mergePreset(scopedExisting, incomingRows),
    ...untouchedPreset,
  ]);
}

export function getSyllabusProgress(subjects = [], period) {
  // Zero-credit (non-credit) preset courses are excluded from GPA, so they
  // must not block a year from ever reaching "complete".
  const presetSubjects = subjects.filter(
    (subject) =>
      subject?.courseCode &&
      subject.yearSemester === period &&
      Number(subject.credit) > 0,
  );

  let graded = 0;
  let gradedCredits = 0;
  let totalCredits = 0;

  for (const subject of presetSubjects) {
    const credit = Number(subject.credit) || 0;
    totalCredits += credit;
    if (typeof subject.grade === "string" && subject.grade.trim() !== "") {
      graded += 1;
      gradedCredits += credit;
    }
  }

  return {
    graded,
    total: presetSubjects.length,
    gradedCredits,
    totalCredits,
    complete: presetSubjects.length > 0 && graded === presetSubjects.length,
  };
}
