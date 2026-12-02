(function (root) {
  "use strict";

  const GRADE_POINTS = { A: 4, B: 3, C: 2, D: 1, F: 0 };
  const GRADE_ORDER = ["F", "D", "C", "B", "A"]; // low then High

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function meetsGrade(grade, minGrade) {
    const g = GRADE_ORDER.indexOf(grade);
    return g !== -1 && g >= GRADE_ORDER.indexOf(minGrade);
  }
  function isGpaGrade(grade) {
    return Object.prototype.hasOwnProperty.call(GRADE_POINTS, grade);
  }
  function validateStudent(student) {
    const problems = [];
    if (!student || typeof student !== "object")
      return ["No student record found."];
    ["id", "firstName", "lastName", "programId"].forEach((field) => {
      if (!student[field]) problems.push(`Missing ${field}.`);
    });
    if (!Array.isArray(student.history))
      problems.push("Missing academic history.");
    if (!Array.isArray(student.holds)) problems.push("Missing holds list.");
    // Optional: when absent, the standing-based credit limit is used.
    if (
      student.preferredCredits !== undefined &&
      typeof student.preferredCredits !== "number"
    )
      problems.push("Preferred credit load must be a number.");
    return problems;
  }

  function latestAttempts(history) {
    const latest = new Map();
    history.forEach((term) => {
      term.courses.forEach((course) => {
        latest.set(course.code, { ...course, term: term.term });
      });
    });
    return latest;
  }

  function gpaOf(courses) {
    let points = 0;
    let credits = 0;
    courses.forEach((c) => {
      if (isGpaGrade(c.grade)) {
        points += GRADE_POINTS[c.grade] * c.credits;
        credits += c.credits;
      }
    });
    return {
      gpa: credits === 0 ? null : round2(points / credits),
      gpaCredits: credits,
    };
  }

  function minimumGpaFor(gpaCredits, rules) {
    const row = rules.standingScale.find((r) => gpaCredits <= r.maxCredits);
    return row.minGpa;
  }

  function academicStanding(gpa, gpaCredits, termsCompleted, rules) {
    if (gpa === null) return "GOOD"; // new student, no grades yet
    if (gpa >= minimumGpaFor(gpaCredits, rules)) return "GOOD";
    return termsCompleted <= 1 ? "WARNING" : "PROBATION";
  }

  function calculateStatus(student, rules) {
    const latest = latestAttempts(student.history);
    const cumulative = gpaOf([...latest.values()]);
    const lastTerm = student.history[student.history.length - 1];
    const term = lastTerm ? gpaOf(lastTerm.courses) : { gpa: null };

    let earnedCredits = 0;
    latest.forEach((c) => {
      if (isGpaGrade(c.grade) && c.grade !== "F") earnedCredits += c.credits;
    });

    const standing = academicStanding(
      cumulative.gpa,
      cumulative.gpaCredits,
      student.history.length,
      rules,
    );

    return {
      cumulativeGpa: cumulative.gpa,
      termGpa: term.gpa,
      gpaCredits: cumulative.gpaCredits,
      earnedCredits,
      minimumGpa: minimumGpaFor(cumulative.gpaCredits, rules),
      standing,
      classStanding:
        earnedCredits >= rules.secondYearCredits ? "Second-year" : "First-year",
      latest,
    };
  }

  function findCourseOptions(latest, program) {
    const passed = (code) => {
      const a = latest.get(code);
      return !!a && meetsGrade(a.grade, program.minPassingGrade);
    };

    const remaining = program.courses.filter((c) => !passed(c.code));
    const unlocks = (code) =>
      remaining.filter((c) => c.prereqs.includes(code)).length;

    const retakes = [];
    const eligible = [];
    const blocked = [];

    remaining.forEach((course) => {
      const missing = course.prereqs.filter((p) => !passed(p));
      const attempt = latest.get(course.code);
      const item = { ...course, unlocks: unlocks(course.code) };

      if (missing.length > 0) {
        blocked.push({ ...item, missing });
      } else if (attempt) {
        item.lastGrade = attempt.grade;
        item.lastTerm = attempt.term;
        retakes.push(item);
      } else {
        eligible.push(item);
      }
    });

    retakes.sort((a, b) => b.unlocks - a.unlocks || a.semester - b.semester);
    eligible.sort((a, b) => a.semester - b.semester);

    return { retakes, eligible, blocked, remaining };
  }

  function plural(n, word) {
    return `${n} ${word}${n === 1 ? "" : "s"}`;
  }

  function unlockNote(c) {
    return c.unlocks > 0 ? `; unlocks ${plural(c.unlocks, "course")}` : "";
  }

  // Builds next term's recommendation. `programData` is SmarttProgram:
  // { PROGRAMS, RULES }. Returns { ok: false, problems } on bad input.
  function buildSchedule(student, programData) {
    const problems = validateStudent(student);
    const programs = (programData && programData.PROGRAMS) || {};
    const rules = programData && programData.RULES;
    const program = student && programs[student.programId];
    if (!rules) problems.push("Program rules are not loaded.");
    if (student && student.programId && !program)
      problems.push(`Unknown program "${student.programId}".`);
    if (problems.length) return { ok: false, problems };

    const status = calculateStatus(student, rules);
    const options = findCourseOptions(status.latest, program);
    const minGrade = program.minPassingGrade;

    const standingLimit = rules.maxCredits[status.standing];
    const creditLimit =
      typeof student.preferredCredits === "number"
        ? Math.min(standingLimit, student.preferredCredits)
        : standingLimit;

    // Priority order: success seminar (if struggling), retakes, then new courses.
    const candidates = [];
    const struggling = status.standing !== "GOOD";
    const success = rules.successCourse;
    if (struggling && success) {
      const prior = status.latest.get(success.code);
      if (!prior || !meetsGrade(prior.grade, minGrade)) {
        candidates.push({
          ...success,
          reason: "Recommended while you are below the minimum GPA",
        });
      }
    }
    options.retakes.forEach((c) =>
      candidates.push({
        ...c,
        reason: `Retake: earned ${c.lastGrade} in ${c.lastTerm}, need ${minGrade} or better${unlockNote(c)}`,
      }),
    );
    options.eligible.forEach((c) =>
      candidates.push({
        ...c,
        reason: `Semester ${c.semester} of your program map${unlockNote(c)}`,
      }),
    );

    const schedule = [];
    const didNotFit = [];
    let totalCredits = 0;
    candidates.forEach((c) => {
      if (totalCredits + c.credits <= creditLimit) {
        schedule.push(c);
        totalCredits += c.credits;
      } else {
        didNotFit.push(c);
      }
    });

    const blocked = options.blocked.map((c) => ({
      ...c,
      reason: `Needs ${c.missing.join(", ")} with ${minGrade} or better first`,
    }));

    const flags = [];
    student.holds.forEach((h) =>
      flags.push({
        level: "error",
        text: `Hold on your account: ${typeof h === "string" ? h : h.reason || h.type || "see your advisor"}.`,
      }),
    );
    if (status.standing === "WARNING") {
      flags.push({
        level: "warn",
        text: `Academic Warning: your GPA is below the ${status.minimumGpa.toFixed(2)} minimum. Your load is capped at ${standingLimit} credits.`,
      });
    } else if (status.standing === "PROBATION") {
      flags.push({
        level: "error",
        text: `Academic Probation: your GPA is below the ${status.minimumGpa.toFixed(2)} minimum. Your load is capped at ${standingLimit} credits.`,
      });
    }
    if (options.retakes.length) {
      flags.push({
        level: "warn",
        text: `${plural(options.retakes.length, "course")} must be retaken to earn a ${minGrade} or better.`,
      });
    }

    const { latest, ...publicStatus } = status;

    return {
      ok: true,
      student: {
        id: student.id,
        name: `${student.firstName} ${student.lastName}`,
        program: program.name,
        nextTerm: student.nextTerm || "next term",
      },
      status: publicStatus,
      flags,
      schedule,
      didNotFit,
      blocked,
      totalCredits,
      creditLimit,
      programComplete: options.remaining.length === 0,
      advisorApprovalRequired: struggling,
      canEnroll: student.holds.length === 0,
    };
  }

  const api = {
    GRADE_POINTS,
    meetsGrade,
    validateStudent,
    calculateStatus,
    findCourseOptions,
    buildSchedule,
  };

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.SmarttEngine = api;
  }
})(typeof self !== "undefined" ? self : this);
