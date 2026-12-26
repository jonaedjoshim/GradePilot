// Computer Science — B.Sc. (Honours), syllabus session 2013-2014.
// Sources (official): year-wise ZIP archives under
// https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/
// (Computer Science-<n>st Year.doc).
// Extracted with scripts/extract-nu-syllabus.py (legacy .doc converted with
// scripts/convert-doc.ps1 — the generic parser cannot read this syllabus's
// semester tables, so course rows were parsed from the converted text and
// QA'd against the Word tables; marks follow the detail headings at
// 25 marks per credit): 1st Year 862.5/34.5, 2nd Year 862.5/34.5, 3rd Year
// 825/33 and 4th Year 825/33 match the stated semester totals. 4th Year
// Sem VIII has one optional theory course and one optional lab from the
// listed electives. No 2024-2025 Honours PDF is published on nu.ac.bd at
// extraction time (only a Degree Pass Computer Science PDF exists), so
// this department carries the 2013-2014 session only for now.
export default {
  department: "computer-science",
  title: "Computer Science",
  programme: "bsc-honours",
  session: "2013-2014",
  years: {
    "1st Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/1st%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 862.5,
      totalCredits: 34.5,
      courses: [
        { code: "510201", title: "Computer Fundamentals", credits: 3, type: "core" },
        { code: "510203", title: "Structured Programming Language", credits: 3, type: "core" },
        { code: "510204", title: "Computer Programming Lab I", credits: 1.5, type: "practical" },
        { code: "510205", title: "Physics", credits: 3, type: "core" },
        { code: "510207", title: "Calculus", credits: 3, type: "core" },
        { code: "510209", title: "English", credits: 3, type: "core" },
        { code: "510211", title: "Discrete Mathematics", credits: 3, type: "core" },
        { code: "510213", title: "Digital Systems Design", credits: 3, type: "core" },
        { code: "510215", title: "Electrical & Electronic Circuit", credits: 3, type: "core" },
        { code: "510217", title: "Linear Algebra", credits: 3, type: "core" },
        { code: "510219", title: "Introduction to Statistics and Probability", credits: 3, type: "core" },
        { code: "510220", title: "Digital Systems and VHDL Lab", credits: 1.5, type: "practical" },
        { code: "510222", title: "Electrical & Electronic Circuit Lab", credits: 1.5, type: "practical" },
      ],
      optionGroups: [],
    },
    "2nd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/2nd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 862.5,
      totalCredits: 34.5,
      courses: [
        { code: "520201", title: "Data Structure", credits: 3, type: "core" },
        { code: "520203", title: "Object Oriented Programming", credits: 3, type: "core" },
        { code: "520205", title: "Computer Architecture", credits: 3, type: "core" },
        { code: "520206", title: "Data Structure Lab", credits: 1.5, type: "practical" },
        { code: "520208", title: "Object Oriented Programming Lab", credits: 1.5, type: "practical" },
        { code: "520209", title: "Ordinary Differential Equation", credits: 3, type: "core" },
        { code: "520211", title: "Fundament of Business Studies", credits: 3, type: "core" },
        { code: "520213", title: "Database Management System", credits: 3, type: "core" },
        { code: "520215", title: "Microprocessor and Assembly Language", credits: 3, type: "core" },
        { code: "520217", title: "Design and Analysis of Algorithms", credits: 3, type: "core" },
        { code: "520218", title: "Database Management System Lab", credits: 1.5, type: "practical" },
        { code: "520220", title: "Microprocessor and Assembly Language Lab", credits: 1.5, type: "practical" },
        { code: "520222", title: "Design and Analysis of Algorithms Lab", credits: 1.5, type: "practical" },
        { code: "520223", title: "Numerical Analysis", credits: 3, type: "core" },
      ],
      optionGroups: [],
    },
    "3rd Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/3rd%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 825,
      totalCredits: 33,
      courses: [
        { code: "530201", title: "Peripheral and Interfacing", credits: 3, type: "core" },
        { code: "530203", title: "Data and Telecommunications", credits: 3, type: "core" },
        { code: "530205", title: "Operating System", credits: 3, type: "core" },
        { code: "530206", title: "Peripheral and Interfacing Lab", credits: 1.5, type: "practical" },
        { code: "530208", title: "Data and Telecommunications Lab", credits: 1.5, type: "practical" },
        { code: "530210", title: "Operating System Lab", credits: 1.5, type: "practical" },
        { code: "530211", title: "Economics", credits: 3, type: "core" },
        { code: "530213", title: "Software Engineering", credits: 3, type: "core" },
        { code: "530215", title: "Computer Networking", credits: 3, type: "core" },
        { code: "530217", title: "Theory of Computation", credits: 3, type: "core" },
        { code: "530219", title: "Embedded System Programming", credits: 3, type: "core" },
        { code: "530220", title: "Software Engineering Lab", credits: 1.5, type: "practical" },
        { code: "530222", title: "Computer Networking Lab", credits: 1.5, type: "practical" },
        { code: "530224", title: "System programming Lab", credits: 1.5, type: "practical" },
      ],
      optionGroups: [],
    },
    "4th Year": {
      publishedAt: null,
      sourceUrl:
        "https://www.nu.ac.bd/uploads/Honours%20Syllabus%202013-2014/4th%20Year%20Honours%20Syllabus%202013-2014.zip",
      totalMarks: 825,
      totalCredits: 33,
      courses: [
        { code: "540201", title: "Artificial Intelligence", credits: 3, type: "core" },
        { code: "540203", title: "Compiler Design and Construction", credits: 3, type: "core" },
        { code: "540205", title: "Computer Graphics", credits: 3, type: "core" },
        { code: "540207", title: "E-Commerce and Web Engineering", credits: 3, type: "core" },
        { code: "540208", title: "Artificial Intelligent Lab", credits: 1.5, type: "practical" },
        { code: "540210", title: "Compiler Lab", credits: 1.5, type: "practical" },
        { code: "540212", title: "Computer Graphics Lab", credits: 1.5, type: "practical" },
        { code: "540214", title: "E-Commerce and Web Engineering Lab", credits: 1.5, type: "practical" },
        { code: "540215", title: "Distributed Systems", credits: 3, type: "core" },
        { code: "540244", title: "Distributed Systems Lab", credits: 1.5, type: "practical" },
        { code: "540274", title: "Project/Industry Attachment", credits: 6, type: "practical" },
      ],
      optionGroups: [
        {
          id: "optional-course",
          label: "Optional Course (any one)",
          choose: 1,
          packages: [
            { id: "simulation-and-modeling", label: "Simulation and modeling", courses: [{ code: "540217", title: "Simulation and modeling", credits: 3, type: "optional" }] },
            { id: "network-and-information-security", label: "Network and Information Security", courses: [{ code: "540219", title: "Network and Information Security", credits: 3, type: "optional" }] },
            { id: "digital-signal-processing", label: "Digital Signal Processing", courses: [{ code: "540221", title: "Digital Signal Processing", credits: 3, type: "optional" }] },
            { id: "digital-image-processing", label: "Digital Image Processing", courses: [{ code: "540223", title: "Digital Image Processing", credits: 3, type: "optional" }] },
            { id: "multimedia", label: "Multimedia", courses: [{ code: "540225", title: "Multimedia", credits: 3, type: "optional" }] },
            { id: "pattern-recognition", label: "Pattern Recognition", courses: [{ code: "540227", title: "Pattern Recognition", credits: 3, type: "optional" }] },
            { id: "vlsi-design", label: "Design and Analysis of VLSI Systems", courses: [{ code: "245029", title: "Design and Analysis of VLSI Systems", credits: 3, type: "optional" }] },
            { id: "micro-controller", label: "Micro-controller and Embedded System", courses: [{ code: "540231", title: "Micro-controller and Embedded System", credits: 3, type: "optional" }] },
            { id: "cyber-law", label: "Cyber Law and Computer Forensic", courses: [{ code: "540233", title: "Cyber Law and Computer Forensic", credits: 3, type: "optional" }] },
            { id: "nlp", label: "Natural Language Processing", courses: [{ code: "540235", title: "Natural Language Processing", credits: 3, type: "optional" }] },
            { id: "system-analysis", label: "System Analysis and Design", courses: [{ code: "540237", title: "System Analysis and Design", credits: 3, type: "optional" }] },
            { id: "optical-fiber", label: "Optical Fiber Communication", courses: [{ code: "540239", title: "Optical Fiber Communication", credits: 3, type: "optional" }] },
            { id: "hci", label: "Human Computer Interaction", courses: [{ code: "540241", title: "Human Computer Interaction", credits: 3, type: "optional" }] },
            { id: "graph-theory", label: "Graph Theory", courses: [{ code: "540243", title: "Graph Theory", credits: 3, type: "optional" }] },
          ],
        },
        {
          id: "optional-lab",
          label: "Optional Course Lab (Any one)",
          choose: 1,
          packages: [
            { id: "lab-simulation-and-modeling", label: "Simulation and modeling Lab", courses: [{ code: "540246", title: "Simulation and modeling Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-network-security", label: "Network and Information security Lab", courses: [{ code: "540248", title: "Network and Information security Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-digital-signal-processing", label: "Digital Signal Processing Lab", courses: [{ code: "540250", title: "Digital Signal Processing Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-digital-image-processing", label: "Digital Image Processing Lab", courses: [{ code: "540252", title: "Digital Image Processing Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-multimedia", label: "Multimedia Lab", courses: [{ code: "540254", title: "Multimedia Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-pattern-recognition", label: "Pattern Recognition Lab", courses: [{ code: "540256", title: "Pattern Recognition Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-vlsi", label: "Design and Testing of VLSI Systems Lab", courses: [{ code: "540258", title: "Design and Testing of VLSI Systems Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-micro-controller", label: "Micro-controller and Embedded System Lab", courses: [{ code: "540260", title: "Micro-controller and Embedded System Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-cyber-law", label: "Cyber Law and Computer Forensic Lab", courses: [{ code: "540262", title: "Cyber Law and Computer Forensic Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-nlp", label: "Natural Language Processing Lab", courses: [{ code: "540264", title: "Natural Language Processing Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-system-analysis", label: "System Analysis and Design Lab", courses: [{ code: "540266", title: "System Analysis and Design Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-optical-fiber", label: "Optical Fiber Communication Lab", courses: [{ code: "540268", title: "Optical Fiber Communication Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-hci", label: "Human Computer Interaction Lab", courses: [{ code: "540270", title: "Human Computer Interaction Lab", credits: 1.5, type: "practical" }] },
            { id: "lab-graph-theory", label: "Graph Theory Lab", courses: [{ code: "540272", title: "Graph Theory Lab", credits: 1.5, type: "practical" }] },
          ],
        },
      ],
    },
  },
};
