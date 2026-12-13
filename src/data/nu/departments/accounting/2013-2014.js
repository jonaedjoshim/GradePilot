// Accounting — B.B.A. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py and manually QA'd:
// every year parses cleanly with no either/or blocks; credit totals match
// the stated totals (24 / 28 / 32 / 40).
export default {
  department: "accounting",
  title: "Accounting",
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
        { code: "212501", title: "Principles of Accounting", credits: 4, type: "core" },
        { code: "212503", title: "Principles of Finance", credits: 4, type: "core" },
        { code: "212505", title: "Principles of Marketing", credits: 4, type: "core" },
        { code: "212507", title: "Principles of Management", credits: 4, type: "core" },
        { code: "212509", title: "Micro Economics", credits: 4, type: "core" },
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
        {
          code: "222501",
          title: "Computer and Information Technology (Accounting)",
          credits: 4,
          type: "core",
        },
        { code: "222503", title: "Taxation in Bangladesh", credits: 4, type: "core" },
        { code: "222505", title: "Intermediate Accounting", credits: 4, type: "core" },
        { code: "222507", title: "Business Mathematics", credits: 4, type: "core" },
        { code: "222509", title: "Business Statistics (In English)", credits: 4, type: "core" },
        { code: "222511", title: "Macro Economics", credits: 4, type: "core" },
        {
          code: "222513",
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
        { code: "232501", title: "Audit and Assurance", credits: 4, type: "core" },
        { code: "232503", title: "Advanced Accounting-I", credits: 4, type: "core" },
        { code: "232505", title: "Cost Accounting", credits: 4, type: "core" },
        { code: "232507", title: "Management Accounting (In English)", credits: 4, type: "core" },
        { code: "232509", title: "Business and Commercial Laws", credits: 4, type: "core" },
        { code: "232511", title: "Entrepreneurship", credits: 4, type: "core" },
        { code: "232513", title: "Financial Management", credits: 4, type: "core" },
        {
          code: "232515",
          title: "Banking and Insurance Theories, Laws and Accounts",
          credits: 4,
          type: "core",
        },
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
        { code: "242501", title: "Accounting Theory", credits: 4, type: "core" },
        {
          code: "242503",
          title: "Advanced Auditing & Professional Ethics",
          credits: 4,
          type: "core",
        },
        { code: "242505", title: "Accounting Information Systems", credits: 4, type: "core" },
        { code: "242507", title: "Organizational Behavior", credits: 4, type: "core" },
        { code: "242509", title: "Corporate Law and Practices", credits: 4, type: "core" },
        {
          code: "242511",
          title: "Working Capital Management And Financial Statement Analysis",
          credits: 4,
          type: "core",
        },
        { code: "242513", title: "Advanced Accounting-II", credits: 4, type: "core" },
        {
          code: "242515",
          title: "Investment Analysis and Portfolio Management",
          credits: 4,
          type: "core",
        },
        { code: "242517", title: "Research Methodology (In English)", credits: 4, type: "core" },
        { code: "242518", title: "Viva-voce", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
