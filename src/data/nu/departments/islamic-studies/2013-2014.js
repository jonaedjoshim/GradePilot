// Islamic Studies — B.A. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Islamic Studies.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. Either/or rows were
// verified against the per-course detail headings.
export default {
  department: "islamic-studies",
  title: "Islamic Studies",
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
          code: "211801",
          title: "Quranic Studies",
          credits: 4,
          type: "core",
        },
        {
          code: "211803",
          title: "Introduction to Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "211805",
          title: "Introduction to Islamic Dawah",
          credits: 4,
          type: "core",
        },
        {
          code: "211807",
          title: "Al-Kalam",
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
          code: "221801",
          title: "Introductory Knowledge of Quran",
          credits: 4,
          type: "core",
        },
        {
          code: "221803",
          title: "Study of Al-Hadith",
          credits: 4,
          type: "core",
        },
        {
          code: "221805",
          title: "Al-Sirat al-Nabawiyya",
          credits: 4,
          type: "core",
        },
        {
          code: "221807",
          title: "Social System and Family Welfare in Islam",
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
          code: "231801",
          title: "Study of al-Tafsir",
          credits: 4,
          type: "core",
        },
        {
          code: "231803",
          title: "Principles and History of Tafsir Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "231805",
          title: "Muslim Philosophy and Philosophers",
          credits: 4,
          type: "core",
        },
        {
          code: "231807",
          title: "Sufism and some Prominent Sufis and their Contribution",
          credits: 4,
          type: "core",
        },
        {
          code: "231809",
          title: "Economic System in Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "231811",
          title: "Study of Islamic Law, Personal Law and Law of Inheritance in Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "231813",
          title: "Ethics and Values in Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "231815",
          title: "History of Muslim World",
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
          code: "241801",
          title: "Sayings of the Holy Prophet (SM.) In the Practical Life",
          credits: 4,
          type: "core",
        },
        {
          code: "241803",
          title: "Principles and History of Hadith Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "241805",
          title: "Principles and History of Islamic Jurisprudence",
          credits: 4,
          type: "core",
        },
        {
          code: "241807",
          title: "Political System in Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "241809",
          title: "Study of Major Religions of the World",
          credits: 4,
          type: "core",
        },
        {
          code: "241811",
          title: "Banking and Insurance in Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "241813",
          title: "Muslims' Contribution to Science & Technology",
          credits: 4,
          type: "core",
        },
        {
          code: "241815",
          title: "Islamic Civilization",
          credits: 4,
          type: "core",
        },
        {
          code: "241817",
          title: "Human Rights in Islam",
          credits: 4,
          type: "core",
        },
        {
          code: "241818",
          title: "Viva-Voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
