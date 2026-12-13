// Finance & Banking — B.B.A. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py and manually QA'd:
// every year parses cleanly with no either/or blocks; credit totals match
// the stated totals (24 / 28 / 32 / 40).
export default {
  department: "finance-and-banking",
  title: "Finance & Banking",
  programme: "bba-honours",
  session: "2013-2014",
  years: {
    "1st Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/1st%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 600,
      totalCredits: 24,
      courses: [
        { code: "212401", title: "Principles of Accounting", credits: 4, type: "core" },
        { code: "212403", title: "Principles of Finance", credits: 4, type: "core" },
        { code: "212405", title: "Principles of Marketing", credits: 4, type: "core" },
        { code: "212407", title: "Principles of Management", credits: 4, type: "core" },
        { code: "212409", title: "Micro Economics", credits: 4, type: "core" },
        {
          code: "211501",
          title: "History of the Emergence of Independent Bangladesh",
          credits: 4,
          type: "compulsory",
        },
      ],
      optionGroups: [],
    },
    "2nd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/2nd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        { code: "222401", title: "Business Statistics (In English)", credits: 4, type: "core" },
        { code: "222403", title: "Macro Economics", credits: 4, type: "core" },
        { code: "222405", title: "Business Mathematics", credits: 4, type: "core" },
        {
          code: "222407",
          title: "Law and Practices of Banking and Insurance",
          credits: 4,
          type: "core",
        },
        {
          code: "222409",
          title: "Computer and Information Technology",
          credits: 4,
          type: "core",
        },
        { code: "222411", title: "Legal Aspects of Business", credits: 4, type: "core" },
        {
          code: "222413",
          title: "Business Communication and Report Writing (In English)",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
    "3rd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/3rd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        { code: "232401", title: "Portfolio Management", credits: 4, type: "core" },
        { code: "232403", title: "Financial Analysis & Control", credits: 4, type: "core" },
        { code: "232405", title: "Entrepreneurship", credits: 4, type: "core" },
        { code: "232407", title: "Management Accounting", credits: 4, type: "core" },
        { code: "232409", title: "Auditing", credits: 4, type: "core" },
        { code: "232411", title: "Islamic Banking", credits: 4, type: "core" },
        { code: "232413", title: "Marketing of Financial Service", credits: 4, type: "core" },
        { code: "232415", title: "Financial Management", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
    "4th Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/4th%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 1000,
      totalCredits: 40,
      courses: [
        { code: "242401", title: "International Trade and Finance", credits: 4, type: "core" },
        { code: "242403", title: "Public Finance and Taxation", credits: 4, type: "core" },
        { code: "242405", title: "Financial Market and Institutions", credits: 4, type: "core" },
        { code: "242407", title: "Comparative Financial System", credits: 4, type: "core" },
        { code: "242409", title: "Human Resource Management", credits: 4, type: "core" },
        { code: "242411", title: "Business Research Methodology", credits: 4, type: "core" },
        { code: "242413", title: "SME and Micro Finance", credits: 4, type: "core" },
        { code: "242415", title: "E-Banking & E-Commerce", credits: 4, type: "core" },
        { code: "242417", title: "Central Banking", credits: 4, type: "core" },
        { code: "242418", title: "Viva-Voce", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
