// History — B.A. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/History_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_History_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables: 1st Year 700 marks / 28 credits and 2nd Year 850 marks /
// 34 credits match the stated totals, including the either/or interdisciplinary
// course in 1st Year (212009/211909/212209, choose one — the three codes share
// one row in the summary table). NU has not published 3rd/4th-year files for
// this session yet.
export default {
  department: "history",
  title: "History",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/History_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211503",
          title: "Introduction to History and Historiography",
          credits: 4,
          type: "core",
        },
        {
          code: "211505",
          title: "History of Bengal (from earliest time to 1204)",
          credits: 4,
          type: "core",
        },
        {
          code: "211507",
          title: "History of South Asia upto 1526 (Selected Topics)",
          credits: 4,
          type: "core",
        },
        {
          code: "211509",
          title: "Political and Cultural History of Islam upto 1258",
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
            "Introducing Sociology or Introduction to Political Science or Principles of Economics (choose one)",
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
    "2nd Year": {
      publishedAt: "2026-10-28",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_History_Session-2024-2025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        {
          code: "8221551",
          title: "History of Bengal, 1204-1757",
          credits: 4,
          type: "core",
        },
        {
          code: "8221553",
          title: "History of South Asia, 1526-1857",
          credits: 4,
          type: "core",
        },
        {
          code: "8221555",
          title: "History of Ancient Civilization",
          credits: 4,
          type: "core",
        },
        {
          code: "8221557",
          title: "History of Europe, 1453-1815",
          credits: 4,
          type: "core",
        },
        {
          code: "8221565",
          title: "Bangla Language and Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "8221763",
          title: "Fundamentals of Philosophy",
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
          code: "8221560",
          title: "Viva-voce (History)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
