// Arabic — B.A. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/ (Arabic.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1), then manually QA'd against the Word tables:
// 1st Year 600/24, 2nd Year 600/24 (incl. non-credit English), 3rd Year
// 800/32 and 4th Year 1000/40 match the stated totals.
export default {
  department: "arabic",
  title: "Arabic",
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
          code: "211201",
          title: "Al-Qur'an & Al-Hadith",
          credits: 4,
          type: "core",
        },
        {
          code: "211203",
          title: "History of Arabic Literature (500-750 AD)",
          credits: 4,
          type: "core",
        },
        {
          code: "211205",
          title: "Communicative Arabic-I",
          credits: 4,
          type: "core",
        },
        {
          code: "211207",
          title: "Arabic Grammar (Sarf)",
          credits: 4,
          type: "core",
        },
        {
          code: "211209",
          title: "Islamic Ideology-I",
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
          code: "221201",
          title: "Classical Poetry",
          credits: 4,
          type: "core",
        },
        {
          code: "221203",
          title: "Communicative Arabic-2",
          credits: 4,
          type: "core",
        },
        {
          code: "221205",
          title: "Arabic Grammar (Nahu)",
          credits: 4,
          type: "core",
        },
        {
          code: "221207",
          title: "History of Arabic Literature(750-1258 A.D)",
          credits: 4,
          type: "core",
        },
        {
          code: "221209",
          title: "Islamic Ideology-2",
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
      optionGroups: [],
    },
    "3rd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/3rd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 800,
      totalCredits: 32,
      courses: [
        {
          code: "231201",
          title: "Classical Prose",
          credits: 4,
          type: "core",
        },
        {
          code: "231203",
          title: "Modern Prose",
          credits: 4,
          type: "core",
        },
        {
          code: "231205",
          title: "Communicative Arabic-III",
          credits: 4,
          type: "core",
        },
        {
          code: "231207",
          title: "History of Arabic Literature (1258-1798 AD.)",
          credits: 4,
          type: "core",
        },
        {
          code: "231209",
          title: "'Ilmul Balagah and 'Ilmul 'Arud",
          credits: 4,
          type: "core",
        },
        {
          code: "231211",
          title: "History of Islam (570-750 AD.)",
          credits: 4,
          type: "core",
        },
        {
          code: "231213",
          title: "Arabic Philology and Arabic Literary Criticism (Theoretical)",
          credits: 4,
          type: "core",
        },
        {
          code: "231215",
          title: "Muslim philosophy-I",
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
          code: "241201",
          title: "Modern poetry",
          credits: 4,
          type: "core",
        },
        {
          code: "241203",
          title: "History of Arabic Literature (1789-Till now)",
          credits: 4,
          type: "core",
        },
        {
          code: "241205",
          title: "Arabic Literary Criticism",
          credits: 4,
          type: "core",
        },
        {
          code: "241207",
          title: "Modern prose (Novel and Drama)",
          credits: 4,
          type: "core",
        },
        {
          code: "241209",
          title: "'Ilmul Kalam",
          credits: 4,
          type: "core",
        },
        {
          code: "241211",
          title: "Communicative Arabic-IV",
          credits: 4,
          type: "core",
        },
        {
          code: "241213",
          title: "History of Islam (750-1258AD)",
          credits: 4,
          type: "core",
        },
        {
          code: "241215",
          title: "Studies of Arabic in Bengal",
          credits: 4,
          type: "core",
        },
        {
          code: "241217",
          title: "Muslim Philosophy-2",
          credits: 4,
          type: "core",
        },
        {
          code: "241218",
          title: "Viva-voce",
          credits: 4,
          type: "core",
        },
      ],
      optionGroups: [],
    },
  },
};
