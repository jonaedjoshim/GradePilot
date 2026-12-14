// Registry of official National University syllabus datasets bundled with the app.
// Each dataset is a lazy chunk: only the department/session the user picks is
// downloaded. Data comes from https://www.nu.ac.bd/ (see scripts/nu-sources.json)
// and is manually QA'd before it is committed here.

export const NU_SESSIONS = ["2024-2025", "2013-2014"];

export const NU_PROGRAMME_LABELS = {
  "bsc-honours": "BSc Honours",
  "bba-honours": "BBA Honours",
  "bss-honours": "BSS Honours",
  "ba-honours": "BA Honours",
};

export const NU_DEPARTMENTS = [
  {
    slug: "physics",
    title: "Physics",
    programme: "bsc-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "chemistry",
    title: "Chemistry",
    programme: "bsc-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "bangla",
    title: "Bangla",
    programme: "ba-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "english",
    title: "English",
    programme: "ba-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "accounting",
    title: "Accounting",
    programme: "bba-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "management",
    title: "Management",
    programme: "bba-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "finance-and-banking",
    title: "Finance & Banking",
    programme: "bba-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "marketing",
    title: "Marketing",
    programme: "bba-honours",
    sessions: ["2024-2025", "2013-2014"],
  },
];

const LOADERS = {
  "physics/2024-2025": () => import("./departments/physics/2024-2025.js"),
  "physics/2013-2014": () => import("./departments/physics/2013-2014.js"),
  "chemistry/2024-2025": () => import("./departments/chemistry/2024-2025.js"),
  "chemistry/2013-2014": () => import("./departments/chemistry/2013-2014.js"),
  "bangla/2024-2025": () => import("./departments/bangla/2024-2025.js"),
  "bangla/2013-2014": () => import("./departments/bangla/2013-2014.js"),
  "english/2024-2025": () => import("./departments/english/2024-2025.js"),
  "english/2013-2014": () => import("./departments/english/2013-2014.js"),
  "accounting/2024-2025": () => import("./departments/accounting/2024-2025.js"),
  "accounting/2013-2014": () => import("./departments/accounting/2013-2014.js"),
  "management/2024-2025": () => import("./departments/management/2024-2025.js"),
  "management/2013-2014": () => import("./departments/management/2013-2014.js"),
  "finance-and-banking/2024-2025": () =>
    import("./departments/finance-and-banking/2024-2025.js"),
  "finance-and-banking/2013-2014": () =>
    import("./departments/finance-and-banking/2013-2014.js"),
  "marketing/2024-2025": () => import("./departments/marketing/2024-2025.js"),
  "marketing/2013-2014": () => import("./departments/marketing/2013-2014.js"),
};

export function isValidNuDepartment(slug) {
  return NU_DEPARTMENTS.some((department) => department.slug === slug);
}

export function getNuDepartment(slug) {
  return NU_DEPARTMENTS.find((department) => department.slug === slug) ?? null;
}

export async function loadNuSyllabus(slug, session) {
  const loader = LOADERS[`${slug}/${session}`];
  if (!loader) {
    throw new Error(`No NU syllabus dataset for ${slug}/${session}`);
  }
  const module = await loader();
  return module.default;
}
