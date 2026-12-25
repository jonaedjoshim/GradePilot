// Sanskrit — B.A. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Sanskrit_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Sanskrit_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables and per-course detail headings: 1st Year 700/28 and 2nd
// Year 850/34 match the stated totals. 1st Year either/or codes are
// 211011/212009/211909 (211011's Bengali title is garbled in PDF text
// extraction; cross-checked as "History of Bengali Language and Practical
// Bengali"). 2nd Year has two choose-one allied groups. NU has not
// published 3rd/4th-year files for this session yet.
export default {
  department: "sanskrit",
  title: "Sanskrit",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Sanskrit_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211301",
          title: "History of Sanskrit Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "211303",
          title: "Sanskrit Language and Grammer-1",
          credits: 4,
          type: "core",
        },
        {
          code: "211305",
          title: "History of Vedic Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "211307",
          title: "Sanskrit Story Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture, and Identity",
          credits: 4,
          type: "compulsory",
        },
        {
          code: "219903",
          title: "Information and Communication Technology",
          credits: 3,
          type: "compulsory",
        },
        {
          code: "219904",
          title: "Lab: Information and Communication Technology",
          credits: 1,
          type: "practical",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label:
            "History of Bengali Language and Practical Bengali or Introducing Sociology or Introduction to Political Science (choose one)",
          choose: 1,
          packages: [
            {
              id: "bengali-language",
              label: "History of Bengali Language and Practical Bengali",
              courses: [
                {
                  code: "211011",
                  title: "History of Bengali Language and Practical Bengali",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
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
              id: "political-science",
              label: "Introduction to Political Science",
              courses: [
                {
                  code: "211909",
                  title: "Introduction to Political Science",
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
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Sanskrit_Session-2024-2025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        {
          code: "8221351",
          title: "Sanskrit Language and Grammar-2",
          credits: 4,
          type: "core",
        },
        {
          code: "8221353",
          title: "Sanskrit Poetry",
          credits: 4,
          type: "core",
        },
        {
          code: "8221355",
          title: "Sanskrit Prose",
          credits: 4,
          type: "core",
        },
        {
          code: "8221357",
          title: "Sanskrit Poetics",
          credits: 4,
          type: "core",
        },
        {
          code: "8221171",
          title: "Functional English",
          credits: 4,
          type: "compulsory",
        },
        {
          code: "8226601",
          title: "Applied Information and Communication Technology (Applied ICT)",
          credits: 3,
          type: "compulsory",
        },
        {
          code: "8226602",
          title: "Practical: Applied ICT",
          credits: 1,
          type: "practical",
        },
        {
          code: "8221360",
          title: "Viva-voce (Sanskrit)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "allied-society",
          label: "Sociology of Bangladesh or History of Bengali Literature (choose one)",
          choose: 1,
          packages: [
            {
              id: "sociology-of-bangladesh",
              label: "Sociology of Bangladesh",
              courses: [
                {
                  code: "8222059",
                  title: "Sociology of Bangladesh",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "history-of-bengali-literature",
              label: "History of Bengali Literature",
              courses: [
                {
                  code: "8221061",
                  title: "History of Bengali Literature",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
          ],
        },
        {
          id: "allied-economy",
          label: "Bangladesh Society and Culture or Bangladesh Economy (choose one)",
          choose: 1,
          packages: [
            {
              id: "bangladesh-society-and-culture",
              label: "Bangladesh Society and Culture",
              courses: [
                {
                  code: "8222165",
                  title: "Bangladesh Society and Culture",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "bangladesh-economy",
              label: "Bangladesh Economy",
              courses: [
                {
                  code: "8222259",
                  title: "Bangladesh Economy",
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
