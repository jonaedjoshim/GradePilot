// Sociology — B.S.S. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (Sociology.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. Either/or rows were
// verified against the per-course detail headings.
export default {
  department: "sociology",
  title: "Sociology",
  programme: "bss-honours",
  session: "2013-2014",
  years: {
    "1st Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/1st%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 600,
      totalCredits: 24,
      courses: [
        {
          code: "212001",
          title: "Introductory Sociology",
          credits: 4,
          type: "core",
        },
        {
          code: "212003",
          title: "Social History & World Civilization",
          credits: 4,
          type: "core",
        },
        {
          code: "212005",
          title: "Political Sociology",
          credits: 4,
          type: "core",
        },
        {
          code: "212007",
          title: "Social Problems",
          credits: 4,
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
          label:
            "Introduction to Political Theory or Principles of Economics (choose one)",
          choose: 1,
          packages: [
            {
              id: "political-theory",
              label: "Introduction to Political Theory",
              courses: [
                {
                  code: "211909",
                  title: "Introduction to Political Theory",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "economics",
              label: "Principles of Economics",
              courses: [
                {
                  code: "212209",
                  title: "Principles of Economics",
                  credits: 4,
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
      totalMarks: 600,
      totalCredits: 24,
      courses: [
        {
          code: "222001",
          title: "Introductory Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "222003",
          title: "Classical Social Thought",
          credits: 4,
          type: "core",
        },
        {
          code: "222005",
          title: "Social Statistics",
          credits: 4,
          type: "core",
        },
        {
          code: "222007",
          title: "Research Methodology",
          credits: 4,
          type: "core",
        },
        {
          code: "221909",
          title: "Political Organization And Political System Of UK And USA",
          credits: 4,
          type: "core",
        },
        {
          code: "222209",
          title: "Bangladesh Economy",
          credits: 4,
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
          code: "232001",
          title: "Classical Sociological Theory",
          credits: 4,
          type: "core",
        },
        {
          code: "232003",
          title: "Rural Sociology",
          credits: 4,
          type: "core",
        },
        {
          code: "232005",
          title: "Sociology of Religion",
          credits: 4,
          type: "core",
        },
        {
          code: "232007",
          title: "Social Inequality",
          credits: 4,
          type: "core",
        },
        {
          code: "232009",
          title: "Societies and Communities",
          credits: 4,
          type: "core",
        },
        {
          code: "232011",
          title: "Social Structure of Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "232013",
          title: "Urban Sociology",
          credits: 4,
          type: "core",
        },
        {
          code: "232015",
          title: "Social Psychology",
          credits: 4,
          type: "core",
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
          code: "242001",
          title: "Gender, Society and Development",
          credits: 4,
          type: "core",
        },
        {
          code: "242003",
          title: "Sociology of Development",
          credits: 4,
          type: "core",
        },
        {
          code: "242005",
          title: "Social Demography",
          credits: 4,
          type: "core",
        },
        {
          code: "242007",
          title: "Sociology of Environment",
          credits: 4,
          type: "core",
        },
        {
          code: "242009",
          title: "Sociology of Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "242011",
          title: "Social Change",
          credits: 4,
          type: "core",
        },
        {
          code: "242013",
          title: "Deviance and Crime",
          credits: 4,
          type: "core",
        },
        {
          code: "242015",
          title: "Industrial Sociology",
          credits: 4,
          type: "core",
        },
        {
          code: "242017",
          title: "Peasant Society",
          credits: 4,
          type: "core",
        },
        {
          code: "242018",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
