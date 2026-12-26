// Political Science — B.S.S. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Political_Science_First_Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table: 700 marks / 28 credits match the stated total, including
// the either/or interdisciplinary course (212009/212109/212209, choose one).
// The listed 2nd-year PDF returns HTTP 404 on nu.ac.bd at extraction time,
// so only 1st Year is included until NU fixes the upload.
export default {
  department: "political-science",
  title: "Political Science",
  programme: "bss-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Political_Science_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211901",
          title: "Political Institutions and Organizations",
          credits: 4,
          type: "core",
        },
        {
          code: "211903",
          title: "Ancient and Medieval Political Thought",
          credits: 4,
          type: "core",
        },
        {
          code: "211905",
          title: "Government and Politics in South Asia",
          credits: 4,
          type: "core",
        },
        {
          code: "211907",
          title: "Introduction to Public Administration",
          credits: 4,
          type: "core",
        },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture and Identity",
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
            "Introducing Sociology or Introduction to Social Work or Principles of Economics (choose one)",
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
          ],
        },
      ],
    },
  },
};
