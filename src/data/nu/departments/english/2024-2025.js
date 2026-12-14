// English — B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/English_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd.
// The allied block lists codes 211009/212009/211909 with three titles joined
// by "or" -> choose one (positional mapping). Totals match (700 marks /
// 28 credits). 2nd Year added 2026-12-14 from the official
// Second-Year-Syllabus_English PDF (850 marks / 34 credits); the two allied
// courses are both compulsory in the stated total, so they are plain courses.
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
    "2nd Year": {
      publishedAt: "2026-10-18",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024%E2%80%932025/Second-Year-Syllabus_English_Session-2024%E2%80%932025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        { code: "8221151", title: "Introduction to Drama", credits: 4, type: "core" },
        { code: "8221153", title: "Romantic Poetry", credits: 4, type: "core" },
        {
          code: "8221155",
          title: "History of English Literature",
          credits: 4,
          type: "core",
        },
        { code: "8221157", title: "Postcolonial Literature", credits: 4, type: "core" },
        {
          code: "8222159",
          title: "Social Work Practice",
          credits: 4,
          type: "optional",
        },
        {
          code: "8222259",
          title: "Economy of Bangladesh",
          credits: 4,
          type: "optional",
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
          code: "8221162",
          title: "Viva-voce (English)",
          credits: 2,
          type: "practical",
        },
      ],
      optionGroups: [],
    },
  },
};
