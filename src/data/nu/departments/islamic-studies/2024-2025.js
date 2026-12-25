// Islamic Studies — B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Islamic_Studies_First%20Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table and per-course detail headings: 700 marks / 28 credits match
// the stated total, including the either/or interdisciplinary course
// (212009/212109/211909, choose one). The listed 2nd-year PDF returns
// HTTP 404 on nu.ac.bd at extraction time, so only 1st Year is included
// until NU fixes the upload.
export default {
  department: "islamic-studies",
  title: "Islamic Studies",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Islamic_Studies_First%20Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211801",
          title: "Quranic Studies",
          credits: 4,
          type: "core",
        },
        {
          code: "211803",
          title: "Introduction to Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "211805",
          title: "Introduction to Islamic Da'wah",
          credits: 4,
          type: "core",
        },
        {
          code: "211807",
          title: "Principles and History of Tafsir Literature",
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
          label:
            "Introducing Sociology or Introduction to Social Work or Introduction to Political Science (choose one)",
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
