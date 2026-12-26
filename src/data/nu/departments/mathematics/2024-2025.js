// Mathematics — B.Sc. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Mathematics_Frist_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Mathematics_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables and per-course detail headings: 1st Year 900/36 and 2nd
// Year 950/38 match the stated totals. Both years have an "Any Two"
// allied block whose packages pair a 4-credit theory course with a
// 2-credit second course. NU has not published 3rd/4th-year files for
// this session yet.
export default {
  department: "mathematics",
  title: "Mathematics",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Mathematics_Frist_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213701",
          title: "Fundamentals of Mathematics",
          credits: 4,
          type: "core",
        },
        {
          code: "213703",
          title: "Fundamentals of Calculus",
          credits: 4,
          type: "core",
        },
        {
          code: "213705",
          title: "Linear Algebra and Analytic Geometry",
          credits: 4,
          type: "core",
        },
        {
          code: "213706",
          title: "Math Lab-Practical I (Mathematica)",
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
          label: "Any Two of the following",
          choose: 2,
          packages: [
            {
              id: "physics",
              label: "Physics",
              courses: [
                {
                  code: "212707",
                  title: "Physics-I (Mechanics, Properties of Matter, Waves, and Optics)",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "212709",
                  title: "Physics-II (Heat, Thermodynamics and Radiation)",
                  credits: 2,
                  type: "optional",
                },
              ],
            },
            {
              id: "statistics",
              label: "Statistics",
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
            {
              id: "economics",
              label: "Economics",
              courses: [
                {
                  code: "212209",
                  title: "Principles of Economics",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "212211",
                  title: "Bangladesh Agricultural Economics",
                  credits: 2,
                  type: "optional",
                },
              ],
            },
            {
              id: "chemistry",
              label: "Chemistry",
              courses: [
                {
                  code: "212807",
                  title: "Chemistry-I",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "212808",
                  title: "Chemistry-I Practical",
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
      publishedAt: "2026-10-15",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Mathematics_Session-2024-2025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8223751",
          title: "Advanced Calculus",
          credits: 4,
          type: "core",
        },
        {
          code: "8223753",
          title: "Ordinary Differential Equations",
          credits: 4,
          type: "core",
        },
        {
          code: "8223755",
          title: "Programming Fundamentals (FORTRAN)",
          credits: 4,
          type: "core",
        },
        {
          code: "8223756",
          title: "Math Lab-Practical II (Mathematica and FORTRAN)",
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
          code: "8223760",
          title: "Viva-Voce (Mathematics)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label: "Any Two of the following",
          choose: 2,
          packages: [
            {
              id: "physics",
              label: "Physics",
              courses: [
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
              ],
            },
            {
              id: "statistics",
              label: "Statistics",
              courses: [
                {
                  code: "8223659",
                  title: "Methods of Statistics",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "8223660",
                  title: "Lab: Methods of Statistics",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "economics",
              label: "Economics",
              courses: [
                {
                  code: "8222259",
                  title: "Bangladesh Economy",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "8222267",
                  title: "Mathematical Economics",
                  credits: 2,
                  type: "optional",
                },
              ],
            },
            {
              id: "chemistry",
              label: "Chemistry",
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
          ],
        },
      ],
    },
  },
};
