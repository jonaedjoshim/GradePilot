// Geography & Environmental Studies — B.Sc. (Honours), session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Geography and Environment.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables
// (allied theory+practical pairs read from merged title cells, either/or
// rows verified against detail headings): 1st Year 700/28, 2nd Year
// 700/28 (incl. non-credit English), 3rd Year 800/32 and 4th Year 1000/40
// match the stated totals. 1st/2nd Year allied courses follow
// "Either Group-A or Group-B", modelled as exclusiveOptionGroups.
export default {
  department: "geography-and-environmental-studies",
  title: "Geography & Environmental Studies",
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
          code: "213201",
          title: "Introduction to Geography and Environment",
          credits: 3,
          type: "core",
        },
        {
          code: "213203",
          title: "Introduction to Physical Geography",
          credits: 3,
          type: "core",
        },
        {
          code: "213205",
          title: "Introduction to Human Geography",
          credits: 3,
          type: "core",
        },
        {
          code: "213206",
          title: "Practical-I",
          credits: 3,
          type: "practical",
        },
        {
          code: "211501",
          title: "History of the Emergence of Independent Bangladesh",
          credits: 4,
          type: "compulsory",
        },
      ],
      optionGroups: [],
      exclusiveOptionGroups: [
        {
          id: "group-a",
          label: "Group A (Any Two)",
          choose: 2,
          packages: [
            {
              id: "chemistry",
              label: "Chemistry",
              courses: [
                { code: "212807", title: "Chemistry-I", credits: 4, type: "optional" },
                { code: "212808", title: "Chemistry Practical-I", credits: 2, type: "practical" },
              ],
            },
            {
              id: "mathematics",
              label: "Mathematics",
              courses: [
                { code: "213709", title: "Fundamentals of Mathematics", credits: 4, type: "optional" },
                { code: "213711", title: "Calculus-I", credits: 2, type: "optional" },
              ],
            },
            {
              id: "botany",
              label: "Botany",
              courses: [
                { code: "213007", title: "Botany-I", credits: 4, type: "optional" },
                { code: "213008", title: "Botany-I Practical", credits: 2, type: "practical" },
              ],
            },
            {
              id: "zoology",
              label: "Zoology",
              courses: [
                { code: "213105", title: "Zoology-I", credits: 4, type: "optional" },
                { code: "213106", title: "Zoology Practical - I", credits: 2, type: "practical" },
              ],
            },
            {
              id: "statistics",
              label: "Statistics",
              courses: [
                { code: "213607", title: "Introduction to Statistics", credits: 4, type: "optional" },
                { code: "213608", title: "Statistics Practical-I", credits: 2, type: "practical" },
              ],
            },
          ],
        },
        {
          id: "group-b",
          label: "Group B (Any Three)",
          choose: 3,
          packages: [
            {
              id: "sociology",
              label: "Introductory Sociology",
              courses: [
                { code: "212009", title: "Introductory Sociology", credits: 4, type: "optional" },
              ],
            },
            {
              id: "social-work",
              label: "Introduction to Social Work",
              courses: [
                { code: "212111", title: "Introduction to Social Work", credits: 4, type: "optional" },
              ],
            },
            {
              id: "political-theory",
              label: "Introduction to Political Theory",
              courses: [
                { code: "211909", title: "Introduction to Political Theory", credits: 4, type: "optional" },
              ],
            },
            {
              id: "psychology",
              label: "Introduction to Psychology",
              courses: [
                { code: "213905", title: "Introduction to Psychology", credits: 4, type: "optional" },
              ],
            },
            {
              id: "economics",
              label: "Principles of Economics",
              courses: [
                { code: "212209", title: "Principles of Economics", credits: 4, type: "optional" },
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
          code: "223201",
          title: "Geomorphology",
          credits: 4,
          type: "core",
        },
        {
          code: "223203",
          title: "Climatology",
          credits: 4,
          type: "core",
        },
        {
          code: "223205",
          title: "Economic Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "223206",
          title: "Practical-II",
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
      optionGroups: [],
      exclusiveOptionGroups: [
        {
          id: "group-a",
          label: "Group- A: Any two sets of the following",
          choose: 2,
          packages: [
            {
              id: "chemistry",
              label: "Chemistry",
              courses: [
                { code: "222807", title: "General Chemistry-II", credits: 4, type: "optional" },
                { code: "222809", title: "Environmental Chemistry", credits: 2, type: "optional" },
              ],
            },
            {
              id: "mathematics",
              label: "Mathematics",
              courses: [
                { code: "223707", title: "Calculus-II", credits: 4, type: "optional" },
                { code: "223708", title: "Math Lab (Practical)", credits: 2, type: "practical" },
              ],
            },
            {
              id: "botany",
              label: "Botany",
              courses: [
                { code: "223007", title: "Botany-II", credits: 4, type: "optional" },
                { code: "223008", title: "Botany Practical-II", credits: 2, type: "practical" },
              ],
            },
            {
              id: "zoology",
              label: "Zoology",
              courses: [
                { code: "223107", title: "Zoology-II", credits: 4, type: "optional" },
                { code: "223108", title: "Zoology Practical-II", credits: 2, type: "practical" },
              ],
            },
            {
              id: "statistics",
              label: "Statistics",
              courses: [
                { code: "223609", title: "Methods of Statistics", credits: 4, type: "optional" },
                { code: "223610", title: "Statistics Practical-II", credits: 2, type: "practical" },
              ],
            },
          ],
        },
        {
          id: "group-b",
          label: "Group- B",
          choose: 3,
          packages: [
            {
              id: "sociology-of-bangladesh",
              label: "Sociology of Bangladesh",
              courses: [
                { code: "222009", title: "Sociology of Bangladesh", credits: 4, type: "optional" },
              ],
            },
            {
              id: "bangladesh-society-and-culture",
              label: "Bangladesh Society and Culture",
              courses: [
                { code: "222115", title: "Bangladesh Society and Culture", credits: 4, type: "optional" },
              ],
            },
            {
              id: "political-organization",
              label: "Political Organization and The Political System of UK and USA",
              courses: [
                { code: "221909", title: "Political Organization and The Political System of UK and USA", credits: 4, type: "optional" },
              ],
            },
            {
              id: "bangladesh-economy",
              label: "Bangladesh Economy",
              courses: [
                { code: "222209", title: "Bangladesh Economy", credits: 4, type: "optional" },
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
          code: "233201",
          title: "Environmental Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "233203",
          title: "Soil and Biogeography",
          credits: 4,
          type: "core",
        },
        {
          code: "233205",
          title: "Geography of Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "233207",
          title: "World Regional Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "233209",
          title: "Cultural Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "233211",
          title: "Population Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "233213",
          title: "Quantitative Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "233214",
          title: "Practical-III",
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
          code: "243201",
          title: "Geographical Thoughts and Concepts",
          credits: 4,
          type: "core",
        },
        {
          code: "243203",
          title: "Oceanography",
          credits: 4,
          type: "core",
        },
        {
          code: "243205",
          title: "Geography of Disasters",
          credits: 4,
          type: "core",
        },
        {
          code: "243207",
          title: "Political Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "243209",
          title: "Agricultural Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "243211",
          title: "Geography of South Asia",
          credits: 4,
          type: "core",
        },
        {
          code: "243213",
          title: "Urban Geography",
          credits: 4,
          type: "core",
        },
        {
          code: "243215",
          title: "Principles of Remote Sensing and Geographic Information System",
          credits: 4,
          type: "core",
        },
        {
          code: "243216",
          title: "Practical-IV",
          credits: 4,
          type: "practical",
        },
        {
          code: "243218",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
