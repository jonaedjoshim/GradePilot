// Registry of official National University syllabus datasets bundled with the app.
// Each dataset is a lazy chunk: only the department/session the user picks is
// downloaded. Data comes from https://www.nu.ac.bd/ (see scripts/nu-sources.json)
// and is manually QA'd before it is committed here.

export const NU_SESSIONS = ["2024-2025", "2015-2016", "2013-2014"];

export const NU_PROGRAMME_LABELS = {
  "bsc-honours": "BSc Honours",
  "bba-honours": "BBA Honours",
  "bss-honours": "BSS Honours",
  "ba-honours": "BA Honours",
};

// Official NU faculties (nu.ac.bd). Departments below carry one of these
// ids in their `faculty` field; the syllabus UI groups by faculty.
export const NU_FACULTIES = [
  { id: "arts", title: "Faculty of Arts" },
  { id: "social-science", title: "Faculty of Social Science" },
  { id: "science", title: "Faculty of Science" },
  { id: "business", title: "Faculty of Business Studies" },
  { id: "life-earth", title: "Faculty of Life & Earth Science" },
];

export const NU_DEPARTMENTS = [
  {
    slug: "physics",
    title: "Physics",
    programme: "bsc-honours",
    faculty: "science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "chemistry",
    title: "Chemistry",
    programme: "bsc-honours",
    faculty: "science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "bangla",
    title: "Bangla",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "english",
    title: "English",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "accounting",
    title: "Accounting",
    programme: "bba-honours",
    faculty: "business",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "management",
    title: "Management",
    programme: "bba-honours",
    faculty: "business",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "finance-and-banking",
    title: "Finance & Banking",
    programme: "bba-honours",
    faculty: "business",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "marketing",
    title: "Marketing",
    programme: "bba-honours",
    faculty: "business",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "history",
    title: "History",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "islamic-history-culture",
    title: "Islamic History & Culture",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "islamic-studies",
    title: "Islamic Studies",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "arabic",
    title: "Arabic",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "philosophy",
    title: "Philosophy",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "sanskrit",
    title: "Sanskrit",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "pali",
    title: "Pali",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025"],
  },
  {
    slug: "economics",
    title: "Economics",
    programme: "bss-honours",
    faculty: "social-science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "political-science",
    title: "Political Science",
    programme: "bss-honours",
    faculty: "social-science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "sociology",
    title: "Sociology",
    programme: "bss-honours",
    faculty: "social-science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "social-work",
    title: "Social Work",
    programme: "bss-honours",
    faculty: "social-science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "anthropology",
    title: "Anthropology",
    programme: "bss-honours",
    faculty: "social-science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "library-and-information-science",
    title: "Library & Information Science",
    programme: "bss-honours",
    faculty: "social-science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "home-economics",
    title: "Home Economics",
    programme: "bsc-honours",
    faculty: "life-earth",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "mathematics",
    title: "Mathematics",
    programme: "bsc-honours",
    faculty: "science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "statistics",
    title: "Statistics",
    programme: "bsc-honours",
    faculty: "science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "biochemistry",
    title: "Biochemistry and Molecular Biology",
    programme: "bsc-honours",
    faculty: "science",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "computer-science",
    title: "Computer Science",
    programme: "bsc-honours",
    faculty: "science",
    sessions: ["2013-2014"],
  },
  {
    slug: "botany",
    title: "Botany",
    programme: "bsc-honours",
    faculty: "life-earth",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "zoology",
    title: "Zoology",
    programme: "bsc-honours",
    faculty: "life-earth",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "psychology",
    title: "Psychology",
    programme: "bsc-honours",
    faculty: "life-earth",
    sessions: ["2024-2025"],
  },
  {
    slug: "geography-and-environmental-studies",
    title: "Geography & Environmental Studies",
    programme: "bsc-honours",
    faculty: "life-earth",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "environmental-science",
    title: "Environmental Science",
    programme: "bsc-honours",
    faculty: "life-earth",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "soil-science",
    title: "Soil Science",
    programme: "bsc-honours",
    faculty: "life-earth",
    sessions: ["2024-2025", "2013-2014"],
  },
  {
    slug: "tourism-and-hospitality-management",
    title: "Tourism & Hospitality Management",
    programme: "bba-honours",
    faculty: "business",
    sessions: ["2015-2016"],
  },
  {
    slug: "music",
    title: "Music",
    programme: "ba-honours",
    faculty: "arts",
    sessions: ["2024-2025"],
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
  "history/2024-2025": () => import("./departments/history/2024-2025.js"),
  "history/2013-2014": () => import("./departments/history/2013-2014.js"),
  "islamic-history-culture/2024-2025": () =>
    import("./departments/islamic-history-culture/2024-2025.js"),
  "islamic-history-culture/2013-2014": () =>
    import("./departments/islamic-history-culture/2013-2014.js"),
  "islamic-studies/2024-2025": () =>
    import("./departments/islamic-studies/2024-2025.js"),
  "islamic-studies/2013-2014": () =>
    import("./departments/islamic-studies/2013-2014.js"),
  "arabic/2024-2025": () => import("./departments/arabic/2024-2025.js"),
  "arabic/2013-2014": () => import("./departments/arabic/2013-2014.js"),
  "philosophy/2024-2025": () => import("./departments/philosophy/2024-2025.js"),
  "philosophy/2013-2014": () => import("./departments/philosophy/2013-2014.js"),
  "sanskrit/2024-2025": () => import("./departments/sanskrit/2024-2025.js"),
  "sanskrit/2013-2014": () => import("./departments/sanskrit/2013-2014.js"),
  "pali/2024-2025": () => import("./departments/pali/2024-2025.js"),
  "economics/2024-2025": () => import("./departments/economics/2024-2025.js"),
  "economics/2013-2014": () => import("./departments/economics/2013-2014.js"),
  "political-science/2024-2025": () =>
    import("./departments/political-science/2024-2025.js"),
  "political-science/2013-2014": () =>
    import("./departments/political-science/2013-2014.js"),
  "sociology/2024-2025": () => import("./departments/sociology/2024-2025.js"),
  "sociology/2013-2014": () => import("./departments/sociology/2013-2014.js"),
  "social-work/2024-2025": () => import("./departments/social-work/2024-2025.js"),
  "social-work/2013-2014": () => import("./departments/social-work/2013-2014.js"),
  "anthropology/2024-2025": () =>
    import("./departments/anthropology/2024-2025.js"),
  "anthropology/2013-2014": () =>
    import("./departments/anthropology/2013-2014.js"),
  "library-and-information-science/2024-2025": () =>
    import("./departments/library-and-information-science/2024-2025.js"),
  "library-and-information-science/2013-2014": () =>
    import("./departments/library-and-information-science/2013-2014.js"),
  "home-economics/2024-2025": () =>
    import("./departments/home-economics/2024-2025.js"),
  "home-economics/2013-2014": () =>
    import("./departments/home-economics/2013-2014.js"),
  "mathematics/2024-2025": () =>
    import("./departments/mathematics/2024-2025.js"),
  "mathematics/2013-2014": () =>
    import("./departments/mathematics/2013-2014.js"),
  "statistics/2024-2025": () => import("./departments/statistics/2024-2025.js"),
  "statistics/2013-2014": () => import("./departments/statistics/2013-2014.js"),
  "biochemistry/2024-2025": () =>
    import("./departments/biochemistry/2024-2025.js"),
  "biochemistry/2013-2014": () =>
    import("./departments/biochemistry/2013-2014.js"),
  "computer-science/2013-2014": () =>
    import("./departments/computer-science/2013-2014.js"),
  "botany/2024-2025": () => import("./departments/botany/2024-2025.js"),
  "botany/2013-2014": () => import("./departments/botany/2013-2014.js"),
  "zoology/2024-2025": () => import("./departments/zoology/2024-2025.js"),
  "zoology/2013-2014": () => import("./departments/zoology/2013-2014.js"),
  "psychology/2024-2025": () => import("./departments/psychology/2024-2025.js"),
  "geography-and-environmental-studies/2024-2025": () =>
    import("./departments/geography-and-environmental-studies/2024-2025.js"),
  "geography-and-environmental-studies/2013-2014": () =>
    import("./departments/geography-and-environmental-studies/2013-2014.js"),
  "environmental-science/2024-2025": () =>
    import("./departments/environmental-science/2024-2025.js"),
  "environmental-science/2013-2014": () =>
    import("./departments/environmental-science/2013-2014.js"),
  "soil-science/2024-2025": () => import("./departments/soil-science/2024-2025.js"),
  "soil-science/2013-2014": () => import("./departments/soil-science/2013-2014.js"),
  "tourism-and-hospitality-management/2015-2016": () =>
    import("./departments/tourism-and-hospitality-management/2015-2016.js"),
  "music/2024-2025": () => import("./departments/music/2024-2025.js"),
};

export function isValidNuDepartment(slug) {
  return NU_DEPARTMENTS.some((department) => department.slug === slug);
}

export function getNuDepartment(slug) {
  return NU_DEPARTMENTS.find((department) => department.slug === slug) ?? null;
}

export function getNuFaculty(id) {
  return NU_FACULTIES.find((faculty) => faculty.id === id) ?? null;
}

export function listDepartmentsByFaculty() {
  return NU_FACULTIES.map((faculty) => ({
    ...faculty,
    departments: NU_DEPARTMENTS.filter(
      (department) => department.faculty === faculty.id,
    ),
  })).filter((group) => group.departments.length > 0);
}

export async function loadNuSyllabus(slug, session) {
  const loader = LOADERS[`${slug}/${session}`];
  if (!loader) {
    throw new Error(`No NU syllabus dataset for ${slug}/${session}`);
  }
  const module = await loader();
  return module.default;
}
