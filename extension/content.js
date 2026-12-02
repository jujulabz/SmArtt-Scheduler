(function () {
  "use strict";

  const DATA_ID = "smartt-student-data";
  if (!document.getElementById(DATA_ID)) return;
  if (document.documentElement.hasAttribute("data-smartt-loaded")) return;
  document.documentElement.setAttribute("data-smartt-loaded", "");

  // el("div", { class: "x" }, "text", childNode, ...)
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "onclick") node.addEventListener("click", v);
      else node.setAttribute(k, v);
    });
    children.flat().forEach((c) => {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return node;
  }

  // Data adapter. In production, this would call Workday's API instead.
  function readStudent() {
    try {
      const data = JSON.parse(document.getElementById(DATA_ID).textContent);
      return data && data.id ? data : null;
    } catch (e) {
      return null;
    }
  }
  let panel = null;

  const STANDING_LABEL = {
    GOOD: { text: "Good Standing", cls: "smartt-badge--good" },
    WARNING: { text: "Academic Warning", cls: "smartt-badge--warn" },
    PROBATION: { text: "Academic Probation", cls: "smartt-badge--bad" }
  };

  function fmtGpa(g) {
    return g === null ? "N/A" : g.toFixed(2);
  }

  function courseRow(c, extraClass) {
    return el("li", { class: "smartt-course " + (extraClass || "") },
      el("div", { class: "smartt-course__top" },
        el("span", { class: "smartt-course__code" }, c.code),
        el("span", { class: "smartt-course__credits" }, `${c.credits} cr`)
      ),
      el("div", { class: "smartt-course__title" }, c.title),
      el("div", { class: "smartt-course__reason" }, c.reason)
    );
  }

  function renderError(body, problems) {
    body.appendChild(el("div", { class: "smartt-flag smartt-flag--error" },
      "SmArtt couldn't build a schedule: ", problems.join(" ")));
  }

  function renderResult(body, r) {
    const badge = STANDING_LABEL[r.status.standing];

    body.appendChild(el("section", { class: "smartt-summary" },
      el("div", { class: "smartt-summary__name" }, r.student.name),
      el("div", { class: "smartt-summary__meta" }, `${r.student.id} · ${r.student.program}`),
      el("span", { class: "smartt-badge " + badge.cls }, badge.text),
      el("dl", { class: "smartt-stats" },
        el("div", null, el("dt", null, "Cumulative GPA"), el("dd", null, fmtGpa(r.status.cumulativeGpa))),
        el("div", null, el("dt", null, "Last term GPA"), el("dd", null, fmtGpa(r.status.termGpa))),
        el("div", null, el("dt", null, "Earned credits"), el("dd", null, r.status.earnedCredits)),
        el("div", null, el("dt", null, "Class standing"), el("dd", null, r.status.classStanding))
      )
    ));

    if (r.flags.length) {
      body.appendChild(el("section", { class: "smartt-flags" },
        r.flags.map((f) => el("div", { class: `smartt-flag smartt-flag--${f.level}` }, f.text))
      ));
    }

    if (r.programComplete) {
      body.appendChild(el("p", { class: "smartt-note" }, "All program courses are complete. Talk to your advisor about graduation."));
      return;
    }

    body.appendChild(el("section", null,
      el("h3", { class: "smartt-h3" },
        `Recommended for ${r.student.nextTerm}`,
        el("span", { class: "smartt-credits" }, `${r.totalCredits} / ${r.creditLimit} credits`)
      ),
      el("ol", { class: "smartt-list" }, r.schedule.map((c) => courseRow(c)))
    ));

    if (r.didNotFit.length) {
      body.appendChild(el("section", null,
        el("h3", { class: "smartt-h3" }, "Didn't fit this term"),
        el("ul", { class: "smartt-list" }, r.didNotFit.map((c) =>
          courseRow({ ...c, reason: `${c.reason}. Over the ${r.creditLimit}-credit limit; take it next term.` }, "smartt-course--muted")))
      ));
    }

    if (r.blocked.length) {
      body.appendChild(el("section", null,
        el("h3", { class: "smartt-h3" }, "Blocked until prerequisites are passed"),
        el("ul", { class: "smartt-list" }, r.blocked.map((c) => courseRow(c, "smartt-course--blocked")))
      ));
    }

    let next;
    if (r.advisorApprovalRequired) next = "Next step: send this plan to your advisor for approval.";
    else if (!r.canEnroll) next = "Next step: clear your hold before you can enroll.";
    else next = "Next step: review and approve this schedule.";
    body.appendChild(el("div", { class: "smartt-footer" },
      el("p", { class: "smartt-note" }, next),
      el("button", { class: "smartt-btn smartt-btn--primary", disabled: "", title: "Coming soon" }, "Approve & Enroll (coming soon)")
    ));
  }
  function renderPanel() {
    if (!panel) return;
    const body = panel.querySelector(".smartt-panel__body");
    body.replaceChildren();

    const student = readStudent();
    if (!student) {
      renderError(body, ["No student record found."]);
      return;
    }
    const result = SmarttEngine.buildSchedule(student, SmarttProgram);
    if (!result.ok) renderError(body, result.problems);
    else renderResult(body, result);
  }

  function openPanel() {
    if (!panel) {
      panel = el("aside", { class: "smartt-panel", role: "dialog", "aria-label": "SmArtt Scheduler" },
        el("header", { class: "smartt-panel__header" },
          el("div", { class: "smartt-panel__title" }, "SmArtt Scheduler"),
          el("button", { class: "smartt-close", "aria-label": "Close", onclick: closePanel }, "×")
        ),
        el("div", { class: "smartt-panel__body" })
      );
      document.body.appendChild(panel);
    }
    renderPanel();
    panel.classList.add("smartt-panel--open");
  }

  function closePanel() {
    if (panel) panel.classList.remove("smartt-panel--open");
  }
  const button = el("button", { class: "smartt-btn smartt-btn--launch", onclick: openPanel },
    el("span", { "aria-hidden": "true" }, "✦"),
    "SmArtt Schedule"
  );

  const mount = document.getElementById("smartt-mount");
  if (mount) {
    mount.replaceChildren(button);
  } else {
    button.classList.add("smartt-btn--floating");
    document.body.appendChild(button);
  }

  document.addEventListener("smartt:studentchange", () => {
    if (panel && panel.classList.contains("smartt-panel--open")) renderPanel();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
  });
})();
