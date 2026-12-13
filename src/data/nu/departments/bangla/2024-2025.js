// Bangla — B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Bangla_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14. The automatic parser only finds codes in this PDF
// (Bangla headings/font), so the table below was read manually from the
// extracted text and reproduces the stated totals (700 marks / 28 credits).
// NU has not published working 2nd-year files for this session yet.
export default {
  department: "bangla",
  title: "Bangla",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Bangla_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211001",
          title: "History and Culture of Bangladesh and Bengalies (From Ancients to 2000 AD)",
          credits: 4,
          type: "core",
        },
        {
          code: "211003",
          title: "History of Bangla Language and Functional Bangla",
          credits: 4,
          type: "core",
        },
        { code: "211005", title: "Bangla Poetry-1", credits: 4, type: "core" },
        { code: "211007", title: "Bangla Novel-1", credits: 4, type: "core" },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture & History",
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
          label: "Introducing Sociology or Introduction to Social Work or Introduction to Political Science (choose one)",
          choose: 1,
          packages: [
            {
              id: "sociology",
              label: "Introducing Sociology",
              courses: [
                { code: "212009", title: "Introducing Sociology", credits: 4, type: "optional" },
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
