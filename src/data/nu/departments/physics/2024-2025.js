// Physics — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Physics_First_Year_Pub_Date_12112025.pdf
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd:
// credit total 36 and marks total 900 match the PDF. 2nd Year added
// 2026-12-14 from the official Second-Year-Syllabus_Physics PDF (950 marks /
// 38 credits with any two allied sets, mirroring the 1st-year group shape).
// NU has not published 3rd/4th-year files for this session yet.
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
    "2nd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024%E2%80%932025/Second-Year-Syllabus_Physics_Session-2024%E2%80%932025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8222751",
          title: "Electricity and Magnetism",
          credits: 4,
          type: "core",
        },
        {
          code: "8222753",
          title: "Geometrical and Physical Optics",
          credits: 4,
          type: "core",
        },
        { code: "8222755", title: "Classical Mechanics", credits: 4, type: "core" },
        {
          code: "8222758",
          title:
            "Physics Practical-II (Electricity and Magnetism, Geometrical and Physical Optics)",
          credits: 4,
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
          code: "8222760",
          title: "Viva Voce (Physics)",
          credits: 2,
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
                  code: "8223757",
                  title: "Calculus-II and Ordinary Differential Equations",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "8223758",
                  title: "Math Lab (Mathematica)",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "B",
              label: "Group-B (Chemistry)",
              courses: [
                {
                  code: "8222859",
                  title: "General Chemistry-II",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "8222861",
                  title: "Environmental Chemistry",
                  credits: 2,
                  type: "optional",
                },
              ],
            },
            {
              id: "C",
              label: "Group-C (Statistics)",
              courses: [
                {
                  code: "8223659",
                  title: "Methods of Statistics",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "8223660",
                  title: "Statistics Practical-II",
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
