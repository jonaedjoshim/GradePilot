// Islamic History & Culture — B.A. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Islamic History and Culture.doc / Islamic History & Culture.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English; the parser
// missed 221603's credit cell — verified 4 credits in the table), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. Either/or rows were
// verified against the per-course detail headings.
export default {
  department: "islamic-history-culture",
  title: "Islamic History & Culture",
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
          code: "211601",
          title:
            "History of the Muslims (570-750, Prophet Muhammad (sm), Khulafa-i-Rashidun and the Umayyads)",
          credits: 4,
          type: "core",
        },
        {
          code: "211603",
          title:
            "History of The Muslims (750-1258, The Abbasids and the Regional Dynasties)",
          credits: 4,
          type: "core",
        },
        {
          code: "211605",
          title: "History of The Muslims in Spain (710-1492)",
          credits: 4,
          type: "core",
        },
        {
          code: "211607",
          title:
            "History of The Muslim Rule in Syria, Egypt and North Africa (Fatimids, Ayyubids and Mamluks)",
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
          code: "221601",
          title: "History of the Muslims in India (upto 1526)",
          credits: 4,
          type: "core",
        },
        {
          code: "221603",
          title: "History of the Muslims in India (1526-1858)",
          credits: 4,
          type: "core",
        },
        {
          code: "221605",
          title: "History of Ancient Bengal (upto 1204)",
          credits: 4,
          type: "core",
        },
        {
          code: "221607",
          title: "History of Muslim rule in Bengal (1204 -1757)",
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
          code: "231601",
          title: "History of the Muslims in Persia and Central Asia (13th - 18th century)",
          credits: 4,
          type: "core",
        },
        {
          code: "231603",
          title: "History of the Ottomans (upto 1924)",
          credits: 4,
          type: "core",
        },
        {
          code: "231605",
          title: "History of Bengal (1757-1947)",
          credits: 4,
          type: "core",
        },
        {
          code: "231607",
          title: "History of Modern Europe (Since 1789)",
          credits: 4,
          type: "core",
        },
        {
          code: "231609",
          title: "Muslim Minorities in the Contemporary World",
          credits: 4,
          type: "core",
        },
        {
          code: "231611",
          title: "History of Muslim Administration (570-1258)",
          credits: 4,
          type: "core",
        },
        {
          code: "231613",
          title: "History of World Civilizations",
          credits: 4,
          type: "core",
        },
        {
          code: "231615",
          title:
            "Development of Religious Principles, Institutions, Literature and Science in Islam.",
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
          code: "241601",
          title: "Muslim Historiography (Khilafat; Sultanat and Mughal India)",
          credits: 4,
          type: "core",
        },
        {
          code: "241603",
          title: "Development of Philosophy and Sects in Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "241605",
          title: "Development of Muslim Art and Painting",
          credits: 4,
          type: "core",
        },
        {
          code: "241607",
          title: "Development of Muslim Architecture and Archeology",
          credits: 4,
          type: "core",
        },
        {
          code: "241609",
          title: "History of Muslim Administration in India (Sultanat and Mughal)",
          credits: 4,
          type: "core",
        },
        {
          code: "241611",
          title: "Economic History of Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "241613",
          title: "History of the Muslims of Southeast Asia (upto 1824)",
          credits: 4,
          type: "core",
        },
        {
          code: "241615",
          title: "History of the Modern Muslim States",
          credits: 4,
          type: "core",
        },
        {
          code: "241617",
          title: "Political History of Bangladesh since 1971",
          credits: 4,
          type: "core",
        },
        {
          code: "241618",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
