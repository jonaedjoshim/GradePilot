// Islamic History & Culture — B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Islamic_History_&_Culture_First_Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table: 700 marks / 28 credits match the stated total, including
// the either/or interdisciplinary course (212009/211909/212209, choose one).
// The listed 2nd-year PDF returns HTTP 404 on nu.ac.bd at extraction time,
// so only 1st Year is included until NU fixes the upload.
export default {
  department: "islamic-history-culture",
  title: "Islamic History & Culture",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Islamic_History_&_Culture_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211601",
          title:
            "History of the Muslims (570-750, Prophet Muhammad (sm), Khulafa-i-Rashidun and the Umayyads)",
          credits: 4,
          type: "core",
        },
        {
          code: "211603",
          title:
            "History of The Muslims (750-1258, The Abbasids and the Regional Dynasties)",
          credits: 4,
          type: "core",
        },
        {
          code: "211605",
          title: "History of the Muslims in Spain (711-1492)",
          credits: 4,
          type: "core",
        },
        {
          code: "211607",
          title: "Pre- Islamic Arabia and Ancient Civilization",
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
  },
};
