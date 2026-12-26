// Library & Information Science — B.S.S. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Library and Information Science.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals.
export default {
  department: "library-and-information-science",
  title: "Library & Information Science",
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
          code: "213801",
          title: "Foundations of Library and Information Science",
          credits: 4,
          type: "core",
        },
        {
          code: "213803",
          title: "Basics of Classification and Cataloguing",
          credits: 4,
          type: "core",
        },
        {
          code: "213805",
          title: "Introduction to Computer and Communication Technologies",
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
          code: "223801",
          title: "Records and Archives Management",
          credits: 4,
          type: "core",
        },
        {
          code: "223803",
          title: "Information Sources and Services",
          credits: 4,
          type: "core",
        },
        {
          code: "223805",
          title: "Information Resources Development",
          credits: 4,
          type: "core",
        },
        {
          code: "223807",
          title: "Information Resource Sharing",
          credits: 4,
          type: "core",
        },
        {
          code: "221909",
          title: "Political Organization and The Political System of UK and USA",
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
          code: "233801",
          title: "Information Networking and Resource Sharing",
          credits: 4,
          type: "core",
        },
        {
          code: "233803",
          title: "Database Design and Application",
          credits: 4,
          type: "core",
        },
        {
          code: "233805",
          title: "Documentation",
          credits: 4,
          type: "core",
        },
        {
          code: "233807",
          title: "International and Comparative Librarianship",
          credits: 4,
          type: "core",
        },
        {
          code: "233809",
          title: "Research Methodology and User Studies",
          credits: 4,
          type: "core",
        },
        {
          code: "233811",
          title: "Automation of Library and Information Centres",
          credits: 4,
          type: "core",
        },
        {
          code: "233813",
          title: "Indexing and Abstracting",
          credits: 4,
          type: "core",
        },
        {
          code: "233815",
          title: "Information and Communication",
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
          code: "243801",
          title: "Organization of Knowledge (Classification Theory)",
          credits: 4,
          type: "core",
        },
        {
          code: "243803",
          title: "Organization of Knowledge (Cataloguing Theory)",
          credits: 4,
          type: "core",
        },
        {
          code: "243805",
          title: "Systems Analysis and Design",
          credits: 4,
          type: "core",
        },
        {
          code: "243807",
          title: "New Technologies Current Trends in Information Systems",
          credits: 4,
          type: "core",
        },
        {
          code: "243809",
          title: "Information Production Marketing and Public Relation",
          credits: 4,
          type: "core",
        },
        {
          code: "243811",
          title: "Information Retrieval Techniques",
          credits: 4,
          type: "core",
        },
        {
          code: "243813",
          title: "Advanced Bibliography",
          credits: 4,
          type: "core",
        },
        {
          code: "243814",
          title: "Organization of Knowledge ( Classification Practical)",
          credits: 3,
          type: "practical",
        },
        {
          code: "243816",
          title: "Organization of Knowledge (Cataloguing Practical)",
          credits: 3,
          type: "practical",
        },
        {
          code: "243820",
          title: "Computer Applications in Libraries (Practical)",
          credits: 2,
          type: "practical",
        },
        {
          code: "243822",
          title: "Viva Voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
