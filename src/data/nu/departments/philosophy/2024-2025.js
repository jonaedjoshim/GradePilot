// Philosophy — B.A. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Philosophy_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Philosophy_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables and per-course detail headings: 1st Year 700/28 and 2nd
// Year 850/34 match the stated totals. 2nd Year has two choose-one allied
// groups (Sociology/Social Work Practice and Bangladesh Economy/Economic
// History of Islam). NU has not published 3rd/4th-year files for this
// session yet.
export default {
  department: "philosophy",
  title: "Philosophy",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Philosophy_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "211701",
          title: "Problems of Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "211703",
          title: "History of Western Philosophy: Ancient and Medieval",
          credits: 4,
          type: "core",
        },
        {
          code: "211705",
          title: "General Ethics",
          credits: 4,
          type: "core",
        },
        {
          code: "211707",
          title: "Psychology",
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
            "Introducing Sociology or Introduction to Social Work or Introduction to Political Science (choose one)",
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
                  code: "212109",
                  title: "Introduction to Social Work",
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
      publishedAt: "2026-10-18",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Philosophy_Session-2024-2025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        {
          code: "8221751",
          title: "History of Western Philosophy (Modern)",
          credits: 4,
          type: "core",
        },
        {
          code: "8221753",
          title: "Muslim Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "8221755",
          title: "Indian Philosophy: Atheistic School",
          credits: 4,
          type: "core",
        },
        {
          code: "8221757",
          title: "General Logic",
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
          code: "8221762",
          title: "Viva-Voce (Philosophy)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "allied-society",
          label: "Sociology of Bangladesh or Social Work Practice (choose one)",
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
              id: "social-work-practice",
              label: "Social Work Practice",
              courses: [
                {
                  code: "8222159",
                  title: "Social Work Practice",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
          ],
        },
        {
          id: "allied-economy",
          label: "Bangladesh Economy or Economic History of Islam (choose one)",
          choose: 1,
          packages: [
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
            {
              id: "economic-history-of-islam",
              label: "Economic History of Islam",
              courses: [
                {
                  code: "8221863",
                  title: "Economic History of Islam",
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
