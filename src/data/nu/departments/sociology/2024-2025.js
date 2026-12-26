// Sociology — B.S.S. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/NU_HONOURS_1ST_YEAR_SOCIOLOGY_SYLLABUS_FINAL_24.11.25.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table and per-course detail headings: 700 marks / 28 credits
// match the stated total, including the either/or interdisciplinary course
// (212209 Principles of Economics / 211909 Introduction to Political
// Science, choose one). The listed 2nd-year PDF returns HTTP 404 on
// nu.ac.bd at extraction time, so only 1st Year is included until NU fixes
// the upload.
export default {
  department: "sociology",
  title: "Sociology",
  programme: "bss-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-25",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/NU_HONOURS_1ST_YEAR_SOCIOLOGY_SYLLABUS_FINAL_24.11.25.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "212001",
          title: "Introduction to Sociology",
          credits: 4,
          type: "core",
        },
        {
          code: "212003",
          title: "Social History and World Civilization",
          credits: 4,
          type: "core",
        },
        {
          code: "212005",
          title: "Sociology of Marriage and Family",
          credits: 4,
          type: "core",
        },
        {
          code: "212007",
          title: "Social Problem and Issues",
          credits: 4,
          type: "core",
        },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture, and Identity",
          credits: 4,
          type: "compulsory",
        },
        {
          code: "219903",
          title: "Information and Communication Technology (ICT)",
          credits: 3,
          type: "compulsory",
        },
        {
          code: "219904",
          title: "Lab: Information and Communication Technology",
          credits: 1,
          type: "practical",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label:
            "Principles of Economics or Introduction to Political Science (choose one)",
          choose: 1,
          packages: [
            {
              id: "economics",
              label: "Principles of Economics",
              courses: [
                {
                  code: "212209",
                  title: "Principles of Economics",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "political-science",
              label: "Introduction to Political Science",
              courses: [
                {
                  code: "211909",
                  title: "Introduction to Political Science",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
          ],
        },
      ],
    },
  },
};
