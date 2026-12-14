// Marketing — B.B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BBA_Honours/Marketing_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py and manually QA'd:
// totals match the PDF (800 marks / 32 credits), no option groups in 1st Year.
// 2nd Year added 2026-12-14 from the official Second-Year-Syllabus_Marketing
// PDF (850 marks / 34 credits), table rows cross-checked incl. detailed title
// for the Agricultural Marketing practical.
export default {
  department: "marketing",
  title: "Marketing",
  programme: "bba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BBA_Honours/Marketing_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        { code: "212301", title: "Principles of Marketing", credits: 4, type: "core" },
        {
          code: "212303",
          title: "Business Environment and Sustainability",
          credits: 4,
          type: "core",
        },
        { code: "212305", title: "Introduction to Business", credits: 4, type: "core" },
        {
          code: "212307",
          title: "Business Communication (In English)",
          credits: 4,
          type: "core",
        },
        {
          code: "212309",
          title: "Business Mathematics (In English)",
          credits: 4,
          type: "core",
        },
        { code: "212311", title: "Microeconomics", credits: 4, type: "core" },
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
      optionGroups: [],
    },
    "2nd Year": {
      publishedAt: "2026-10-18",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024%E2%80%932025/Second-Year-Syllabus_Marketing_Session-2024%E2%80%932025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        { code: "8222351", title: "Macroeconomics", credits: 4, type: "core" },
        { code: "8222353", title: "Principles of Accounting", credits: 4, type: "core" },
        { code: "8222355", title: "Principles of Management", credits: 4, type: "core" },
        { code: "8222357", title: "Principles of Finance", credits: 4, type: "core" },
        { code: "8222359", title: "Business Laws and Ethics", credits: 4, type: "core" },
        {
          code: "8222361",
          title: "Agricultural Marketing: Theory and Practice",
          credits: 3,
          type: "core",
        },
        {
          code: "8222362",
          title: "Agricultural Marketing (Practical)",
          credits: 1,
          type: "practical",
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
          code: "8221171",
          title: "Functional English",
          credits: 4,
          type: "compulsory",
        },
        {
          code: "8222364",
          title: "Viva-Voce (Marketing)",
          credits: 2,
          type: "practical",
        },
      ],
      optionGroups: [],
    },
  },
};
