// Physics — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Physics_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd:
// credit total 36 and marks total 900 match the PDF. NU has not published
// 3rd/4th year (or working 2nd-year files) for this session yet, so only
// 1st Year is present.
export default {
  department: "physics",
  title: "Physics",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Physics_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        { code: "212701", title: "Mechanics", credits: 4, type: "core" },
        {
          code: "212703",
          title: "Properties of Matter, Waves & Oscillations",
          credits: 4,
          type: "core",
        },
        {
          code: "212705",
          title: "Heat, Thermodynamics and Radiation",
          credits: 4,
          type: "core",
        },
        {
          code: "212706",
          title:
            "Practical-I (Properties of Matter, Waves & Oscillations, Heat, Thermodynamics and Radiation)",
          credits: 4,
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
      optionGroups: [
        {
          id: "allied",
          label: "Any two sets from following groups",
          choose: 2,
          packages: [
            {
              id: "A",
              label: "Group-A (Mathematics)",
              courses: [
                {
                  code: "213709",
                  title: "Foundations of Mathematics",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "213711",
                  title: "Calculus-1",
                  credits: 2,
                  type: "optional",
                },
              ],
            },
            {
              id: "B",
              label: "Group-B (Chemistry)",
              courses: [
                { code: "212807", title: "Chemistry-I", credits: 4, type: "optional" },
                {
                  code: "212808",
                  title: "Chemistry-I Practical",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "C",
              label: "Group-C (Statistics)",
              courses: [
                {
                  code: "213607",
                  title: "Fundamentals of Statistics",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "213610",
                  title: "Lab-1: Fundamentals of Statistics",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
          ],
        },
      ],
    },
  },
};
