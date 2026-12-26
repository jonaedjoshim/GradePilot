// Statistics — B.Sc. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Statistics_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Statistics_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables: 1st Year 900/36 and 2nd Year 950/38 match the stated
// totals (all allied courses are required pairs, no choose-one groups).
// NU has not published 3rd/4th-year files for this session yet.
export default {
  department: "statistics",
  title: "Statistics",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Statistics_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213601",
          title: "Introduction to Statistics",
          credits: 4,
          type: "core",
        },
        {
          code: "213603",
          title: "Elementary Probability",
          credits: 4,
          type: "core",
        },
        {
          code: "213605",
          title: "Linear Algebra",
          credits: 4,
          type: "core",
        },
        {
          code: "213606",
          title: "Lab 1: Introduction to Statistics",
          credits: 2,
          type: "practical",
        },
        {
          code: "213608",
          title: "Lab 2: Elementary Probability and Linear Algebra",
          credits: 2,
          type: "practical",
        },
        {
          code: "213709",
          title: "Foundations of Mathematics",
          credits: 4,
          type: "core",
        },
        {
          code: "213711",
          title: "Calculus I",
          credits: 2,
          type: "core",
        },
        {
          code: "212209",
          title: "Principles of Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "212211",
          title: "Bangladesh Agricultural Economics",
          credits: 2,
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
      publishedAt: "2026-10-21",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Statistics_Session-2024-2025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8223651",
          title: "Probability Distribution",
          credits: 4,
          type: "core",
        },
        {
          code: "8223653",
          title: "Sampling Technique",
          credits: 4,
          type: "core",
        },
        {
          code: "8223655",
          title: "Mathematical Methods",
          credits: 4,
          type: "core",
        },
        {
          code: "8223656",
          title: "Lab-3: Numerical Analysis, Probability Distribution, and Sampling Technique",
          credits: 2,
          type: "practical",
        },
        {
          code: "8223658",
          title: "Lab-4: Microsoft Excel and SPSS",
          credits: 2,
          type: "practical",
        },
        {
          code: "8223662",
          title: "Viva-Voce",
          credits: 2,
          type: "core",
        },
        {
          code: "8223757",
          title: "Calculus- II and Ordinary Differential Equations",
          credits: 4,
          type: "core",
        },
        {
          code: "8223758",
          title: "Math Lab (Mathematica)",
          credits: 2,
          type: "practical",
        },
        {
          code: "8222261",
          title: "Money, Banking and Public Finance",
          credits: 4,
          type: "core",
        },
        {
          code: "8222263",
          title: "Bangladesh Economy",
          credits: 2,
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
      ],
      optionGroups: [],
    },
  },
};
