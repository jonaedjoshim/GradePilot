import test from "node:test";
import assert from "node:assert/strict";

import {
  getAcademicSignature,
  hasMeaningfulAcademicState,
  resolveSyncDecision,
} from "./academic-sync.js";

function createSubject(overrides = {}) {
  return {
    id: "subject-1",
    name: "",
    credit: 3,
    grade: "B+",
    yearSemester: "1st Year",
    ...overrides,
  };
}

function createState(overrides = {}) {
  return {
    university: "national",
    subjects: [createSubject(), createSubject({ id: "subject-2" })],
    previousCGPA: "",
    previousCredits: "",
    targetCGPA: "",
    remainingCredits: "",
    universityProfiles: {},
    theme: "light",
    sidebarCollapsed: false,
    ...overrides,
  };
}

function createFilledState(overrides = {}) {
  return createState({
    subjects: [
      createSubject({ name: "Mathematics", grade: "A+" }),
      createSubject({ id: "subject-2", name: "Physics", credit: 4 }),
    ],
    ...overrides,
  });
}

test("ignores empty default subjects when detecting meaningful data", () => {
  assert.equal(hasMeaningfulAcademicState(createState()), false);
});

test("ignores ungraded preset subjects but counts them once graded", () => {
  const ungradedPreset = {
    id: "preset-1",
    name: "Mechanics",
    credit: 4,
    grade: "",
    yearSemester: "1st Year",
    courseCode: "212701",
    type: "core",
  };

  assert.equal(
    hasMeaningfulAcademicState(createState({ subjects: [ungradedPreset] })),
    false,
  );

  assert.equal(
    hasMeaningfulAcademicState(
      createState({ subjects: [{ ...ungradedPreset, grade: "B+" }] }),
    ),
    true,
  );
});

test("detects named subjects and profile values as meaningful data", () => {
  assert.equal(
    hasMeaningfulAcademicState(
      createState({ subjects: [createSubject({ name: "Mathematics" })] }),
    ),
    true,
  );

  assert.equal(
    hasMeaningfulAcademicState(createState({ previousCredits: "60" })),
    true,
  );

  assert.equal(
    hasMeaningfulAcademicState(
      createState({ subjects: [createSubject({ grade: "A" })] }),
    ),
    true,
  );
});

test("academic signature ignores theme and sidebar preferences", () => {
  const lightState = createFilledState();
  const darkState = createFilledState({ theme: "dark", sidebarCollapsed: true });

  assert.equal(getAcademicSignature(lightState), getAcademicSignature(darkState));
});

test("keeps the current state when no cloud record and no guest data exist", () => {
  assert.equal(
    resolveSyncDecision({
      cloudState: null,
      localState: createState(),
      guestState: null,
    }),
    "ready-new",
  );
});

test("prompts for guest data when the account has nothing stored yet", () => {
  assert.equal(
    resolveSyncDecision({
      cloudState: null,
      localState: createState(),
      guestState: createFilledState(),
    }),
    "prompt-guest",
  );
});

test("does not prompt for guest data once account data exists", () => {
  assert.equal(
    resolveSyncDecision({
      cloudState: null,
      localState: createFilledState(),
      guestState: createFilledState(),
    }),
    "ready-new",
  );
});

test("loads matching cloud data without prompting", () => {
  assert.equal(
    resolveSyncDecision({
      cloudState: createFilledState(),
      localState: createFilledState(),
      guestState: createFilledState(),
    }),
    "adopt-cloud",
  );
});

test("prompts when local data differs from the cloud record", () => {
  const localState = createFilledState({
    subjects: [createSubject({ name: "Chemistry", credit: 3 })],
  });

  assert.equal(
    resolveSyncDecision({
      cloudState: createFilledState(),
      localState,
      guestState: null,
    }),
    "prompt-conflict",
  );
});

test("loads the cloud record when local data is empty", () => {
  assert.equal(
    resolveSyncDecision({
      cloudState: createFilledState(),
      localState: createState(),
      guestState: createState(),
    }),
    "adopt-cloud",
  );
});
