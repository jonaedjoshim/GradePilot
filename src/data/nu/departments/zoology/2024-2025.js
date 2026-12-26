// Zoology — B.Sc. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Zoology_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Zoology_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables (allied theory+practical pairs read from merged title
// cells): 1st Year 900/36 and 2nd Year 950/38 match the stated totals.
// NU has not published 3rd/4th-year files for this session yet.
export default {
  department: "zoology",
  title: "Zoology",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Zoology_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213101",
          title: "Introduction to Zoology",
          credits: 4,
          type: "core",
        },
        {
          code: "213103",
          title: "Animal Diversity-I: Protozoa and Non-chordates",
          credits: 4,
          type: "core",
        },
        {
          code: "213105",
          title: "Ecology",
          credits: 4,
          type: "core",
        },
        {
          code: "213106",
          title: "Zoology Practical-I",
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
          title: "Botany Lab-I",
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
      publishedAt: "2026-10-13",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Zoology_Session-2024-2025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8223151",
          title: "Animal Diversity -II: Lower Chordates and Chordates",
          credits: 4,
          type: "core",
        },
        {
          code: "8223153",
          title: "Comparative Anatomy: Protozoa, Non-chordates and Chordates",
          credits: 4,
          type: "core",
        },
        {
          code: "8223155",
          title: "Environmental Biology",
          credits: 4,
          type: "core",
        },
        {
          code: "8223156",
          title: "Zoology Practical - II",
          credits: 4,
          type: "practical",
        },
        {
          code: "8222859",
          title: "General Chemistry-II",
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
          title: "Botany-II",
          credits: 4,
          type: "core",
        },
        {
          code: "8223058",
          title: "Botany Practical -II",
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
          code: "8223160",
          title: "Viva-Voce (Zoology)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
