// Music — B.A. (Honours), syllabus session 2024-2025.
// Source (official): https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/B.A._Honours_in_Music_%20First_Year_2024_2025.pdf
// The five published specialisation files (Classical Song, Folk Song,
// Nazrul Song, Tagore Song, Tabla Song) share an identical first-year
// course table (same codes, titles and 28-credit total), so one dataset
// serves every specialisation for 1st Year. Extracted with
// scripts/extract-nu-syllabus.py, then manually QA'd against the PDF
// table: 28 credits including the either/or interdisciplinary course
// (212009/212111/211909, choose one). The summary table lists credits
// only; totalMarks follows the compulsory-course headings in the same
// PDF (100 marks per 4-credit course, ICT 75+25). No 2013-2014 dataset:
// the official year-wise ZIP archives contain no Music file.
export default {
  department: "music",
  title: "Music",
  programme: "ba-honours",
  session: "2024-2025",
  years: {
    "1st Year": {
      publishedAt: "2025-11-12",
      sourceUrl:
        "https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BA_Honours/B.A._Honours_in_Music_%20First_Year_2024_2025.pdf",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "214501",
          title:
            "History of Bengali Music and Its Evolution (Thousand Years of Bengali Music 8th-19th century)",
          credits: 4,
          type: "core",
        },
        {
          code: "214503",
          title:
            "The Influence and Environment of Music in the Childhood of Rabindranath Tagore and Kazi Nazrul Islam, the Characteristics and Subject Diversity of Folk Music, Origin and Development of Indian Music and the Origin of Tala and Its Gradual Development",
          credits: 4,
          type: "core",
        },
        {
          code: "214504",
          title:
            "Different forms of Rabindranath, Nazrul and Folk Songs composed in easy Tune and Tala, Preliminary Study of Tala",
          credits: 4,
          type: "practical",
        },
        {
          code: "214506",
          title:
            "Sargamgeet, Tala and Rhythm, The System of Voice Training, Lakshmangeet and Thata",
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
          label:
            "Introducing Sociology or Introduction to Social Work or Introduction to Political Science (choose one)",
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
              id: "political-science",
              label: "Introduction to Political Science",
              courses: [
                {
                  code: "211909",
                  title: "Introduction to Political Science",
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
