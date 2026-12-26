// Political Science — B.S.S. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Political Science.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. Note the 1st-year
// either/or Economics detail heading is code 211509 (the summary table's
// stray 212209 row has no detail section and is ignored).
export default {
  department: "political-science",
  title: "Political Science",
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
          code: "211901",
          title: "Political Institutions and Organizations",
          credits: 4,
          type: "core",
        },
        {
          code: "211903",
          title: "Western Political Thought",
          credits: 4,
          type: "core",
        },
        {
          code: "211905",
          title: "Major Foreign Governments: UK, USA & France",
          credits: 4,
          type: "core",
        },
        {
          code: "211907",
          title: "Introduction to Public Administration",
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
            "Introducing Sociology or Introduction to Social Work or Principles of Economics (choose one)",
          choose: 1,
          packages: [
            {
              id: "sociology",
              label: "Introducing Sociology",
              courses: [
                {
                  code: "212009",
                  title: "Introducing Sociology",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "social-work",
              label: "Introduction to Social Work",
              courses: [
                {
                  code: "212111",
                  title: "Introduction to Social Work",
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
                  code: "211509",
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
          code: "221901",
          title: "Political and Constitutional Development in British India (1757 to 1947)",
          credits: 4,
          type: "core",
        },
        {
          code: "221903",
          title: "Political Economy of Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "221905",
          title: "Women in Politics and Development",
          credits: 4,
          type: "core",
        },
        {
          code: "221907",
          title: "Oriental Political Thought",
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
      optionGroups: [
        {
          id: "allied",
          label:
            "Sociology of Bangladesh or Bangladesh Society and Culture (choose one)",
          choose: 1,
          packages: [
            {
              id: "sociology-of-bangladesh",
              label: "Sociology of Bangladesh",
              courses: [
                {
                  code: "222009",
                  title: "Sociology of Bangladesh",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "bangladesh-society-and-culture",
              label: "Bangladesh Society and Culture",
              courses: [
                {
                  code: "222115",
                  title: "Bangladesh Society and Culture",
                  credits: 4,
                  type: "optional",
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
          code: "231901",
          title: "Political and Constitutional Development in Bangladesh (1971 to date)",
          credits: 4,
          type: "core",
        },
        {
          code: "231903",
          title: "Fundamentals of International Politics",
          credits: 4,
          type: "core",
        },
        {
          code: "231905",
          title: "Government and Politics in South Asia: India, Pakistan, Nepal and SriLanka",
          credits: 4,
          type: "core",
        },
        {
          code: "231907",
          title: "Approaches to the Study of Politics",
          credits: 4,
          type: "core",
        },
        {
          code: "231909",
          title: "Introduction to Peace and Conflict Studies",
          credits: 4,
          type: "core",
        },
        {
          code: "231911",
          title: "Public Administration in Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "231913",
          title: "Research Methodology and Statistics",
          credits: 4,
          type: "core",
        },
        {
          code: "231915",
          title: "Political Sociology",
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
          code: "241901",
          title: "Political Theories: Changes and Continuities",
          credits: 4,
          type: "core",
        },
        {
          code: "241903",
          title: "Local Government and Rural Development in Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "241905",
          title: "Introduction to Public Policy",
          credits: 4,
          type: "core",
        },
        {
          code: "241907",
          title: "Government and Politics in East Asia: China, Japan and South Korea",
          credits: 4,
          type: "core",
        },
        {
          code: "241909",
          title: "Environment and Development",
          credits: 4,
          type: "core",
        },
        {
          code: "241911",
          title: "Foreign Relations of Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "241913",
          title: "Legislative Process in Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "241915",
          title: "Globalization, Regionalism and International Financial Institutions",
          credits: 4,
          type: "core",
        },
        {
          code: "241917",
          title: "Modern Political Thought",
          credits: 4,
          type: "core",
        },
        {
          code: "241918",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
