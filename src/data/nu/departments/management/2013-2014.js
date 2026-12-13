// Management — B.B.A. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
// Note: the 4th-year archive member is misspelled "Managment.doc" on nu.ac.bd.
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py and manually QA'd:
// every year parses cleanly with no either/or blocks; credit totals match
// the stated totals (24 / 28 / 32 / 40).
export default {
  department: "management",
  title: "Management",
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
        { code: "212601", title: "Introduction to Business", credits: 4, type: "core" },
        { code: "212603", title: "Principles of Management", credits: 4, type: "core" },
        { code: "212605", title: "Principles of Accounting", credits: 4, type: "core" },
        { code: "212607", title: "Principles of Marketing", credits: 4, type: "core" },
        { code: "212609", title: "Micro-Economics", credits: 4, type: "core" },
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
        { code: "222601", title: "Human Resource Management", credits: 4, type: "core" },
        {
          code: "222603",
          title: "Business Communication (In English)",
          credits: 4,
          type: "core",
        },
        { code: "222605", title: "Legal Environment of Business", credits: 4, type: "core" },
        { code: "222607", title: "Principles of Finance", credits: 4, type: "core" },
        { code: "222609", title: "Business Mathematics", credits: 4, type: "core" },
        {
          code: "222611",
          title: "Computer and Information Technology",
          credits: 4,
          type: "core",
        },
        { code: "222613", title: "Macro Economics", credits: 4, type: "core" },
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
        { code: "232601", title: "Operations Management", credits: 4, type: "core" },
        {
          code: "232603",
          title: "Business Statistics (In English)",
          credits: 4,
          type: "core",
        },
        { code: "232605", title: "Organizational Behavior", credits: 4, type: "core" },
        { code: "232607", title: "Taxation in Bangladesh", credits: 4, type: "core" },
        { code: "232609", title: "Insurance & Risk Management", credits: 4, type: "core" },
        { code: "232611", title: "Company Law", credits: 4, type: "core" },
        {
          code: "232613",
          title: "Management Accounting (In English)",
          credits: 4,
          type: "core",
        },
        { code: "232615", title: "Marketing Management", credits: 4, type: "core" },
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
        { code: "242601", title: "Bank Management", credits: 4, type: "core" },
        { code: "242603", title: "Financial Management (In English)", credits: 4, type: "core" },
        { code: "242605", title: "Supply Chain Management", credits: 4, type: "core" },
        { code: "242607", title: "Industrial Relations", credits: 4, type: "core" },
        { code: "242609", title: "Project Management", credits: 4, type: "core" },
        { code: "242611", title: "International Trade", credits: 4, type: "core" },
        { code: "242613", title: "Investment Management", credits: 4, type: "core" },
        { code: "242615", title: "Bangladesh Economy", credits: 4, type: "core" },
        { code: "242617", title: "Entrepreneurship", credits: 4, type: "core" },
        { code: "242618", title: "Viva-voce", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
