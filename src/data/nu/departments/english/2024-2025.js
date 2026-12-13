// English — B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/English_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd.
// The allied block lists codes 211009/212009/211909 with three titles joined
// by "or" -> choose one (positional mapping). Totals match (700 marks /
// 28 credits). NU has not published working 2nd-year files for this session.
export default {
  department: "english",
  title: "English",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/English_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        { code: "211101", title: "English Reading Skills", credits: 4, type: "core" },
        { code: "211103", title: "English Writing Skills", credits: 4, type: "core" },
        { code: "211105", title: "Introduction to Poetry", credits: 4, type: "core" },
        {
          code: "211107",
          title: "Introduction to Prose: Fiction and Non-Fiction",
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
            "Bangla Language and Literature or Introducing Sociology or Introduction to Political Science (choose one)",
          choose: 1,
          packages: [
            {
              id: "bangla-language-and-literature",
              label: "Bangla Language and Literature",
              courses: [
                {
                  code: "211009",
                  title: "Bangla Language and Literature",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "sociology",
              label: "Introducing Sociology",
              courses: [
                { code: "212009", title: "Introducing Sociology", credits: 4, type: "optional" },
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
