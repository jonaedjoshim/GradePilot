// English — B.A. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd
// (Word table structure inspected via COM). Allied/either-or blocks are
// vertically merged title cells joining titles with "or" across code rows;
// mapping below is positional and confirmed against detailed sections.
// 4th-year 241111 title uses the clean detailed-section wording (the marks
// table cell duplicates the phrase).
export default {
  department: "english",
  title: "English",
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
        { code: "211101", title: "English Reading Skills", credits: 4, type: "core" },
        { code: "211103", title: "English Writing Skills", credits: 4, type: "core" },
        { code: "211105", title: "Introduction to Poetry", credits: 4, type: "core" },
        {
          code: "211107",
          title: "Introduction to Prose: Fiction and Non-Fiction",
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
                { code: "212009", title: "Introducing Sociology", credits: 4, type: "optional" },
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
              id: "political-science",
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
        { code: "221101", title: "Introduction to Drama", credits: 4, type: "core" },
        { code: "221103", title: "Romantic Poetry", credits: 4, type: "core" },
        { code: "221105", title: "Advanced Reading and Writing", credits: 4, type: "core" },
        { code: "221107", title: "History of English Literature", credits: 4, type: "core" },
        {
          code: "221909",
          title: "Political Organization and the Political System of UK and USA",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label: "Sociology of Bangladesh or Bangladesh Society and Culture (choose one)",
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
        { code: "231101", title: "Elizabethan and Jacobean Drama", credits: 4, type: "core" },
        { code: "231103", title: "16th and 17th Century Poetry", credits: 4, type: "core" },
        {
          code: "231105",
          title: "17th and 18th Century Non-Fictional Prose",
          credits: 4,
          type: "core",
        },
        {
          code: "231107",
          title: "Restoration and Eighteenth Century Fiction",
          credits: 4,
          type: "core",
        },
        {
          code: "231109",
          title: "Restoration and Eighteenth Century Poetry and Drama",
          credits: 4,
          type: "core",
        },
        { code: "231111", title: "Victorian Poetry", credits: 4, type: "core" },
        {
          code: "231113",
          title: "Introduction to Literary Criticism (Up to Romantic Period)",
          credits: 4,
          type: "core",
        },
        { code: "231115", title: "Introduction to Linguistics", credits: 4, type: "core" },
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
        { code: "241101", title: "Nineteenth Century Novel", credits: 4, type: "core" },
        { code: "241103", title: "Twentieth Century Poetry", credits: 4, type: "core" },
        { code: "241105", title: "Modern Drama", credits: 4, type: "core" },
        { code: "241107", title: "Twentieth Century Novel", credits: 4, type: "core" },
        { code: "241109", title: "American Poetry", credits: 4, type: "core" },
        {
          code: "241111",
          title: "American Literature: Fiction and Drama",
          credits: 4,
          type: "core",
        },
        { code: "241113", title: "Classics in Translation", credits: 4, type: "core" },
        {
          code: "241115",
          title: "Literary Criticism (From Victorian to Modern Age)",
          credits: 4,
          type: "core",
        },
        { code: "241120", title: "Viva-voce", credits: 4, type: "core" },
      ],
      optionGroups: [
        {
          id: "elective",
          label: "Continental Literature or Approaches and Methods of Language Teaching (choose one)",
          choose: 1,
          packages: [
            {
              id: "continental-literature",
              label: "Continental Literature",
              courses: [
                {
                  code: "241117",
                  title: "Continental Literature",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
            {
              id: "language-teaching",
              label: "Approaches and Methods of Language Teaching",
              courses: [
                {
                  code: "241119",
                  title: "Approaches and Methods of Language Teaching",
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
