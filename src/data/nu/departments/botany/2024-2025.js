// Botany — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Botany_First_Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table (allied Chemistry/Zoology theory+practical pairs read from
// merged title cells): 900 marks / 36 credits match the stated total.
// No 2nd-year PDF is listed on nu.ac.bd at extraction time, so only 1st
// Year is included until NU publishes it.
export default {
  department: "botany",
  title: "Botany",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Botany_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213001",
          title: "Microbiology",
          credits: 4,
          type: "core",
        },
        {
          code: "213003",
          title: "Mycology",
          credits: 4,
          type: "core",
        },
        {
          code: "213005",
          title: "Phycology",
          credits: 4,
          type: "core",
        },
        {
          code: "213006",
          title: "Practical-I (Microbiology, Mycology and Phycology)",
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
          title: "Chemistry-1 Practical",
          credits: 2,
          type: "practical",
        },
        {
          code: "213107",
          title: "Zoology-I",
          credits: 4,
          type: "core",
        },
        {
          code: "213108",
          title: "Zoology Practical-I",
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
