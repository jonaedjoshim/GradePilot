// Tourism & Hospitality Management — BBA (Honours) professional programme,
// session 2015-2016 (semester-based; semesters are flattened into years:
// Sem 1+2 = 1st Year, Sem 3+4 = 2nd Year, Sem 5+6 = 3rd Year,
// Sem 7+8 = 4th Year).
// Source (official): https://www.nu.ac.bd/uploads/2018/syllabus_2019/BBA%20(Honours)%20in%20Tourism%20and%20Hospitality%20Management%20Syllabus_pub_date_03072019.pdf
// Course rows were parsed from the PDF semester tables and manually QA'd:
// each year totals 30 credits (1000/1100/1000/1000 marks) and the programme
// total is 120 credits over 37 courses, matching the regulation summary
// (including 540914 Internship at 200 marks / 6 credits).
export default {
  department: "tourism-and-hospitality-management",
  title: "Tourism & Hospitality Management",
  programme: "bba-honours",
  session: "2015-2016",
  years: {
    "1st Year": {
      publishedAt: "2019-07-03",
      sourceUrl:
        "https://www.nu.ac.bd/uploads/2018/syllabus_2019/BBA%20(Honours)%20in%20Tourism%20and%20Hospitality%20Management%20Syllabus_pub_date_03072019.pdf",
      totalMarks: 1000,
      totalCredits: 30,
      courses: [
        { code: "510901", title: "Introduction to Business", credits: 3, type: "core" },
        { code: "510903", title: "Fundamentals of Tourism and Hospitality", credits: 3, type: "core" },
        { code: "510905", title: "Introduction to Computer", credits: 3, type: "core" },
        { code: "510907", title: "Basic English Language", credits: 3, type: "core" },
        { code: "510909", title: "History of the Emergence of Independent Bangladesh", credits: 3, type: "core" },
        { code: "510911", title: "Business Mathematics", credits: 3, type: "core" },
        { code: "510913", title: "General Science and Environment", credits: 3, type: "core" },
        { code: "510915", title: "Micro Economics", credits: 3, type: "core" },
        { code: "510917", title: "First Aid, Safety and Security", credits: 3, type: "core" },
        { code: "510919", title: "Fundamentals of Management", credits: 3, type: "core" },
      ],
      optionGroups: [],
    },
    "2nd Year": {
      publishedAt: "2019-07-03",
      sourceUrl:
        "https://www.nu.ac.bd/uploads/2018/syllabus_2019/BBA%20(Honours)%20in%20Tourism%20and%20Hospitality%20Management%20Syllabus_pub_date_03072019.pdf",
      totalMarks: 1100,
      totalCredits: 30,
      courses: [
        { code: "520901", title: "Hospitality Managerial Communication", credits: 3, type: "core" },
        { code: "520903", title: "Business Statistics", credits: 3, type: "core" },
        { code: "520905", title: "Fundamentals of Accounting", credits: 3, type: "core" },
        { code: "520907", title: "Macro Economics and Economy of Bangladesh", credits: 3, type: "core" },
        { code: "520909", title: "Business Law and Legal Issues of Tourism", credits: 3, type: "core" },
        { code: "520911", title: "Tourism and Hospitality Marketing", credits: 3, type: "core" },
        { code: "520913", title: "Fundamentals of Culinary Art", credits: 3, type: "core" },
        { code: "520915", title: "Front Office Operations and Reservation", credits: 2, type: "core" },
        { code: "520916", title: "Front Office Operations and Reservation (Practical)", credits: 1, type: "practical" },
        { code: "520917", title: "Housekeeping Management", credits: 2, type: "core" },
        { code: "520918", title: "Housekeeping Management (Practical)", credits: 1, type: "practical" },
        { code: "520919", title: "HRM in Tourism and Hospitality", credits: 3, type: "core" },
      ],
      optionGroups: [],
    },
    "3rd Year": {
      publishedAt: "2019-07-03",
      sourceUrl:
        "https://www.nu.ac.bd/uploads/2018/syllabus_2019/BBA%20(Honours)%20in%20Tourism%20and%20Hospitality%20Management%20Syllabus_pub_date_03072019.pdf",
      totalMarks: 1000,
      totalCredits: 30,
      courses: [
        { code: "530901", title: "Tourism in Bangladesh", credits: 3, type: "core" },
        { code: "530903", title: "Food and Beverage Production", credits: 2, type: "core" },
        { code: "530904", title: "Food and Beverage Production (Practical)", credits: 1, type: "practical" },
        { code: "530905", title: "Food and Beverage Service", credits: 2, type: "core" },
        { code: "530906", title: "Food and Beverage Service (Practical)", credits: 1, type: "practical" },
        { code: "530907", title: "Food Hygiene and Sanitation", credits: 3, type: "core" },
        { code: "530909", title: "Tourism Planning and Development", credits: 3, type: "core" },
        { code: "530911", title: "Research Methodology", credits: 3, type: "core" },
        { code: "530913", title: "Tourist Behavior", credits: 3, type: "core" },
        { code: "530915", title: "Food and Beverage Management", credits: 2, type: "core" },
        { code: "530916", title: "Food and Beverage Management (Practical)", credits: 1, type: "practical" },
        { code: "530917", title: "Computerized Reservation System(CRS)", credits: 3, type: "core" },
        { code: "530919", title: "Fundamentals of Finance", credits: 3, type: "core" },
      ],
      optionGroups: [],
    },
    "4th Year": {
      publishedAt: "2019-07-03",
      sourceUrl:
        "https://www.nu.ac.bd/uploads/2018/syllabus_2019/BBA%20(Honours)%20in%20Tourism%20and%20Hospitality%20Management%20Syllabus_pub_date_03072019.pdf",
      totalMarks: 1000,
      totalCredits: 30,
      courses: [
        { code: "540901", title: "Geography of Tourism", credits: 3, type: "core" },
        { code: "540903", title: "Community and Cultural issues in Tourism", credits: 3, type: "core" },
        { code: "540905", title: "Travel Agency and Tour Operations", credits: 2, type: "core" },
        { code: "540906", title: "Travel Agency and Tour Operations (Practical)", credits: 1, type: "practical" },
        { code: "540907", title: "French Language", credits: 3, type: "core" },
        { code: "540909", title: "Tourism and Hospitality Entrepreneurship", credits: 3, type: "core" },
        { code: "540911", title: "Destination Management", credits: 2, type: "core" },
        { code: "540912", title: "Destination Management (Field Work)", credits: 1, type: "practical" },
        { code: "540913", title: "MICE Management", credits: 3, type: "core" },
        { code: "540914", title: "Internship (Report and Defense)", credits: 6, type: "practical" },
        { code: "540916", title: "Viva-Voce", credits: 3, type: "core" },
      ],
      optionGroups: [],
    },
  },
};
