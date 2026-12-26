// Social Work — B.S.S. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Social_Work_First_Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table and per-course detail headings: 700 marks / 28 credits
// match the stated total, including the either/or interdisciplinary course
// (213407 Basic Psychology / 212009 Introducing Sociology, choose one).
// No 2nd-year PDF is listed on nu.ac.bd at extraction time, so only 1st
// Year is included until NU publishes it.
export default {
  department: "social-work",
  title: "Social Work",
  programme: "bss-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSS_Honours/Social_Work_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "212101",
          title: "Induction of Social Work",
          credits: 4,
          type: "core",
        },
        {
          code: "212103",
          title: "Bangladesh Studies: Society, Governance and Politics",
          credits: 4,
          type: "core",
        },
        {
          code: "212105",
          title: "History and Philosophy of Social Welfare",
          credits: 4,
          type: "core",
        },
        {
          code: "212107",
          title: "Social Problem Analysis and Interventions",
          credits: 4,
          type: "core",
        },
        {
          code: "219901",
          title: "History of Bangladesh: Language, Culture and Identity",
          credits: 4,
          type: "compulsory",
        },
        {
          code: "219903",
          title: "Information and Communication Technology (ICT)",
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
          label: "Basic Psychology or Introducing Sociology (choose one)",
          choose: 1,
          packages: [
            {
              id: "psychology",
              label: "Basic Psychology",
              courses: [
                {
                  code: "213407",
                  title: "Basic Psychology",
                  credits: 4,
                  type: "optional",
                },
              ],
            },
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
          ],
        },
      ],
    },
  },
};
