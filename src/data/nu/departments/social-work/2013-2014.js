// Social Work — B.S.S. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (Social Work.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals. The 2nd-year
// either/or allied row (222111 Introduction to Sociology / 222113
// Bangladesh Economy) was verified against the detail headings.
export default {
  department: "social-work",
  title: "Social Work",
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
          code: "212101",
          title: "Introduction to Social Work",
          credits: 4,
          type: "core",
        },
        {
          code: "212103",
          title: "Bangladesh Studies: History, Culture And Heritage",
          credits: 4,
          type: "core",
        },
        {
          code: "212105",
          title: "History and Philosophy of Social Work",
          credits: 4,
          type: "core",
        },
        {
          code: "212107",
          title: "Human Psychology and Social Work",
          credits: 4,
          type: "core",
        },
        {
          code: "212109",
          title: "Economics and Development",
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
          code: "222101",
          title: "Human Biology: Growth and Development",
          credits: 4,
          type: "core",
        },
        {
          code: "222103",
          title: "Social Policy and Planning",
          credits: 4,
          type: "core",
        },
        {
          code: "222105",
          title: "Social Problems Analysis",
          credits: 4,
          type: "core",
        },
        {
          code: "222107",
          title: "Introduction to Anthropology",
          credits: 4,
          type: "core",
        },
        {
          code: "222109",
          title: "Computer and Information Technology",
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
          label: "Introduction to Sociology or Bangladesh Economy (choose one)",
          choose: 1,
          packages: [
            {
              id: "sociology",
              label: "Introduction to Sociology",
              courses: [
                {
                  code: "222111",
                  title: "Introduction to Sociology",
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
                  code: "222113",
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
    "3rd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/3rd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        {
          code: "232101",
          title: "Social Work Methods: Case work and Group work",
          credits: 4,
          type: "core",
        },
        {
          code: "232103",
          title: "Theories in Social Work Practice",
          credits: 4,
          type: "core",
        },
        {
          code: "232105",
          title: "Voluntarism and NGOs in Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "232107",
          title: "Working with the Poor: Policy and Practice",
          credits: 4,
          type: "core",
        },
        {
          code: "232109",
          title: "Project Planning and Management",
          credits: 4,
          type: "core",
        },
        {
          code: "232111",
          title: "Population Issues, Policy Planning and Services",
          credits: 4,
          type: "core",
        },
        {
          code: "232113",
          title: "Human Rights, Social Justice and Social Work",
          credits: 4,
          type: "core",
        },
        {
          code: "232115",
          title: "Crime and Society",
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
          code: "242101",
          title: "Rural and Urban Community Development",
          credits: 4,
          type: "core",
        },
        {
          code: "242103",
          title: "Climate Change: Issues and Disaster Management",
          credits: 4,
          type: "core",
        },
        {
          code: "242105",
          title: "Human Resource Management",
          credits: 4,
          type: "core",
        },
        {
          code: "242107",
          title: "Social Research and Statistics",
          credits: 4,
          type: "core",
        },
        {
          code: "242109",
          title: "Social Services in Bangladesh",
          credits: 4,
          type: "core",
        },
        {
          code: "242111",
          title: "Social Work and Globalization",
          credits: 4,
          type: "core",
        },
        {
          code: "242113",
          title: "Public Health and Social Work",
          credits: 4,
          type: "core",
        },
        {
          code: "242115",
          title: "Social Action, Social Legislation and Social Work",
          credits: 4,
          type: "core",
        },
        {
          code: "242117",
          title: "Field Work Education",
          credits: 4,
          type: "core",
        },
        {
          code: "242118",
          title: "Field Practicum and Viva-voce (60+40)",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
