// Mathematics — B.Sc. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (Mathematics.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 700/28, 2nd Year 700/28 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. 1st/2nd Year have
// "Any TWO" allied blocks (theory+practical packages); 4th Year has an
// "Any Two" optional block (243713/243715/243717).
export default {
  department: "mathematics",
  title: "Mathematics",
  programme: "bsc-honours",
  session: "2013-2014",
  years: {
    "1st Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/1st%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "213701",
          title: "Fundamentals of Mathematics",
          credits: 3,
          type: "core",
        },
        {
          code: "213703",
          title: "Calculus - I",
          credits: 3,
          type: "core",
        },
        {
          code: "213705",
          title: "Linear Algebra",
          credits: 3,
          type: "core",
        },
        {
          code: "213707",
          title: "Analytic and Vector Geometry",
          credits: 3,
          type: "core",
        },
        {
          code: "211501",
          title: "History of the Emergence of Independent Bangladesh",
          credits: 4,
          type: "compulsory",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label: "Any TWO of the following",
          choose: 2,
          packages: [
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
            {
              id: "statistics",
              label: "Statistics",
              courses: [
                {
                  code: "213607",
                  title: "Introduction to Statistics",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "213608",
                  title: "Statistics Practical-I",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "physics",
              label: "Physics",
              courses: [
                {
                  code: "212707",
                  title: "Physics-I (Mechanics, Properties of Matter, Waves & Optics)",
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
          ],
        },
      ],
    },
    "2nd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/2nd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "223701",
          title: "Calculus -II",
          credits: 4,
          type: "core",
        },
        {
          code: "223703",
          title: "Ordinary Differential Equations",
          credits: 4,
          type: "core",
        },
        {
          code: "223705",
          title: "Computer Programming (Fortran)",
          credits: 4,
          type: "core",
        },
        {
          code: "223706",
          title: "Math Lab (Practical)",
          credits: 4,
          type: "practical",
        },
        {
          code: "221109",
          title: "English (Compulsory)",
          credits: 0,
          nonCredit: true,
          type: "compulsory",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label: "Any two of the following",
          choose: 2,
          packages: [
            {
              id: "physics",
              label: "Physics",
              courses: [
                {
                  code: "222707",
                  title: "Physics-III (Electricity and Modern Physics)",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "222708",
                  title: "Physics-IV (Physics Practical)",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "chemistry",
              label: "Chemistry",
              courses: [
                {
                  code: "222807",
                  title: "General Chemistry-II",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "222809",
                  title: "Environmental Chemistry",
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
                  code: "223609",
                  title: "Methods of Statistics",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "223610",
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
    "3rd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/3rd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        {
          code: "233701",
          title: "Abstract Algebra",
          credits: 4,
          type: "core",
        },
        {
          code: "233703",
          title: "Real Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "233705",
          title: "Numerical Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "233707",
          title: "Complex Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "233709",
          title: "Differential Geometry",
          credits: 4,
          type: "core",
        },
        {
          code: "233711",
          title: "Mechanics",
          credits: 4,
          type: "core",
        },
        {
          code: "233713",
          title: "Linear Programming",
          credits: 4,
          type: "core",
        },
        {
          code: "233714",
          title: "Math Lab (Practical)",
          credits: 4,
          type: "practical",
        },
      ],
      optionGroups: [],
    },
    "4th Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/4th%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 1000,
      totalCredits: 40,
      courses: [
        {
          code: "243701",
          title: "Theory of Numbers",
          credits: 4,
          type: "core",
        },
        {
          code: "243703",
          title: "Topology & Functional Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "243705",
          title: "Methods of Applied Mathematics",
          credits: 4,
          type: "core",
        },
        {
          code: "243707",
          title: "Tensor Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "243709",
          title: "Partial Differential equations",
          credits: 4,
          type: "core",
        },
        {
          code: "243711",
          title: "Hydrodynamics",
          credits: 4,
          type: "core",
        },
        {
          code: "243718",
          title: "Math Lab (Practical)",
          credits: 4,
          type: "practical",
        },
        {
          code: "243720",
          title: "Viva-Voce (Comprehensive)",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "optional",
          label: "Any Two of the following",
          choose: 2,
          packages: [
            {
              id: "discrete-mathematics",
              label: "Discrete Mathematics",
              courses: [
                {
                  code: "243713",
                  title: "Discrete Mathematics",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "astronomy",
              label: "Astronomy",
              courses: [
                {
                  code: "243715",
                  title: "Astronomy",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "mathematical-modeling",
              label: "Mathematical Modeling in Biology",
              courses: [
                {
                  code: "243717",
                  title: "Mathematical Modeling in Biology",
                  credits: 4,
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
