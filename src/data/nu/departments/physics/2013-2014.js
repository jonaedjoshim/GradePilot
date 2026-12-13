// Physics — B.Sc. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd.
// 1st/2nd year contain an either/or allied-subject table whose titles and
// codes/marks arrive in separate columns; the mapping below follows the order
// of codes and marks cells and reproduces the stated totals (28 credits).
// Note: most old-syllabus papers carry 3-4 credits, unlike the 2024-2025
// session where core papers are 4 credits — picking the wrong session gives
// wrong GPA, which is why the loader previews credit totals.
export default {
  department: "physics",
  title: "Physics",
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
        { code: "212701", title: "Mechanics", credits: 3, type: "core" },
        {
          code: "212703",
          title: "Properties of Matter, Waves & Oscillations",
          credits: 3,
          type: "core",
        },
        {
          code: "212705",
          title: "Heat, Thermodynamics and Radiation",
          credits: 3,
          type: "core",
        },
        { code: "212706", title: "Physics Practical-I", credits: 3, type: "practical" },
        {
          code: "213709",
          title: "Fundamentals of Mathematics",
          credits: 4,
          type: "core",
        },
        { code: "213711", title: "Calculus-I", credits: 2, type: "core" },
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
          label: "Chemistry-I or Introduction to Statistics (choose one)",
          choose: 1,
          packages: [
            {
              id: "chemistry",
              label: "Chemistry-I",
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
              id: "statistics",
              label: "Introduction to Statistics",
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
        { code: "222701", title: "Electricity & Magnetism", credits: 4, type: "core" },
        {
          code: "222703",
          title: "Geometrical & Physical Optics",
          credits: 4,
          type: "core",
        },
        { code: "222705", title: "Classical Mechanics", credits: 4, type: "core" },
        { code: "222706", title: "Physics Practical-II", credits: 4, type: "practical" },
        { code: "223707", title: "Calculus-II", credits: 4, type: "core" },
        { code: "223708", title: "Math Lab (Practical)", credits: 2, type: "practical" },
        {
          code: "221109",
          title: "English (Compulsory)",
          credits: 0,
          type: "compulsory",
          nonCredit: true,
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label: "General Chemistry-II or Methods of Statistics (choose one)",
          choose: 1,
          packages: [
            {
              id: "chemistry",
              label: "General Chemistry-II",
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
              label: "Methods of Statistics",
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
        { code: "232701", title: "Atomic & Molecular Physics", credits: 4, type: "core" },
        { code: "232703", title: "Quantum Mechanics-I", credits: 4, type: "core" },
        {
          code: "232705",
          title: "Computer Fundamentals and Numerical Analysis",
          credits: 4,
          type: "core",
        },
        { code: "232707", title: "Electronics-I", credits: 4, type: "core" },
        { code: "232709", title: "Nuclear Physics-I", credits: 4, type: "core" },
        { code: "232711", title: "Solid State Physics-I", credits: 4, type: "core" },
        { code: "232713", title: "Mathematical Physics", credits: 4, type: "core" },
        { code: "232714", title: "Physics Practical-III", credits: 4, type: "practical" },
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
        { code: "242701", title: "Nuclear Physics-II", credits: 4, type: "core" },
        { code: "242703", title: "Solid State Physics-II", credits: 4, type: "core" },
        { code: "242705", title: "Quantum Mechanics-II", credits: 4, type: "core" },
        { code: "242707", title: "Electronics-II", credits: 4, type: "core" },
        { code: "242709", title: "Classical Electrodynamics", credits: 4, type: "core" },
        { code: "242711", title: "Statistical Mechanics", credits: 4, type: "core" },
        {
          code: "242713",
          title: "Computer Application and Programming",
          credits: 4,
          type: "core",
        },
        {
          code: "242715",
          title: "Theory of Relativity and Cosmology",
          credits: 4,
          type: "core",
        },
        { code: "242716", title: "Physics Practical-IV", credits: 4, type: "practical" },
        { code: "242718", title: "Viva-Voce", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
