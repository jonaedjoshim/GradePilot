// History — B.A. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (History.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 all match the stated totals. The 2nd-year
// either/or allied row (Sociology of Bangladesh / Bangladesh Society and
// Culture) was verified cell-by-cell in the Word table and against the
// per-course detail headings (codes 222009 / 222115).
export default {
  department: "history",
  title: "History",
  programme: "ba-honours",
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
          code: "211503",
          title: "Introduction to History",
          credits: 4,
          type: "core",
        },
        {
          code: "211505",
          title: "History of Bengal (from earliest times to 1204)",
          credits: 4,
          type: "core",
        },
        {
          code: "211507",
          title: "History of South Asia upto 1526",
          credits: 4,
          type: "core",
        },
        {
          code: "211509",
          title: "Political and Cultural History of Islam upto 1258",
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
            "Introducing Sociology or Introduction to Social Work or Introduction to Political Theory (choose one)",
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
          code: "221501",
          title: "History of South Asia, 1526-1757",
          credits: 4,
          type: "core",
        },
        {
          code: "221503",
          title: "History of Bengal, 1204-1765",
          credits: 4,
          type: "core",
        },
        {
          code: "221505",
          title: "History of Ancient Civilization",
          credits: 4,
          type: "core",
        },
        {
          code: "221507",
          title: "History of Medieval Civilization",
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
          code: "231501",
          title: "History of Bengal, 1765-1905",
          credits: 4,
          type: "core",
        },
        {
          code: "231503",
          title: "History of South Asia, 1757-1857",
          credits: 4,
          type: "core",
        },
        {
          code: "231505",
          title: "History of West Asia 1560-1914",
          credits: 4,
          type: "core",
        },
        {
          code: "231507",
          title: "History of United States 1776-1860",
          credits: 4,
          type: "core",
        },
        {
          code: "231509",
          title: "History of England, 1485 to 1945",
          credits: 4,
          type: "core",
        },
        {
          code: "231511",
          title: "History of Africa Since Colonial Period",
          credits: 4,
          type: "core",
        },
        {
          code: "231513",
          title: "History of Europe, 1453-1815",
          credits: 4,
          type: "core",
        },
        {
          code: "231515",
          title: "Far East and South-East Asia in Modern Times",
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
          code: "241501",
          title: "History of South Asia 1857-1947",
          credits: 4,
          type: "core",
        },
        {
          code: "241503",
          title: "History of Bengal 1905-1947",
          credits: 4,
          type: "core",
        },
        {
          code: "241505",
          title: "Constitutional History of India under British Colonial Rule 1773-1947",
          credits: 4,
          type: "core",
        },
        {
          code: "241507",
          title: "West Asia in Modern Times upto 1945",
          credits: 4,
          type: "core",
        },
        {
          code: "241509",
          title: "History of Russia and Soviet Union upto 1945",
          credits: 4,
          type: "core",
        },
        {
          code: "241511",
          title: "History of United States 1861-1945",
          credits: 4,
          type: "core",
        },
        {
          code: "241513",
          title: "History of Europe 1815-1939",
          credits: 4,
          type: "core",
        },
        {
          code: "241515",
          title: "Bangladesh: National Culture and Heritage",
          credits: 4,
          type: "core",
        },
        {
          code: "241517",
          title: "History of Resistance Movement and Subalterns (Selected Topics)",
          credits: 4,
          type: "core",
        },
        {
          code: "241518",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
