// Chemistry — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Chemistry_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd.
// The automatic draft over-counts this PDF: course codes also appear in an
// earlier PLO-mapping matrix, and 212806 is one practical course code with two
// parts (50+50 marks). Manually curated table below reproduces the stated
// totals (900 marks / 36 credits). 2nd Year added 2026-12-14 from the official
// Second-Year-Syllabus_Chemistry PDF: credit rows sum to the stated 38, but
// the row marks sum to 950 against the PDF's stated total of 900 (kept as
// printed; credits are unaffected).
export default {
  department: "chemistry",
  title: "Chemistry",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Chemistry_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        { code: "212801", title: "Physical Chemistry-I", credits: 4, type: "core" },
        {
          code: "212803",
          title: "Fundamentals of Organic Chemistry",
          credits: 4,
          type: "core",
        },
        {
          code: "212805",
          title: "Fundamentals of Inorganic Chemistry",
          credits: 4,
          type: "core",
        },
        {
          code: "212806",
          title:
            "Chemistry Practical-I & II: Qualitative inorganic analysis, inorganic purification & preparations, elementary crystal chemistry",
          credits: 4,
          type: "practical",
        },
        {
          code: "213709",
          title: "Foundations of Mathematics",
          credits: 4,
          type: "core",
        },
        { code: "213711", title: "Calculus-I", credits: 2, type: "core" },
        {
          code: "212707",
          title: "Physics-I (Mechanics, Properties of Matter, Waves and Optics)",
          credits: 4,
          type: "core",
        },
        {
          code: "212709",
          title: "Physics-II (Heat, Thermodynamics and Radiation)",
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
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024%E2%80%932025/Second-Year-Syllabus_Chemistry_Session-2024%E2%80%932025.pdf",
      totalMarks: 900,
      totalCredits: 38,
      courses: [
        { code: "8222851", title: "Physical Chemistry-II", credits: 4, type: "core" },
        { code: "8222853", title: "Organic Chemistry", credits: 4, type: "core" },
        {
          code: "8222855",
          title: "Chemistry of the Representative Elements & Its Applications",
          credits: 4,
          type: "core",
        },
        {
          code: "8222856",
          title: "Quantitative Inorganic Analysis (Practical)",
          credits: 4,
          type: "practical",
        },
        {
          code: "8223757",
          title: "Calculus II and Ordinary Differential Equations",
          credits: 4,
          type: "optional",
        },
        {
          code: "8223758",
          title: "Math Lab (Mathematica)",
          credits: 2,
          type: "practical",
        },
        {
          code: "8222757",
          title: "Physics-III (Electricity and Modern Physics)",
          credits: 4,
          type: "optional",
        },
        {
          code: "8222758",
          title: "Physics-IV (Physics Practical)",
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
          code: "8222858",
          title: "Viva-Voce (Chemistry)",
          credits: 2,
          type: "practical",
        },
      ],
      optionGroups: [],
    },
  },
};
