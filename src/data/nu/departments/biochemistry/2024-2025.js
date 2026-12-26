// Biochemistry and Molecular Biology — B.Sc. (Honours), session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Biochemistry_and_Molecular_Biology_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Biochemistry_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables (theory/practical code pairs read from merged title
// cells): 1st Year 900/36 and 2nd Year 950/38 match the stated totals.
// NU has not published 3rd/4th-year files for this session yet.
export default {
  department: "biochemistry",
  title: "Biochemistry and Molecular Biology",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Biochemistry_and_Molecular_Biology_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "212901",
          title: "Introductory Biochemistry",
          credits: 4,
          type: "core",
        },
        {
          code: "212903",
          title: "Biophysical Chemistry",
          credits: 4,
          type: "core",
        },
        {
          code: "212905",
          title: "Bioorganic Chemistry",
          credits: 4,
          type: "core",
        },
        {
          code: "212906",
          title: "Biochemistry Lab-I",
          credits: 4,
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
          code: "213107",
          title: "Zoology-I",
          credits: 4,
          type: "core",
        },
        {
          code: "213108",
          title: "Zoology Lab-I",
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
      publishedAt: "2026-10-18",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Biochemistry_Session-2024-2025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8222951",
          title: "Enzymes & Bioenergetics",
          credits: 4,
          type: "core",
        },
        {
          code: "8222953",
          title: "Carbohydrate Metabolism",
          credits: 4,
          type: "core",
        },
        {
          code: "8222955",
          title: "Molecular Biology-I",
          credits: 4,
          type: "core",
        },
        {
          code: "8222958",
          title: "Biochemistry Lab-II",
          credits: 4,
          type: "practical",
        },
        {
          code: "8223057",
          title: "Botany-II",
          credits: 4,
          type: "core",
        },
        {
          code: "8223058",
          title: "Botany Lab-II",
          credits: 2,
          type: "practical",
        },
        {
          code: "8223157",
          title: "Zoology-II",
          credits: 4,
          type: "core",
        },
        {
          code: "8223158",
          title: "Zoology Lab-II",
          credits: 2,
          type: "practical",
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
          code: "8221171",
          title: "Functional English",
          credits: 4,
          type: "compulsory",
        },
        {
          code: "8222960",
          title: "Viva-Voce (Biochemistry and Molecular Biology)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
