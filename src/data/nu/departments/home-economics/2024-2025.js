// Home Economics — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Home_Economics_First_Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table (theory/practical code pairs read from the merged title
// cells): 900 marks / 36 credits match the stated total. The 2nd-year
// syllabus uses an "Either Group-A or Group-B" allied structure that the
// current additive option-group model cannot represent faithfully, so it
// is intentionally omitted until the data model grows an exclusive-group
// concept; 3rd/4th-year files are not published yet.
export default {
  department: "home-economics",
  title: "Home Economics",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Home_Economics_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213501",
          title: "Basic Nutrition and Nutrition in the Life Cycle",
          credits: 4,
          type: "core",
        },
        {
          code: "213503",
          title: "Philosophy of Management and Entrepreneurship",
          credits: 4,
          type: "core",
        },
        {
          code: "213505",
          title: "Maternal and Child Health",
          credits: 4,
          type: "core",
        },
        {
          code: "213506",
          title: "Practical",
          credits: 4,
          type: "practical",
        },
        {
          code: "212807",
          title: "Chemistry-I",
          credits: 4,
          type: "core",
        },
        {
          code: "212808",
          title: "Chemistry-I Practical",
          credits: 2,
          type: "practical",
        },
        {
          code: "213407",
          title: "Basic Psychology",
          credits: 4,
          type: "core",
        },
        {
          code: "213408",
          title: "Basic Psychology Practical",
          credits: 2,
          type: "practical",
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
      optionGroups: [],
    },
  },
};
