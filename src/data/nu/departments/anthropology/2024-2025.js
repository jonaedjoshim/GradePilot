// Anthropology — B.S.S. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Anthropology_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Anthropology_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables: 1st Year 700/28 and 2nd Year 850/34 match the stated
// totals. NU has not published 3rd/4th-year files for this session yet.
export default {
  department: "anthropology",
  title: "Anthropology",
  programme: "bss-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Anthropology_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "214001",
          title: "Introduction to Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "214003",
          title: "Kinship",
          credits: 4,
          type: "core",
        },
        {
          code: "214005",
          title: "Introduction to Biological Anthropology and Archeology",
          credits: 4,
          type: "core",
        },
        {
          code: "214007",
          title: "Other Culture",
          credits: 4,
          type: "core",
        },
        {
          code: "211909",
          title: "Introduction to Political Science",
          credits: 4,
          type: "core",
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
    "2nd Year": {
      publishedAt: "2026-10-13",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Anthropology_Session-2024-2025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        {
          code: "8224051",
          title: "Early Anthropological Theory",
          credits: 4,
          type: "core",
        },
        {
          code: "8224053",
          title: "Research Methodology - I",
          credits: 4,
          type: "core",
        },
        {
          code: "8224055",
          title: "Economic Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "8224057",
          title: "European Social History and Culture",
          credits: 4,
          type: "core",
        },
        {
          code: "8222059",
          title: "Sociology of Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "8222259",
          title: "Bangladesh Economy",
          credits: 4,
          type: "core",
        },
        {
          code: "8221171",
          title: "Functional English",
          credits: 4,
          type: "compulsory",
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
          code: "8224060",
          title: "Viva (Anthropology)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
