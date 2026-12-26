// Geography & Environmental Studies — B.Sc. (Honours), session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Geography_and_Environment_First_Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table: 900 marks / 36 credits match the stated total. Allied
// courses follow "Either Group-A or Group-B": Group-A is any two
// theory+practical packages, Group-B is any three single subjects —
// modelled as exclusiveOptionGroups (either path totals 12 credits).
// No 2nd-year PDF is listed on nu.ac.bd at extraction time, so only 1st
// Year is included until NU publishes it.
export default {
  department: "geography-and-environmental-studies",
  title: "Geography & Environmental Studies",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Geography_and_Environment_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "213201",
          title: "Introduction to Geography and Environment",
          credits: 4,
          type: "core",
        },
        {
          code: "213203",
          title: "Introduction to Physical Geography and Environment",
          credits: 4,
          type: "core",
        },
        {
          code: "213205",
          title: "Introduction to Human Geography and Environment",
          credits: 4,
          type: "core",
        },
        {
          code: "213206",
          title: "Practical-I",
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
      optionGroups: [],
      exclusiveOptionGroups: [
        {
          id: "group-a",
          label: "Group-A (Any Two)",
          choose: 2,
          packages: [
            {
              id: "chemistry",
              label: "Chemistry",
              courses: [
                { code: "212807", title: "Chemistry-I", credits: 4, type: "optional" },
                { code: "212808", title: "Chemistry-I Practical", credits: 2, type: "practical" },
              ],
            },
            {
              id: "mathematics",
              label: "Mathematics",
              courses: [
                { code: "213709", title: "Foundations of Mathematics", credits: 4, type: "optional" },
                { code: "213711", title: "Calculus-I", credits: 2, type: "optional" },
              ],
            },
            {
              id: "botany",
              label: "Botany",
              courses: [
                { code: "213007", title: "Botany-I", credits: 4, type: "optional" },
                { code: "213008", title: "Botany Practical-I", credits: 2, type: "practical" },
              ],
            },
            {
              id: "zoology",
              label: "Zoology",
              courses: [
                { code: "213107", title: "Zoology-I", credits: 4, type: "optional" },
                { code: "213108", title: "Zoology Practical-I", credits: 2, type: "practical" },
              ],
            },
            {
              id: "statistics",
              label: "Statistics",
              courses: [
                { code: "213607", title: "Fundamentals of Statistics", credits: 4, type: "optional" },
                { code: "213610", title: "Lab-I: Fundamentals of Statistics", credits: 2, type: "practical" },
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
                { code: "212109", title: "Introduction to Social Work", credits: 4, type: "optional" },
              ],
            },
            {
              id: "political-science",
              label: "Introduction to Political science",
              courses: [
                { code: "211909", title: "Introduction to Political science", credits: 4, type: "optional" },
              ],
            },
            {
              id: "psychology",
              label: "Basic Psychology",
              courses: [
                { code: "213407", title: "Basic Psychology", credits: 4, type: "optional" },
              ],
            },
            {
              id: "economics",
              label: "Principles of Economics",
              courses: [
                { code: "212209", title: "Principles of Economics", credits: 4, type: "optional" },
              ],
            },
          ],
        },
      ],
    },
  },
};
