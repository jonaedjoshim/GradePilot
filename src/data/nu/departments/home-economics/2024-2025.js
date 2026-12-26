// Home Economics — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Home_Economics_First_Year_Pub_Date_12112025.pdf
// Sources (official):
// - 1st Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Home_Economics_First_Year_Pub_Date_12112025.pdf
// - 2nd Year: https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Home-Economics_Session-2024-2025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF tables (theory/practical code pairs read from merged title
// cells): 1st Year 900/36 and 2nd Year 950/38 match the stated totals.
// 2nd Year allied courses follow "Either Group-A or Group-B" (Group-A any
// two theory+practical packages, Group-B any three single subjects),
// modelled as exclusiveOptionGroups — either path totals 12 credits.
// NU has not published 3rd/4th-year files for this session yet.
export default {
  department: "home-economics",
  title: "Home Economics",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Home_Economics_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213501",
          title: "Basic Nutrition and Nutrition in the Life Cycle",
          credits: 4,
          type: "core",
        },
        {
          code: "213503",
          title: "Philosophy of Management and Entrepreneurship",
          credits: 4,
          type: "core",
        },
        {
          code: "213505",
          title: "Maternal and Child Health",
          credits: 4,
          type: "core",
        },
        {
          code: "213506",
          title: "Practical",
          credits: 4,
          type: "practical",
        },
        {
          code: "212807",
          title: "Chemistry-I",
          credits: 4,
          type: "core",
        },
        {
          code: "212808",
          title: "Chemistry-I Practical",
          credits: 2,
          type: "practical",
        },
        {
          code: "213407",
          title: "Basic Psychology",
          credits: 4,
          type: "core",
        },
        {
          code: "213408",
          title: "Basic Psychology Practical",
          credits: 2,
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
      optionGroups: [],
    },
    "2nd Year": {
      publishedAt: "2026-10-25",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/honours-second-year-2024-2025/Second-Year-Syllabus_Home-Economics_Session-2024-2025.pdf",
      totalMarks: 950,
      totalCredits: 38,
      courses: [
        {
          code: "8223551",
          title: "Food Science and Technology",
          credits: 4,
          type: "core",
        },
        {
          code: "8223553",
          title: "Family Resource Management",
          credits: 4,
          type: "core",
        },
        {
          code: "8223555",
          title: "Principles of Family Clothing",
          credits: 4,
          type: "core",
        },
        {
          code: "8223556",
          title: "Practical: Food Science and Technology, Family Resource Management, Principles of Family Clothing",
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
          code: "8223558",
          title: "Viva-voce (Home Economics)",
          credits: 2,
          type: "core",
        },
      ],
      optionGroups: [],
      exclusiveOptionGroups: [
        {
          id: "group-a",
          label: "Group-A (Any Two)",
          choose: 2,
          packages: [
            {
              id: "developmental-psychology",
              label: "Developmental Psychology",
              courses: [
                { code: "8223457", title: "Developmental Psychology", credits: 4, type: "optional" },
                { code: "8223458", title: "Practical: Developmental Psychology", credits: 2, type: "practical" },
              ],
            },
            {
              id: "biochemistry",
              label: "Biochemistry",
              courses: [
                { code: "8222959", title: "Biochemistry and Metabolism", credits: 4, type: "optional" },
                { code: "8222960", title: "Practical: Biochemistry", credits: 2, type: "practical" },
              ],
            },
            {
              id: "social-work",
              label: "Social Work Practice",
              courses: [
                { code: "8222159", title: "Social Work Practice", credits: 4, type: "optional" },
                { code: "8222160", title: "Field Work", credits: 2, type: "practical" },
              ],
            },
          ],
        },
        {
          id: "group-b",
          label: "Group-B (Any Three)",
          choose: 3,
          packages: [
            {
              id: "sociology-of-bangladesh",
              label: "Sociology of Bangladesh",
              courses: [
                { code: "8222059", title: "Sociology of Bangladesh", credits: 4, type: "optional" },
              ],
            },
            {
              id: "bangladesh-society-and-culture",
              label: "Bangladesh Society and Culture",
              courses: [
                { code: "8222165", title: "Bangladesh Society and Culture", credits: 4, type: "optional" },
              ],
            },
            {
              id: "tourism-geography",
              label: "Tourism Geography and Bangladesh Tourism Resources",
              courses: [
                { code: "8223261", title: "Tourism Geography and Bangladesh Tourism Resources", credits: 4, type: "optional" },
              ],
            },
            {
              id: "bangladesh-economy",
              label: "Bangladesh Economy",
              courses: [
                { code: "8222259", title: "Bangladesh Economy", credits: 4, type: "optional" },
              ],
            },
          ],
        },
      ],
    },
  },
};
