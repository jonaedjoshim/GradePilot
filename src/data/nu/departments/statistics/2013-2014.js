// Statistics — B.Sc. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Statistics.doc / Statistic.doc — member spelling varies by year).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 700/28, 2nd Year 700/28 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. 4th Year has
// "Optional Papers (Any two)" theory courses and matching optional
// practical papers, verified against the table structure.
export default {
  department: "statistics",
  title: "Statistics",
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
          code: "213601",
          title: "Introductory Statistics",
          credits: 4,
          type: "core",
        },
        {
          code: "213603",
          title: "Introductory Probability & Numerical Mathematics",
          credits: 4,
          type: "core",
        },
        {
          code: "213604",
          title: "Lab 1: Descriptive Statistics",
          credits: 2,
          type: "practical",
        },
        {
          code: "213606",
          title: "Lab 2: Numerical Mathematics",
          credits: 2,
          type: "practical",
        },
        {
          code: "213709",
          title: "Fundamentals of Mathematics",
          credits: 4,
          type: "core",
        },
        {
          code: "213711",
          title: "Calculus-I",
          credits: 2,
          type: "core",
        },
        {
          code: "212209",
          title: "Principles of Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "212211",
          title: "Bangladesh Agricultural Economics",
          credits: 2,
          type: "core",
        },
        {
          code: "211501",
          title: "History of the Emergence of Independent Bangladesh",
          credits: 4,
          type: "compulsory",
        },
      ],
      optionGroups: [],
    },
    "2nd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/2nd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "223601",
          title: "Probability Distribution",
          credits: 4,
          type: "core",
        },
        {
          code: "223603",
          title: "Sampling Technique",
          credits: 4,
          type: "core",
        },
        {
          code: "223605",
          title: "Linear Algebra",
          credits: 4,
          type: "core",
        },
        {
          code: "223606",
          title: "Lab-3: Probability Distribution and Sampling Technique",
          credits: 2,
          type: "practical",
        },
        {
          code: "223608",
          title: "Lab-4: Linear algebra",
          credits: 2,
          type: "practical",
        },
        {
          code: "223707",
          title: "Calculus- II",
          credits: 4,
          type: "core",
        },
        {
          code: "223708",
          title: "Math Lab (Practical)",
          credits: 2,
          type: "practical",
        },
        {
          code: "222211",
          title: "Money, Banking and Public finance",
          credits: 4,
          type: "core",
        },
        {
          code: "222213",
          title: "Bangladesh Economy",
          credits: 2,
          type: "core",
        },
        {
          code: "221109",
          title: "English (Compulsory)",
          credits: 0,
          nonCredit: true,
          type: "compulsory",
        },
      ],
      optionGroups: [],
    },
    "3rd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/3rd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        {
          code: "233601",
          title: "Sampling Distribution",
          credits: 4,
          type: "core",
        },
        {
          code: "233603",
          title: "Statistical Inference",
          credits: 4,
          type: "core",
        },
        {
          code: "233605",
          title: "Regression Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "233607",
          title: "Design of Experiments",
          credits: 4,
          type: "core",
        },
        {
          code: "233609",
          title: "Applied Statistics",
          credits: 4,
          type: "core",
        },
        {
          code: "233611",
          title: "Introduction to computer and SPSS",
          credits: 4,
          type: "core",
        },
        {
          code: "233612",
          title: "Lab 5: Statistical Inference",
          credits: 2,
          type: "practical",
        },
        {
          code: "233614",
          title: "Lab 6: Regression Analysis",
          credits: 2,
          type: "practical",
        },
        {
          code: "233616",
          title: "Lab 7: Design of Experiments",
          credits: 2,
          type: "practical",
        },
        {
          code: "233618",
          title: "Lab 8: Applied Statistics",
          credits: 2,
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
          code: "243601",
          title: "Multivariate Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "243603",
          title: "Advance Sampling Technique",
          credits: 4,
          type: "core",
        },
        {
          code: "243605",
          title: "Demography",
          credits: 4,
          type: "core",
        },
        {
          code: "243607",
          title: "Computer Programming (FORTRAN & R)",
          credits: 4,
          type: "core",
        },
        {
          code: "243609",
          title: "Stochastic Process",
          credits: 4,
          type: "core",
        },
        {
          code: "243616",
          title: "Lab: 9 Multivariate Analysis",
          credits: 2,
          type: "practical",
        },
        {
          code: "243618",
          title: "Lab: 10 Advance Sampling Technique",
          credits: 2,
          type: "practical",
        },
        {
          code: "243626",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "optional-papers",
          label: "Optional Papers (Any two)",
          choose: 2,
          packages: [
            {
              id: "econometrics",
              label: "Econometrics",
              courses: [
                {
                  code: "243611",
                  title: "Econometrics",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "operational-research",
              label: "Operational Research and Research Methodology",
              courses: [
                {
                  code: "243613",
                  title: "Operational Research and Research Methodology",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "epidemiology",
              label: "Epidemiology & Biostatistics",
              courses: [
                {
                  code: "243615",
                  title: "Epidemiology & Biostatistics",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
          ],
        },
        {
          id: "optional-practicals",
          label: "Optional Practical Papers (Any two)",
          choose: 2,
          packages: [
            {
              id: "lab-econometrics",
              label: "Lab: 11 Econometrics",
              courses: [
                {
                  code: "243620",
                  title: "Lab: 11 Econometrics",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "lab-operational-research",
              label: "Lab: 12 Operational Research & Demography",
              courses: [
                {
                  code: "243622",
                  title: "Lab: 12 Operational Research & Demography",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "lab-epidemiology",
              label: "Lab: 13 Epidemiology & Biostatistics",
              courses: [
                {
                  code: "243624",
                  title: "Lab: 13 Epidemiology & Biostatistics",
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
