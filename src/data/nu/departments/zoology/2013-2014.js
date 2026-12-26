// Zoology — B.Sc. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Zoology-1H.doc / Zoology.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables and
// per-course detail headings (allied theory+practical pairs share merged
// title cells; the 1st/2nd-year allied either/or packages were verified
// against detail headings): 1st Year 700/28, 2nd Year 700/28 (incl.
// non-credit English), 3rd Year 800/32 and 4th Year 1000/40 match the
// stated totals.
export default {
  department: "zoology",
  title: "Zoology",
  programme: "bsc-honours",
  session: "2013-2014",
  years: {
    "1st Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/1st%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "213101",
          title: "Introduction to Zoology",
          credits: 4,
          type: "core",
        },
        {
          code: "213103",
          title: "Animal diversity-1: Protozoa and Non-chordates",
          credits: 4,
          type: "core",
        },
        {
          code: "213104",
          title: "Zoology Practical-I",
          credits: 4,
          type: "practical",
        },
        {
          code: "213007",
          title: "Botany-I",
          credits: 4,
          type: "core",
        },
        {
          code: "213008",
          title: "Botany-I Practical",
          credits: 2,
          type: "practical",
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
          label: "Chemistry-I or Biochemistry-I (choose one)",
          choose: 1,
          packages: [
            {
              id: "chemistry",
              label: "Chemistry-I",
              courses: [
                {
                  code: "212807",
                  title: "Chemistry-I",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "212808",
                  title: "Chemistry Practical-I",
                  credits: 2,
                  type: "practical",
                },
              ],
            },
            {
              id: "biochemistry",
              label: "Biochemistry-I",
              courses: [
                {
                  code: "212905",
                  title: "Biochemistry-I",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "212906",
                  title: "Biochemistry-I Practical",
                  credits: 2,
                  type: "practical",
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
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        {
          code: "223101",
          title: "Animal Diversity -II: Lower chordates and Chordates",
          credits: 4,
          type: "core",
        },
        {
          code: "223103",
          title: "Comparative Anatomy: Protozoa, Non-chordates and Chordates",
          credits: 4,
          type: "core",
        },
        {
          code: "223105",
          title: "Environmental Biology",
          credits: 4,
          type: "core",
        },
        {
          code: "223106",
          title: "Zoology Practical -II",
          credits: 4,
          type: "practical",
        },
        {
          code: "223007",
          title: "Botany-II",
          credits: 4,
          type: "core",
        },
        {
          code: "223008",
          title: "Botany Practical-II",
          credits: 2,
          type: "practical",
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
          label: "General Chemistry-II or Biochemistry- II (choose one)",
          choose: 1,
          packages: [
            {
              id: "chemistry",
              label: "General Chemistry-II",
              courses: [
                {
                  code: "222807",
                  title: "General Chemistry-II",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "222809",
                  title: "Environmental Chemistry",
                  credits: 2,
                  type: "optional",
                },
              ],
            },
            {
              id: "biochemistry",
              label: "Biochemistry- II",
              courses: [
                {
                  code: "222909",
                  title: "Biochemistry- II",
                  credits: 4,
                  type: "optional",
                },
                {
                  code: "222910",
                  title: "Biochemistry Practical-II",
                  credits: 2,
                  type: "practical",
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
          code: "233101",
          title: "Evolution, Palaeontology and Zoogeography",
          credits: 4,
          type: "core",
        },
        {
          code: "233103",
          title: "Ecology",
          credits: 4,
          type: "core",
        },
        {
          code: "233105",
          title: "Genetics and Animal Breeding",
          credits: 4,
          type: "core",
        },
        {
          code: "233107",
          title: "Developmental Biology and Ethology",
          credits: 4,
          type: "core",
        },
        {
          code: "233109",
          title: "Human Physiology",
          credits: 4,
          type: "core",
        },
        {
          code: "233111",
          title: "Systematics, Demography and Family Planning",
          credits: 4,
          type: "core",
        },
        {
          code: "233113",
          title: "Cell and Molecular Biology",
          credits: 4,
          type: "core",
        },
        {
          code: "233114",
          title: "Zoology Practical-III",
          credits: 4,
          type: "practical",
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
          code: "243101",
          title: "Applied and Economic Zoology",
          credits: 4,
          type: "core",
        },
        {
          code: "243103",
          title: "Genetic Engineering and Biotechnology",
          credits: 4,
          type: "core",
        },
        {
          code: "243105",
          title: "Biostatistics and Research Methodology",
          credits: 4,
          type: "core",
        },
        {
          code: "243107",
          title: "Microbiology and Radiation Biology",
          credits: 4,
          type: "core",
        },
        {
          code: "243109",
          title: "Parasitology",
          credits: 4,
          type: "core",
        },
        {
          code: "243111",
          title: "Entomology",
          credits: 4,
          type: "core",
        },
        {
          code: "243113",
          title: "Fisheries Biology",
          credits: 4,
          type: "core",
        },
        {
          code: "243115",
          title: "Wildlife Biology",
          credits: 4,
          type: "core",
        },
        {
          code: "243116",
          title: "Zoology Practical-IV",
          credits: 4,
          type: "practical",
        },
        {
          code: "243118",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
