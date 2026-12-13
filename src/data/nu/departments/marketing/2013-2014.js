// Marketing — B.B.A. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py and manually QA'd:
// every year parses cleanly with no either/or blocks; credit totals match
// the stated totals (24 / 28 / 32 / 40). Two titles keep their source-doc
// spelling ("Business Mathmetics", "History of the Emergence Independent of
// Bangladesh") to stay faithful to the official file.
export default {
  department: "marketing",
  title: "Marketing",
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
        { code: "212301", title: "Introduction to Business", credits: 4, type: "core" },
        { code: "212303", title: "Principles of Marketing-I", credits: 4, type: "core" },
        { code: "212305", title: "Financial Accounting", credits: 4, type: "core" },
        { code: "212307", title: "Principles of Management", credits: 4, type: "core" },
        { code: "212309", title: "Introduction to Computer", credits: 4, type: "core" },
        {
          code: "211501",
          title: "History of the Emergence Independent of Bangladesh",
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
        {
          code: "222301",
          title: "Business Communication (In English)",
          credits: 4,
          type: "core",
        },
        { code: "222303", title: "Fundamentals of Finance", credits: 4, type: "core" },
        { code: "222305", title: "Business Statistics-I (In English)", credits: 4, type: "core" },
        { code: "222307", title: "Business Mathmetics", credits: 4, type: "core" },
        { code: "222309", title: "Insurance and Risk Management", credits: 4, type: "core" },
        { code: "222311", title: "Micro Economics", credits: 4, type: "core" },
        { code: "222313", title: "Agricultural Marketing", credits: 4, type: "core" },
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
        { code: "232301", title: "Principles of Marketing-II", credits: 4, type: "core" },
        { code: "232303", title: "Organizational Behavior", credits: 4, type: "core" },
        { code: "232305", title: "Financial Management", credits: 4, type: "core" },
        { code: "232307", title: "Business Statistics-II (In English)", credits: 4, type: "core" },
        { code: "232309", title: "Advertising & Promotion", credits: 4, type: "core" },
        { code: "232311", title: "Legal Aspects of Marketing", credits: 4, type: "core" },
        { code: "232313", title: "Macro Economics", credits: 4, type: "core" },
        { code: "232315", title: "Taxation in Bangladesh", credits: 4, type: "core" },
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
        { code: "242301", title: "Marketing Management", credits: 4, type: "core" },
        { code: "242303", title: "Human Resource Management", credits: 4, type: "core" },
        { code: "242305", title: "International Business", credits: 4, type: "core" },
        { code: "242307", title: "Consumer Behavior", credits: 4, type: "core" },
        { code: "242309", title: "Sales Management", credits: 4, type: "core" },
        { code: "242311", title: "Brand Management", credits: 4, type: "core" },
        { code: "242313", title: "Entrepreneurship Development", credits: 4, type: "core" },
        { code: "242315", title: "Bangladesh Economics", credits: 4, type: "core" },
        { code: "242317", title: "Marketing Research", credits: 4, type: "core" },
        { code: "242318", title: "Viva- voce", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
