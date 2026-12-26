// Environmental Science — B.Sc. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Environment_Science_First_Year_Pub_Date_12112025.pdf
// Extracted with scripts/extract-nu-syllabus.py, then manually QA'd against
// the PDF table (allied theory+practical pairs read from merged title
// cells): 900 marks / 36 credits match the stated total, with an
// "Any (Two)" allied block (Chemistry / Geography / Statistics packages).
// The 2nd-year PDF is intentionally omitted: it prints code 8224457 for
// BOTH the core course Atmospheric Science and the allied course
// Environmental Biochemistry (summary table and detail headings alike),
// so the year cannot be represented without duplicate course codes until
// NU clarifies the allied code.
export default {
  department: "environmental-science",
  title: "Environmental Science",
  programme: "bsc-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Environment_Science_First_Year_Pub_Date_12112025.pdf",
      totalMarks: 900,
      totalCredits: 36,
      courses: [
        {
          code: "214401",
          title: "Introduction to Environmental science",
          credits: 4,
          type: "core",
        },
        {
          code: "214403",
          title: "Fundamental of Earth Sciences",
          credits: 4,
          type: "core",
        },
        {
          code: "214405",
          title: "Fundamental of Biotic Environment",
          credits: 4,
          type: "core",
        },
        {
          code: "214406",
          title: "Laboratory and Field Work on Environmental Sciences-I",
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
      optionGroups: [
        {
          id: "allied",
          label: "Any (Two)",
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
              id: "geography",
              label: "Geography",
              courses: [
                { code: "213207", title: "Introduction to Geography and Environment", credits: 4, type: "optional" },
                { code: "213208", title: "Geography and Environment Practical-I", credits: 2, type: "practical" },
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
      ],
    },
  },
};
