// Psychology — B.Sc. (Honours), syllabus session 2024-2025.
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Psychology_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Psychology_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables: 1st Year 900/36 and 2nd Year 950/38 match the stated
// totals. Both years contain an "Any Three Subjects" allied block (six
// 4-credit options, choose three), modelled as one choose-3 group. No
// 2013-2014 dataset: the official 4th-year ZIP contains no Psychology file
// (its 1st-3rd year files exist, but a partial old session is not published
// here until the official 4th-year file appears).
export default {
  department: "psychology",
  title: "Psychology",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Psychology_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213401",
          title: "Introduction to Psychology",
          credits: 4,
          type: "core",
        },
        {
          code: "213403",
          title: "Experimental Psychology",
          credits: 4,
          type: "core",
        },
        {
          code: "213405",
          title: "Statistics in Psychology I",
          credits: 4,
          type: "core",
        },
        {
          code: "213406",
          title: "Practical: Introduction to Psychology",
          credits: 4,
          type: "practical",
        },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture and Identity",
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
          label: "Any Three Subjects from the following",
          choose: 3,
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
            {
              id: "philosophy",
              label: "Introduction to Philosophy",
              courses: [
                {
                  code: "211709",
                  title: "Introduction to Philosophy",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "geography",
              label: "Introduction to Geography and Environment",
              courses: [
                {
                  code: "213207",
                  title: "Introduction to Geography and Environment",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "zoology",
              label: "Zoology-I",
              courses: [
                {
                  code: "213107",
                  title: "Zoology-I",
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
      publishedAt: "2026-10-13",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Psychology_Session-2024-2025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8223451",
          title: "Child and Adolescent Psychology",
          credits: 4,
          type: "core",
        },
        {
          code: "8223453",
          title: "Psychological Test and Measurement",
          credits: 4,
          type: "core",
        },
        {
          code: "8223455",
          title: "Social Psychology",
          credits: 4,
          type: "core",
        },
        {
          code: "8223456",
          title: "Practical: Experimentation",
          credits: 4,
          type: "practical",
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
          code: "8223460",
          title: "Viva Voce (Psychology)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label: "Any Three Subjects from the following",
          choose: 3,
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
            {
              id: "political-organization",
              label: "Political Organization and Political System of UK and USA",
              courses: [
                {
                  code: "8221959",
                  title: "Political Organization and Political System of UK and USA",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "bangladesh-philosophy",
              label: "Bangladesh Philosophy",
              courses: [
                {
                  code: "8221759",
                  title: "Bangladesh Philosophy",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "geography-of-landforms",
              label: "Geography of Landforms",
              courses: [
                {
                  code: "8223257",
                  title: "Geography of Landforms",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "chordates",
              label: "Chordates, Evolutionary and Applied Zoology",
              courses: [
                {
                  code: "8223157",
                  title: "Chordates, Evolutionary and Applied Zoology",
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
