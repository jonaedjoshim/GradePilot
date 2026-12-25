// Arabic — B.A. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Arabic_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Arabic_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables: 1st Year 700 marks / 28 credits and 2nd Year 850 marks /
// 34 credits match the stated totals. NU has not published 3rd/4th-year
// files for this session yet.
export default {
  department: "arabic",
  title: "Arabic",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Arabic_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211201",
          title: "Study of Al-Quran and Al-Hadith",
          credits: 4,
          type: "core",
        },
        {
          code: "211203",
          title: "History of Arabic Literature (500-750) AD",
          credits: 4,
          type: "core",
        },
        {
          code: "211205",
          title: "Communicative Arabic-I",
          credits: 4,
          type: "core",
        },
        {
          code: "211207",
          title: "Arabic Grammar (Sarf)",
          credits: 4,
          type: "core",
        },
        {
          code: "211711",
          title: "Muslim Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture, and Identity",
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
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Arabic_Session-2024-2025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        {
          code: "8221251",
          title: "Classic Poetry",
          credits: 4,
          type: "core",
        },
        {
          code: "8221253",
          title: "Communicative Arabic-II",
          credits: 4,
          type: "core",
        },
        {
          code: "8221255",
          title: "Arabic Grammar (Nahu)",
          credits: 4,
          type: "core",
        },
        {
          code: "8221257",
          title: "History of Arabic Literature (750-1258) AD",
          credits: 4,
          type: "core",
        },
        {
          code: "8221259",
          title: "Islamic Ideology",
          credits: 4,
          type: "core",
        },
        {
          code: "8221959",
          title: "Political Organization & Political System of UK & USA",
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
          title: "Lab: Applied Information and Communication Technology (Applied ICT)",
          credits: 1,
          type: "practical",
        },
        {
          code: "8221262",
          title: "Viva-Voce (Arabic)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
