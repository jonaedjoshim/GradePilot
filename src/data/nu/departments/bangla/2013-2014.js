// Bangla — B.A. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd
// (Word table structure inspected via COM). Notes on the allied blocks:
// - 1st Year: a vertically merged title cell joins three titles with "or"
//   across codes 212009/212111/211909 -> choose one (positional mapping;
//   212009 "Introducing Sociology" is confirmed by its detailed section).
// - 2nd Year: the marks table is inconsistent (it lists code 222109 with no
//   title/detail, while the detailed sections give exactly three allied
//   papers: 222009 Sociology of Bangladesh, 222115 Bangladesh Society and
//   Culture, 221909 Political Organisation...). Credit/marks totals (600/24)
//   require core 4 + allied 2, so the group below is choose-2-of-3 using the
//   detailed-section titles. Flagged for owner review.
export default {
  department: "bangla",
  title: "Bangla",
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
          code: "211001",
          title: "History and Culture of Bangladesh and Bengalees (From Ancients to 2000 AD)",
          credits: 4,
          type: "core",
        },
        {
          code: "211003",
          title: "History of Bangla Language and Functional Bangla",
          credits: 4,
          type: "core",
        },
        { code: "211005", title: "Bangla Poetry-1", credits: 4, type: "core" },
        { code: "211007", title: "Bangla Novel-1", credits: 4, type: "core" },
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
          label: "Introducing Sociology or Introduction to Social Work or Introduction to Political Theory (choose one)",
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
        {
          code: "221001",
          title: "History of Bengali Literature-1 (Ancients and Medieval)",
          credits: 4,
          type: "core",
        },
        { code: "221003", title: "Poetry of Medieval Age", credits: 4, type: "core" },
        { code: "221005", title: "Bengali Poetry-2", credits: 4, type: "core" },
        { code: "221007", title: "Bengali Drama-1", credits: 4, type: "core" },
        {
          code: "221109",
          title: "English (Compulsory)",
          credits: 0,
          type: "compulsory",
          nonCredit: true,
        },
      ],
      optionGroups: [
        {
          id: "allied",
          label: "Allied papers (choose any two)",
          choose: 2,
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
            {
              id: "political-organisation",
              label: "Political Organization and the Political System of UK and USA",
              courses: [
                {
                  code: "221909",
                  title: "Political Organization and the Political System of UK and USA",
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
          code: "231001",
          title: "History of Bangla Literature-II, First part of Modern Age (1801-1947)",
          credits: 4,
          type: "core",
        },
        {
          code: "231003",
          title: "Poetry of Ancient and Medieval Age",
          credits: 4,
          type: "core",
        },
        { code: "231005", title: "Bangla Short Story-I", credits: 4, type: "core" },
        {
          code: "231007",
          title: "Theory of Folklor and Bangla Folk Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "231009",
          title: "Literary forms, Literary principles (Theory Rasa), Ornamentation, Rhythm",
          credits: 4,
          type: "core",
        },
        { code: "231011", title: "Bangla Prose-I", credits: 4, type: "core" },
        {
          code: "231013",
          title: "Bangla Comedy and Literature of Traveling",
          credits: 4,
          type: "core",
        },
        { code: "231015", title: "Bangla Novel-2", credits: 4, type: "core" },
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
          code: "241001",
          title:
            "History of Bangla Literature-3 (Development of Bangladeshi Literature Since 1947 to 2000)",
          credits: 4,
          type: "core",
        },
        { code: "241003", title: "Bangla Novel-3", credits: 4, type: "core" },
        {
          code: "241005",
          title: "Western Literary Theores and Methods of Literary Criticism",
          credits: 4,
          type: "core",
        },
        { code: "241007", title: "Bangla Drama-2", credits: 4, type: "core" },
        {
          code: "241009",
          title: "Classical Literature (Translated)",
          credits: 4,
          type: "core",
        },
        { code: "241011", title: "Bangla Short-Stories-2", credits: 4, type: "core" },
        { code: "241013", title: "Bangla Poetry-3", credits: 4, type: "core" },
        { code: "241015", title: "Phonetics and Linguistics", credits: 4, type: "core" },
        {
          code: "241017",
          title: "Literature on Bangladesh Liberation War",
          credits: 4,
          type: "core",
        },
        { code: "241018", title: "Viva-voce", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
