// Chemistry — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Chemistry_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd.
// The automatic draft over-counts this PDF: course codes also appear in an
// earlier PLO-mapping matrix, and 212806 is one practical course code with two
// parts (50+50 marks). Manually curated table below reproduces the stated
// totals (900 marks / 36 credits). NU has not published working 2nd-year
// files for this session yet, so only 1st Year is present.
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
  },
};
