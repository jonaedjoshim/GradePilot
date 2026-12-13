// Chemistry — B.Sc. (Honours), syllabus session 2013-2014.
// Sources (official, one Word .doc per year inside year-wise ZIP archives):
//   https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/<Year>%20Year%20Honours%20Syllabus%202013-2014.zip
//   member files: Chemistry-1H.doc, Chemistry-2H.doc, Chemistry-3H.doc, Chemistry-4H.doc
// Extracted 2026-12-14 with scripts/extract-nu-syllabus.py, then manually QA'd.
// 2nd year pairs two paper titles per code row (Physics-III/IV, Calculus-II +
// Math Lab); the split below follows the codes/marks order and reproduces the
// stated totals (28 credits, English excluded as non-credit).
export default {
  department: "chemistry",
  title: "Chemistry",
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
        { code: "212801", title: "Physical Chemistry-I", credits: 3, type: "core" },
        {
          code: "212803",
          title: "Fundamentals of Organic Chemistry",
          credits: 3,
          type: "core",
        },
        {
          code: "212805",
          title: "Fundamentals of Inorganic Chemistry",
          credits: 3,
          type: "core",
        },
        {
          code: "212806",
          title:
            "Chemistry Practical: Qualitative inorganic analysis, inorganic preparations and elementary crystal chemistry",
          credits: 3,
          type: "practical",
        },
        {
          code: "213709",
          title: "Fundamentals of Mathematics",
          credits: 4,
          type: "core",
        },
        { code: "213711", title: "Calculus-I", credits: 2, type: "core" },
        {
          code: "212707",
          title: "Physics-I (Mechanics, Properties of Matter, Waves & Optics)",
          credits: 4,
          type: "core",
        },
        {
          code: "212709",
          title: "Physics-II (Heat, Thermodynamics and Radiation)",
          credits: 2,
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
      totalMarks: 700,
      totalCredits: 28,
      courses: [
        { code: "222801", title: "Physical Chemistry-II", credits: 4, type: "core" },
        { code: "222803", title: "Organic Chemistry", credits: 4, type: "core" },
        {
          code: "222805",
          title: "Chemistry of the Representative Elements",
          credits: 4,
          type: "core",
        },
        {
          code: "222806",
          title: "Quantitative Inorganic Analysis (Practical)",
          credits: 4,
          type: "practical",
        },
        {
          code: "222707",
          title: "Physics-III (Electricity and Modern Physics)",
          credits: 4,
          type: "core",
        },
        {
          code: "222708",
          title: "Physics-IV (Physics Practical)",
          credits: 2,
          type: "practical",
        },
        { code: "223707", title: "Calculus-II", credits: 4, type: "core" },
        { code: "223708", title: "Math Lab (Practical)", credits: 2, type: "practical" },
        {
          code: "221109",
          title: "English (Compulsory)",
          credits: 0,
          type: "compulsory",
          nonCredit: true,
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
        { code: "232801", title: "Physical Chemistry-III", credits: 4, type: "core" },
        { code: "232803", title: "Stereochemistry", credits: 4, type: "core" },
        {
          code: "232805",
          title: "Advanced Concepts of Atomic Structure and Chemical Bonding",
          credits: 4,
          type: "core",
        },
        {
          code: "232807",
          title: "Coordination Chemistry and Organometallic Chemistry",
          credits: 4,
          type: "core",
        },
        {
          code: "232809",
          title: "Fundamentals of Analytical Chemistry",
          credits: 4,
          type: "core",
        },
        { code: "232811", title: "Industrial Chemistry", credits: 4, type: "core" },
        { code: "232813", title: "Agricultural Chemistry", credits: 4, type: "core" },
        { code: "232814", title: "Physical Chemistry Practical", credits: 2, type: "practical" },
        {
          code: "232816",
          title: "Organic Chemistry Practical (Detection & Preparation)",
          credits: 2,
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
        { code: "242801", title: "Physical Chemistry-IV", credits: 4, type: "core" },
        {
          code: "242803",
          title: "Selected Topics in Organic Chemistry",
          credits: 4,
          type: "core",
        },
        {
          code: "242805",
          title: "Selected Topics in Inorganic Chemistry",
          credits: 4,
          type: "core",
        },
        { code: "242807", title: "Nuclear Chemistry", credits: 4, type: "core" },
        { code: "242809", title: "Organic Polymers", credits: 4, type: "core" },
        { code: "242811", title: "Reaction Mechanism", credits: 4, type: "core" },
        { code: "242813", title: "Separation Techniques", credits: 4, type: "core" },
        { code: "242815", title: "Chemical Spectroscopy", credits: 4, type: "core" },
        {
          code: "242816",
          title: "Practical Chemistry (Organic)",
          credits: 2,
          type: "practical",
        },
        {
          code: "242818",
          title: "Practical Chemistry (Industrial)",
          credits: 2,
          type: "practical",
        },
        { code: "242820", title: "Viva-voce", credits: 4, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
