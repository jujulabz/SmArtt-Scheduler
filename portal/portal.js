(function () {
  const students = window.STUDENTS || [];
  const $ = (id) => document.getElementById(id);
  const select = $("student-select");

  // Fill the "Viewing as" dropdown menu
  students.forEach((s, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = `${s.firstName} ${s.lastName} (${s.id})`;
    select.appendChild(opt);
  });

  function gradeClass(grade) {
    if (grade === "W" || grade === "I") return "grade na";
    if (grade === "D" || grade === "F") return "grade low";
    return "grade";
  }

  function totalCredits(history) {
    return history.reduce(
      (sum, term) => sum + term.courses.reduce((t, c) => t + c.credits, 0),
      0
    );
  }

  function renderHistory(history) {
    const box = $("history");
    box.innerHTML = "";
    if (!history.length) {
      box.innerHTML = '<p class="empty">No completed courses yet.</p>';
      return;
    }
    [...history].reverse().forEach((term) => {
      const div = document.createElement("div");
      div.className = "term";
      const rows = term.courses.map((c) => `
        <tr>
          <td>${c.code}</td>
          <td>${c.title}</td>
          <td>${c.credits}</td>
          <td class="${gradeClass(c.grade)}">${c.grade}</td>
        </tr>`).join("");
      div.innerHTML = `
        <h3>${term.term}</h3>
        <table>
          <thead><tr><th>Course</th><th>Title</th><th>Credits</th><th>Grade</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
      box.appendChild(div);
    });
  }

  function render(index) {
    const s = students[index];
    if (!s) return;

    $("avatar").textContent = s.firstName[0] + s.lastName[0];
    $("student-name").textContent = `${s.firstName} ${s.lastName}`;
    $("student-id").textContent = `Student ID ${s.id}`;
    $("program").textContent = s.programId;
    $("status").textContent = s.enrollmentStatus;
    $("load").textContent = `${totalCredits(s.history)} credits completed`;
    $("advisor").textContent = s.advisor;
    $("next-term").textContent = `${s.nextTerm} registration`;

    const holds = $("holds");
    holds.innerHTML = s.holds.length
      ? s.holds.map((h) => `<div class="hold"><strong>${h.type} hold:</strong> ${h.message}</div>`).join("")
      : '<div class="no-holds">No holds on your account</div>';

    renderHistory(s.history);

    // Hand the data to the extension, then tell it the student changed.
    $("smartt-student-data").textContent = JSON.stringify(s);
    document.dispatchEvent(new Event("smartt:studentchange"));
  }

  select.addEventListener("change", () => render(Number(select.value)));
  render(0);

  setTimeout(() => {
    if (!document.documentElement.hasAttribute("data-smartt-loaded")) {
      $("smartt-mount").innerHTML =
        '<div class="ext-hint">SmArtt extension not detected. Load the extension folder on your browser\'s extensions page.</div>';
    }
  }, 1000);
})();
