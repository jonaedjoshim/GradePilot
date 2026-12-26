// Anthropology — B.S.S. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (Anthropology.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals.
export default {
  department: "anthropology",
  title: "Anthropology",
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
          code: "214001",
          title: "Introduction to Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "214003",
          title: "Kinship",
          credits: 4,
          type: "core",
        },
        {
          code: "214005",
          title: "Introduction to Biological Anthropology and Archaeology",
          credits: 4,
          type: "core",
        },
        {
          code: "214007",
          title: "Other Cultures",
          credits: 4,
          type: "core",
        },
        {
          code: "212209",
          title: "Principles of Economics",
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
      optionGroups: [],
    },
    "2nd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/2nd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 600,
      totalCredits: 24,
      courses: [
        {
          code: "224001",
          title: "Early Anthropological Theory",
          credits: 4,
          type: "core",
        },
        {
          code: "224003",
          title: "Research Methodology-I",
          credits: 4,
          type: "core",
        },
        {
          code: "224005",
          title: "Economic Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "224007",
          title: "European Social History and Culture",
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
          code: "234001",
          title: "Anthropological Theory-II",
          credits: 4,
          type: "core",
        },
        {
          code: "234003",
          title: "Political Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "234005",
          title: "Peasant Society",
          credits: 4,
          type: "core",
        },
        {
          code: "234007",
          title: "Religion and Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "234009",
          title: "Environmental Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "234011",
          title: "Gender Issues",
          credits: 4,
          type: "core",
        },
        {
          code: "234013",
          title: "Ethnic Identity and Nationalism",
          credits: 4,
          type: "core",
        },
        {
          code: "234015",
          title: "Reading Ethnographic Texts",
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
          code: "244001",
          title: "Contemporary Anthropological Theory",
          credits: 4,
          type: "core",
        },
        {
          code: "244003",
          title: "Research Methods-II",
          credits: 4,
          type: "core",
        },
        {
          code: "244005",
          title: "Anthropology of Development",
          credits: 4,
          type: "core",
        },
        {
          code: "244007",
          title: "Medical Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "244009",
          title: "Urban Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "244011",
          title: "South Asian Society and Culture",
          credits: 4,
          type: "core",
        },
        {
          code: "244013",
          title: "Language, Society and Culture",
          credits: 4,
          type: "core",
        },
        {
          code: "244015",
          title: "Social Inequality",
          credits: 4,
          type: "core",
        },
        {
          code: "244017",
          title: "Emerging Issues in Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "244018",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
