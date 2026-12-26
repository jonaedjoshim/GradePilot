// Soil Science — B.Sc. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Soil_Science_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Soil_Science_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables: 1st Year 900/36 and 2nd Year 950/38 match the stated
// totals. The 2nd-year summary table prints Chemistry-II as 8222857 while
// its detail heading (and other departments' allied lists) use 8222859;
// the detail-heading code is used here. NU has not published 3rd/4th-year
// files for this session yet.
export default {
  department: "soil-science",
  title: "Soil Science",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Soil_Science_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213301",
          title: "Introductory Soils-I",
          credits: 4,
          type: "core",
        },
        {
          code: "213303",
          title: "Introductory Soils-II",
          credits: 4,
          type: "core",
        },
        {
          code: "213305",
          title: "Introduction to Environmental Science",
          credits: 4,
          type: "core",
        },
        {
          code: "213306",
          title: "Soil Science Practical",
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
          code: "213007",
          title: "Botany-I",
          credits: 4,
          type: "core",
        },
        {
          code: "213008",
          title: "Botany-I Practical",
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
    "2nd Year": {
      publishedAt: "2026-10-21",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Soil_Science_Session-2024-2025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8223351",
          title: "Soil Physics-1",
          credits: 4,
          type: "core",
        },
        {
          code: "8223353",
          title: "General Microbiology",
          credits: 4,
          type: "core",
        },
        {
          code: "8223355",
          title: "Soil Mineralogy and colloids",
          credits: 4,
          type: "core",
        },
        {
          code: "8223366",
          title: "Soil Science Practical",
          credits: 4,
          type: "practical",
        },
        {
          code: "8222859",
          title: "Chemistry-II",
          credits: 4,
          type: "core",
        },
        {
          code: "8222861",
          title: "Environmental Chemistry",
          credits: 2,
          type: "core",
        },
        {
          code: "8223057",
          title: "Botany - II",
          credits: 4,
          type: "core",
        },
        {
          code: "8223058",
          title: "Botany Practical - II",
          credits: 2,
          type: "practical",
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
          code: "8223358",
          title: "Viva voce ( Soil Science)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
