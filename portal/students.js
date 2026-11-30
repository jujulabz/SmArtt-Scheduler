(function (root) {
    const STUDENTS = [
        {
            id: "S1001",
            firstName: "James",
            lastName: "Sanchez",
            programId: "History.AA",
            advisor: "Kirsten Myers",
            enrollmentStatus: "Full-time",
            holds: [],
            nextTerm: "Spring 2027",
            history: [
                {
                    term: "Fall 2026",
                    courses: [
                        { code: "ENGL 1100", title: "Composition 1", credits: 3, grade: "A" },

                        { code: "HIST 1111", title: "European History to 1648", credits: 3, grade: "A" },
                        { code: "COLS 1100", title: "First Year Experience Seminar", credits: 1, grade: "B" },
                        { code: "MATH 1122", title: "Foundations of Quantitative Reasoning", credits: 5, grade: "B" },
                    ]
                }
            ]
        },
        {
            id: "S1002",
            firstName: "Taylor",
            lastName: "Brown",
            programId: "Computer Science Software Developer A.A.S",
            advisor: "Vivian Baker",
            enrollmentStatus: "Full-time",
            holds: [],
            nextTerm: "Spring 2027",
            history: [
                {
                    term: "Spring 2026",
                    courses: [
                        { code: "CSCI 1101", title: "Intro to Programming", credits: 3, grade: "C" },
                        { code: "CSCI 1110", title: "Computer Concepts", credits: 3, grade: "B" },
                        { code: "ENGL 1100", title: "Composition I", credits: 3, grade: "C" },
                        { code: "MATH 1148", title: "College Algebra", credits: 4, grade: "D" },
                        { code: "COLL 1100", title: "First Year Experience", credits: 1, grade: "B" }
                    ]
                },
                {
                    term: "Fall 2026",
                    courses: [
                        { code: "CSCI 1201", title: "Programming II", credits: 3, grade: "F" },
                        { code: "CSCI 1150", title: "Web Development I", credits: 3, grade: "D" },
                        { code: "ENGL 2367", title: "Composition II", credits: 3, grade: "F" },
                        { code: "COMM 1105", title: "Oral Communication", credits: 3, grade: "C" }
                    ]
                }
            ]
        },
        {
            id: "S1003",
            firstName: "Hannah",
            lastName: "Nguyen",
            programId: "Accounting A.A.S",
            advisor: "Vivian Baker",
            enrollmentStatus: "Full-time",
            holds: [],
            nextTerm: "Spring 2027",
            history: [
                {
                    term: "Spring 2026",
                    courses: [
                        { code: "ACCT 2211", title: "Cost Accounting", credits: 3, grade: "C" },
                        { code: "ACCT 2232", title: "Federal Taxation 1", credits: 3, grade: "A" },
                        { code: "ACCT 2250", title: "Intermediate Accounting 1", credits: 4, grade: "A" },
                        { code: "BMGT 1102", title: "Interpersonal Skills", credits: 2, grade: "A" }
                    ]
                },
                {
                    term: "Fall 2026",
                    courses: [
                        { code: "ACCT 1212", title: "Managerial Accounting", credits: 3, grade: "B" },
                        { code: "COMM 2200", title: "Business Communication", credits: 3, grade: "A" },
                        { code: "ECON 2200", title: "Principles of Microeconomics", credits: 3, grade: "D" },
                        { code: "FMGT 2201", title: "Corporate Finance", credits: 3, grade: "A" }
                    ]
                }
            ]
        }
    ];

    //browser
    if (typeof module === "object" && module.exports){
        module.exports = STUDENTS;
    }else{
    root.STUDENTS = STUDENTS;
    }
})(typeof self !== "undefined" ? self : this);
