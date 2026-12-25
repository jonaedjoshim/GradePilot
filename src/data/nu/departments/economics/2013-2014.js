// Economics — B.S.S. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (Economics.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. 4th Year has an
// "Optional (Any Two)" group of four courses (242215/242217/242219/242221).
export default {
  department: "economics",
  title: "Economics",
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
          code: "212201",
          title: "Basic Microeconomics",
          credits: 4,
          type: "core",
        },
        {
          code: "212203",
          title: "Basic Macroeconomics",
          credits: 4,
          type: "core",
        },
        {
          code: "212205",
          title: "Basic Mathematics",
          credits: 4,
          type: "core",
        },
        {
          code: "212207",
          title: "Basic Statistics",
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
            "Introducing Sociology or Introduction to Social Work (choose one)",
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
          code: "222201",
          title: "Intermediate Microeconomics",
          credits: 4,
          type: "core",
        },
        {
          code: "222203",
          title: "Mathematical Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "222205",
          title: "Introduction to Business (In English/Bengali)",
          credits: 4,
          type: "core",
        },
        {
          code: "222207",
          title: "Computer and Information Technology",
          credits: 4,
          type: "core",
        },
        {
          code: "221909",
          title: "Political Organization and Political System of UK and USA",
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
          code: "232201",
          title: "Intermediate Macroeconomics",
          credits: 4,
          type: "core",
        },
        {
          code: "232203",
          title: "Statistics for Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "232205",
          title: "Studies on Bangladesh Economy",
          credits: 4,
          type: "core",
        },
        {
          code: "232207",
          title: "Development of Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "232209",
          title: "International Economics-I",
          credits: 4,
          type: "core",
        },
        {
          code: "232211",
          title: "Public Finance",
          credits: 4,
          type: "core",
        },
        {
          code: "232213",
          title: "Urban Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "232215",
          title: "Agricultural and Rural Economics",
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
          code: "242201",
          title: "Money, Banking and Finance",
          credits: 4,
          type: "core",
        },
        {
          code: "242203",
          title: "International Economics-II",
          credits: 4,
          type: "core",
        },
        {
          code: "242205",
          title: "Research Methodology",
          credits: 4,
          type: "core",
        },
        {
          code: "242207",
          title: "Industrial Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "242209",
          title: "Environmental and Resource Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "242211",
          title: "Population and Health Economics",
          credits: 4,
          type: "core",
        },
        {
          code: "242213",
          title: "Economic Thought",
          credits: 4,
          type: "core",
        },
        {
          code: "242222",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "optional",
          label: "Optional (Any Two)",
          choose: 2,
          packages: [
            {
              id: "econometrics",
              label: "Econometrics",
              courses: [
                {
                  code: "242215",
                  title: "Econometrics",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "economic-systems",
              label: "Economic Systems and Development Patterns",
              courses: [
                {
                  code: "242217",
                  title: "Economic Systems and Development Patterns",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "economics-of-planning",
              label: "Economics of Planning",
              courses: [
                {
                  code: "242219",
                  title: "Economics of Planning",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "islamic-economics",
              label: "Islamic Economics",
              courses: [
                {
                  code: "242221",
                  title: "Islamic Economics",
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
