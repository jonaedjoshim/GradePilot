// Economics — B.S.S. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Economics_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Economics_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables and per-course detail headings: 1st Year 700/28 and 2nd
// Year 850/34 match the stated totals. 2nd Year SSAEC has one required
// allied course (8221969) plus a choose-one allied pair; the stray code
// 8222263 printed once in the summary table has no detail section and is
// ignored (the Society and Culture detail heading is 8222165). NU has not
// published 3rd/4th-year files for this session yet.
export default {
  department: "economics",
  title: "Economics",
  programme: "bss-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Economics_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "212201",
          title: "Microeconomics-I",
          credits: 4,
          type: "core",
        },
        {
          code: "212203",
          title: "Macroeconomics-I",
          credits: 4,
          type: "core",
        },
        {
          code: "212205",
          title: "Mathematics for Economist-I",
          credits: 4,
          type: "core",
        },
        {
          code: "212207",
          title: "Statistics for Economist-I",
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
          title: "Information and Communication Technology",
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
          label: "Introducing Sociology or Introduction to Social Work (choose one)",
          choose: 1,
          packages: [
            {
              id: "sociology",
              label: "Introducing Sociology",
              courses: [
                {
                  code: "212009",
                  title: "Introducing Sociology",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "social-work",
              label: "Introduction to Social Work",
              courses: [
                {
                  code: "212109",
                  title: "Introduction to Social Work",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
          ],
        },
      ],
    },
    "2nd Year": {
      publishedAt: "2026-10-21",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Economics_Session-2024-2025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        {
          code: "8222251",
          title: "Agricultural and Rural Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "8222253",
          title: "Development Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "8222255",
          title: "Mathematics-II",
          credits: 4,
          type: "core",
        },
        {
          code: "8222257",
          title: "Statistics-II",
          credits: 4,
          type: "core",
        },
        {
          code: "8221969",
          title: "Fundamentals of Political Science",
          credits: 4,
          type: "core",
        },
        {
          code: "8221171",
          title: "Functional English",
          credits: 4,
          type: "compulsory",
        },
        {
          code: "8226601",
          title: "Applied Information and Communication Technology (Applied ICT)",
          credits: 3,
          type: "compulsory",
        },
        {
          code: "8226602",
          title: "Practical: Applied ICT",
          credits: 1,
          type: "practical",
        },
        {
          code: "8222266",
          title: "Viva-voce (Economics)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label:
            "Sociology of Bangladesh or Bangladesh Society and Culture (choose one)",
          choose: 1,
          packages: [
            {
              id: "sociology-of-bangladesh",
              label: "Sociology of Bangladesh",
              courses: [
                {
                  code: "8222059",
                  title: "Sociology of Bangladesh",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "bangladesh-society-and-culture",
              label: "Bangladesh Society and Culture",
              courses: [
                {
                  code: "8222165",
                  title: "Bangladesh Society and Culture",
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
