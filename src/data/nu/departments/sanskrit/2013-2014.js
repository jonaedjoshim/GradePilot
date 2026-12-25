// Sanskrit — B.A. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (Sanskrit.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. Either/or rows were
// verified against the per-course detail headings.
export default {
  department: "sanskrit",
  title: "Sanskrit",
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
          code: "211301",
          title: "Sanskrit Language -I",
          credits: 4,
          type: "core",
        },
        {
          code: "211303",
          title: "History of Vedic Literature",
          credits: 4,
          type: "core",
        },
        {
          code: "211305",
          title: "History of Sanskrit Literature",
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
          code: "221301",
          title: "Sanskrit Language-2",
          credits: 4,
          type: "core",
        },
        {
          code: "221303",
          title: "Sanskrit Poetry",
          credits: 4,
          type: "core",
        },
        {
          code: "221305",
          title: "Sanskrit Prose",
          credits: 4,
          type: "core",
        },
        {
          code: "221307",
          title: "Sanskrit Poetics",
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
          code: "231301",
          title: "Sanskrit Grammar- I",
          credits: 4,
          type: "core",
        },
        {
          code: "231303",
          title: "Vedic Literature and Grammar",
          credits: 4,
          type: "core",
        },
        {
          code: "231305",
          title: "Sanskrit Drama (Kalidasa and Pre-Kalidasa)",
          credits: 4,
          type: "core",
        },
        {
          code: "231307",
          title: "Vedic and Sanskrit Prosody",
          credits: 4,
          type: "core",
        },
        {
          code: "231309",
          title: "Linguistics and Sanskrit Philology",
          credits: 4,
          type: "core",
        },
        {
          code: "231311",
          title: "Indian Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "231313",
          title: "Ancient Indian History and Culture",
          credits: 4,
          type: "core",
        },
        {
          code: "231315",
          title: "Manuscript Studies",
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
          code: "241301",
          title: "Sanskrit Grammar-2",
          credits: 4,
          type: "core",
        },
        {
          code: "241303",
          title: "Sanskrit Epic",
          credits: 4,
          type: "core",
        },
        {
          code: "241305",
          title: "Purana and Philosophical Poem",
          credits: 4,
          type: "core",
        },
        {
          code: "241307",
          title: "Post-Kalidasa Sanskrit Drama",
          credits: 4,
          type: "core",
        },
        {
          code: "241309",
          title: "Sanskrit Ethical Poem",
          credits: 4,
          type: "core",
        },
        {
          code: "241311",
          title: "Sanskrit Historical Poem",
          credits: 4,
          type: "core",
        },
        {
          code: "241313",
          title: "Ancient Indian Politics",
          credits: 4,
          type: "core",
        },
        {
          code: "241315",
          title: "Archaeology of Bengal",
          credits: 4,
          type: "core",
        },
        {
          code: "241317",
          title: "Essay, Composition and Translation",
          credits: 4,
          type: "core",
        },
        {
          code: "241318",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
