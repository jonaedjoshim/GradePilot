// Accounting — B.B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BBA_Honours/Accounting_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py and manually QA'd:
// totals match the PDF (800 marks / 32 credits), no option groups in 1st Year.
// NU has not published working 2nd-year files for this session yet.
export default {
  department: "accounting",
  title: "Accounting",
  programme: "bba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BBA_Honours/Accounting_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        {
          code: "212501",
          title: "Principles of Accounting (In English)",
          credits: 4,
          type: "core",
        },
        { code: "212503", title: "Introduction to Business", credits: 4, type: "core" },
        { code: "212505", title: "Principles of Marketing", credits: 4, type: "core" },
        {
          code: "212507",
          title: "Principles of Finance (In English)",
          credits: 4,
          type: "core",
        },
        { code: "212509", title: "Principles of Management", credits: 4, type: "core" },
        { code: "212511", title: "Microeconomics", credits: 4, type: "core" },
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
  },
};
