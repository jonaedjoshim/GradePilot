// Philosophy — B.A. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Philosophy.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. Either/or rows were
// verified against the per-course detail headings.
export default {
  department: "philosophy",
  title: "Philosophy",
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
          code: "211701",
          title: "Problems of Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "211703",
          title: "History of Western Philosophy : Ancient and Medieval",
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
          code: "221701",
          title: "History of Western Philosophy: Modern",
          credits: 4,
          type: "core",
        },
        {
          code: "221703",
          title: "Muslim Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "221705",
          title: "Indian Philosophy: Atheistic School",
          credits: 4,
          type: "core",
        },
        {
          code: "221707",
          title: "General Logic",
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
          code: "231701",
          title: "Ancient Philosophical Classics : Plato and Aristotle",
          credits: 4,
          type: "core",
        },
        {
          code: "231703",
          title: "Modern Philosophical Classics : Hume and Kant",
          credits: 4,
          type: "core",
        },
        {
          code: "231705",
          title: "Symbolic Logic",
          credits: 4,
          type: "core",
        },
        {
          code: "231707",
          title: "Moral Philosophy of Immanuel Kant and J.S. Nill",
          credits: 4,
          type: "core",
        },
        {
          code: "231709",
          title: "Philosophy of the Bangalees : Ancient and Medieval",
          credits: 4,
          type: "core",
        },
        {
          code: "231711",
          title: "Muslim Philosophers",
          credits: 4,
          type: "core",
        },
        {
          code: "231713",
          title: "Indian Philosophy : Theistic School",
          credits: 4,
          type: "core",
        },
        {
          code: "231715",
          title: "Philosophy of Education",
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
          code: "241701",
          title: "Contemporary Western Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "241703",
          title: "Marxist Philosophy",
          credits: 4,
          type: "core",
        },
        {
          code: "241705",
          title: "Aesthetics",
          credits: 4,
          type: "core",
        },
        {
          code: "241707",
          title: "Political Philosophy: Ancient and Medieval",
          credits: 4,
          type: "core",
        },
        {
          code: "241709",
          title: "Philosophy of the Bangalees: Modern and Contemporary",
          credits: 4,
          type: "core",
        },
        {
          code: "241711",
          title: "Philosophy of Mind",
          credits: 4,
          type: "core",
        },
        {
          code: "241713",
          title: "Social Philosophers",
          credits: 4,
          type: "core",
        },
        {
          code: "241715",
          title: "Meta Ethics",
          credits: 4,
          type: "core",
        },
        {
          code: "241717",
          title: "Philosophy of Religion",
          credits: 4,
          type: "core",
        },
        {
          code: "241718",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
