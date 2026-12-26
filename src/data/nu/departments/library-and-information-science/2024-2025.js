// Library & Information Science — B.S.S. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Library_Science_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Library-and-Information-Science_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables: 1st Year 700/28 and 2nd Year 850/34 match the stated
// totals. 2nd Year has two choose-one allied groups. NU has not published
// 3rd/4th-year files for this session yet.
export default {
  department: "library-and-information-science",
  title: "Library & Information Science",
  programme: "bss-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/Library_Science_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "213801",
          title: "Introduction to Library and Information Science",
          credits: 4,
          type: "core",
        },
        {
          code: "213803",
          title: "Organization of Knowledge (Classification and Cataloguing theory)",
          credits: 4,
          type: "core",
        },
        {
          code: "213805",
          title: "New Technologies and Current Trends in Information Systems",
          credits: 4,
          type: "core",
        },
        {
          code: "213807",
          title: "Management of Library and Information Centre",
          credits: 4,
          type: "core",
        },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture, Identity",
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
          label: "Introducing Sociology or Introduction to Social Work (choose one)",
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
          ],
        },
      ],
    },
    "2nd Year": {
      publishedAt: "2026-10-18",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Library-and-Information-Science_Session-2024-2025.pdf",
      totalMarks: 850,
      totalCredits: 34,
      courses: [
        {
          code: "8223851",
          title: "Records Management, Archives and Museology",
          credits: 4,
          type: "core",
        },
        {
          code: "8223853",
          title: "Information Sources and Services",
          credits: 4,
          type: "core",
        },
        {
          code: "8223855",
          title: "Information Resources Development",
          credits: 4,
          type: "core",
        },
        {
          code: "8223857",
          title: "Information Networking and Resource Sharing",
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
          code: "8223860",
          title: "Viva-voce (Library and Information Science)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "allied-politics",
          label: "Fundamentals of Political Science or Social Psychology (choose one)",
          choose: 1,
          packages: [
            {
              id: "political-science",
              label: "Fundamentals of Political Science",
              courses: [
                {
                  code: "8221969",
                  title: "Fundamentals of Political Science",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "social-psychology",
              label: "Social Psychology",
              courses: [
                {
                  code: "8223461",
                  title: "Social Psychology",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
          ],
        },
        {
          id: "allied-society",
          label:
            "Sociology of Bangladesh or Bangladesh Society and Culture (choose one)",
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
          ],
        },
      ],
    },
  },
};
