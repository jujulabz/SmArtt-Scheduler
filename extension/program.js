(function (root) {
  const PROGRAMS = {
    "History.AA": {
      id: "History.AA",
      name: "History (AA)",
      minPassingGrade: "C",
      courses: [
        // Semester 1
        { code: "ENGL 1100", title: "Composition I",                         credits: 3, semester: 1, prereqs: [] },
        { code: "HIST 1111", title: "European History to 1648",              credits: 3, semester: 1, prereqs: [] },
        { code: "COLS 1100", title: "First Year Experience Seminar",         credits: 1, semester: 1, prereqs: [] },
        { code: "MATH 1122", title: "Foundations of Quantitative Reasoning", credits: 5, semester: 1, prereqs: [] },
        { code: "SPAN 1101", title: "Elementary Spanish I",                  credits: 4, semester: 1, prereqs: [] },
        { code: "PHIL 1150", title: "Intro to Logic",                        credits: 3, semester: 1, prereqs: [] },
        // Semester 2
        { code: "HIST 1112", title: "European History Since 1648",           credits: 3, semester: 2, prereqs: [] },
        { code: "ENGL 2367", title: "Composition II",                        credits: 3, semester: 2, prereqs: ["ENGL 1100"] },  // confirm
        { code: "MUS 1251",  title: "Survey of Music History",               credits: 3, semester: 2, prereqs: [] },
        // Semester 3
        { code: "SOC 1101",  title: "Introduction to Sociology",             credits: 3, semester: 3, prereqs: [] },
        { code: "ASC 1190",  title: "Critical Thinking in Arts & Sciences",  credits: 1, semester: 3, prereqs: [] },
        // Semester 4
        { code: "HIST 1151", title: "American History to 1877",              credits: 3, semester: 4, prereqs: [] },
        { code: "BIO 1111",  title: "Introduction to Biology",               credits: 4, semester: 4, prereqs: [] },
        // Semester 5
        { code: "HIST 1152", title: "American History Since 1877",           credits: 3, semester: 5, prereqs: [] }
      ]
    },
    "Computer Science Software Developer A.A.S": {
      id: "Computer Science Software Developer A.A.S",
      name: "Computer Science - Software Developer (AAS)",
      minPassingGrade: "C",
      courses: [
        // Semester 1
        { code: "COLS 1100", title: "First Year Experience Seminar",  credits: 1, semester: 1, prereqs: [] },
        { code: "CSCI 1101", title: "Computer Concepts & Apps",       credits: 3, semester: 1, prereqs: [] },
        { code: "CSCI 1103", title: "Intro to Programming Logic",     credits: 3, semester: 1, prereqs: [] },
        { code: "ENGL 1100", title: "Composition I",                  credits: 3, semester: 1, prereqs: [] },
        { code: "ITST 1101", title: "Tech+",                          credits: 2, semester: 1, prereqs: [] },
        { code: "MATH 1148", title: "College Algebra",                credits: 4, semester: 1, prereqs: [] },
        // Semester 2
        { code: "CSCI 1145", title: "HTML",                           credits: 3, semester: 2, prereqs: [] },
        { code: "CSCI 1152", title: "Networking Concepts (Network+)", credits: 3, semester: 2, prereqs: [] },
        { code: "CSCI 2467", title: "Java Programming I",             credits: 3, semester: 2, prereqs: ["CSCI 1103"] },  // confirm
        { code: "ITST 1130", title: "Cloud Foundations for AWS Cloud Practitioner", credits: 3, semester: 2, prereqs: [] },
        // Semester 3 (summer)
        { code: "CSCI 1275", title: "Business Analysis with Agile Development Frameworks", credits: 3, semester: 3, prereqs: [] },
        { code: "CSCI 1320", title: "Database Fundamentals",          credits: 3, semester: 3, prereqs: [] },
        { code: "ITST 1136", title: "Linux Essentials",               credits: 3, semester: 3, prereqs: [] },
        // Semester 4
        { code: "COMM 2200", title: "Business Communication",         credits: 3, semester: 4, prereqs: [] },
        { code: "CSCI 2447", title: "JavaScript Fundamentals",        credits: 3, semester: 4, prereqs: ["CSCI 1145"] },  // confirm
        { code: "CSCI 2469", title: "Java Programming II",            credits: 3, semester: 4, prereqs: ["CSCI 2467"] },  // confirm
        { code: "ITST 2258", title: "Application Security",           credits: 3, semester: 4, prereqs: [] },
        // Semester 5
        { code: "CSCI 2521", title: "C++ Programming",                credits: 3, semester: 5, prereqs: [] },
        { code: "CSCI 2999", title: "CSCI Capstone",                  credits: 3, semester: 5, prereqs: [] }
      ]
    },
    "Accounting A.A.S": {
      id: "Accounting A.A.S",
      name: "Accounting (AAS)",
      minPassingGrade: "C",
      courses: [
        // Semester 1
        { code: "ACCT 1211", title: "Financial Accounting",              credits: 3, semester: 1, prereqs: [] },
        { code: "BOA 1102",  title: "Excel I",                           credits: 2, semester: 1, prereqs: [] },
        { code: "COLS 1100", title: "First Year Experience Seminar",     credits: 1, semester: 1, prereqs: [] },
        { code: "ENGL 1100", title: "Composition I",                     credits: 3, semester: 1, prereqs: [] },
        { code: "HIST 1181", title: "World Civ I Non-Western to 1500",   credits: 3, semester: 1, prereqs: [] },
        { code: "STAT 1400", title: "Statistical Concepts for Business", credits: 3, semester: 1, prereqs: [] },
        // Semester 2
        { code: "ACCT 1212", title: "Managerial Accounting",             credits: 3, semester: 2, prereqs: ["ACCT 1211"] },  // confirm
        { code: "COMM 2200", title: "Business Communication",            credits: 3, semester: 2, prereqs: [] },
        { code: "ECON 2200", title: "Principles of Microeconomics",      credits: 3, semester: 2, prereqs: [] },
        { code: "FMGT 2201", title: "Corporate Finance",                 credits: 3, semester: 2, prereqs: [] },
        { code: "MKTG 1110", title: "Marketing Principles",              credits: 3, semester: 2, prereqs: [] },
        // Semester 3
        { code: "ACCT 2211", title: "Cost Accounting",                   credits: 3, semester: 3, prereqs: [] },
        { code: "ACCT 2232", title: "Federal Taxation I",                credits: 3, semester: 3, prereqs: [] },
        { code: "ACCT 2250", title: "Intermediate Accounting I",         credits: 4, semester: 3, prereqs: [] },
        { code: "ACCT 1400", title: "Accounting Systems",                credits: 3, semester: 3, prereqs: [] },
        { code: "BMGT 1102", title: "Interpersonal Skills",              credits: 2, semester: 3, prereqs: [] },
        // Semester 4
        { code: "ACCT 2241", title: "Auditing",                          credits: 4, semester: 4, prereqs: [] },
        { code: "ACCT 2252", title: "Intermediate Accounting II",        credits: 4, semester: 4, prereqs: ["ACCT 2250"] },  // confirm
        { code: "ACCT 2299", title: "Accounting Capstone",               credits: 3, semester: 4, prereqs: [] },
        { code: "BOA 1117",  title: "Payroll",                           credits: 1, semester: 4, prereqs: [] },
        { code: "LEGL 2064", title: "Legal Environment of Business",     credits: 3, semester: 4, prereqs: [] }
      ]
    }
  };

  const RULES = {
    // Columbus State's sliding scale: minimum cumulative GPA by GPA credits.
    standingScale: [
      { maxCredits: 16,       minGpa: 1.50 },
      { maxCredits: 32,       minGpa: 1.60 },
      { maxCredits: 43,       minGpa: 1.75 },
      { maxCredits: 54,       minGpa: 1.90 },
      { maxCredits: Infinity, minGpa: 2.00 }
    ],
    // SmArtt design choices (confirm with an advisor).
    secondYearCredits: 30,
    maxCredits: { GOOD: 18, WARNING: 15, PROBATION: 12 },
    successCourse: { code: "ASC 1010", title: "Academic Success Seminar", credits: 1, semester: 0, prereqs: [] }  // placeholder
  };

  const api = { PROGRAMS, RULES };
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.SmarttProgram = api;
  }
})(typeof self !== "undefined" ? self : this);