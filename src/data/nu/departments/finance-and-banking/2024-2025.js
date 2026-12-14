// Finance & Banking — B.B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BBA_Honours/Finance_and_Banking_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py and manually QA'd:
// totals match the PDF (800 marks / 32 credits), no option groups in 1st Year.
// 2nd Year added 2026-12-14 from the official Second-Year-Syllabus_Finance-and
// -Banking PDF (850 marks / 34 credits), table rows cross-checked.
export default {
  department: "finance-and-banking",
  title: "Finance & Banking",
  programme: "bba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BBA_Honours/Finance_and_Banking_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        {
          code: "212401",
          title: "Principles of Finance (In English)",
          credits: 4,
          type: "core",
        },
        { code: "212403", title: "Introduction to Business", credits: 4, type: "core" },
        {
          code: "212405",
          title: "Business Communication (In English)",
          credits: 4,
          type: "core",
        },
        {
          code: "212407",
          title: "Principles of Accounting (In English)",
          credits: 4,
          type: "core",
        },
        {
          code: "212409",
          title: "Business Mathematics (In English)",
          credits: 4,
          type: "core",
        },
        { code: "212411", title: "Microeconomics", credits: 4, type: "core" },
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
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024%E2%80%932025/Second-Year-Syllabus_Finance-and-Banking_Session-2024%E2%80%932025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        { code: "8222451", title: "Fundamentals of Banking", credits: 4, type: "core" },
        { code: "8222453", title: "Financial Management", credits: 4, type: "core" },
        { code: "8222455", title: "Macroeconomics", credits: 4, type: "core" },
        { code: "8222457", title: "Business Law", credits: 4, type: "core" },
        { code: "8222459", title: "Principles of Management", credits: 4, type: "core" },
        { code: "8222461", title: "Principles of Marketing", credits: 4, type: "core" },
        {
          code: "8226601",
          title: "Applied Information and Communication Technology",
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
          code: "8222462",
          title: "Viva-Voce (Finance and Banking)",
          credits: 2,
          type: "practical",
        },
      ],
      optionGroups: [],
    },
  },
};
