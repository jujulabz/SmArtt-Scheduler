(function () {
    // runs on pages that have the data adapter (SmArtt Scheduler portal)
    const dataEL = document.getElementById("smartt-student-data");
    if (!dataEL) return;

    // Tells the portal the extension is here.
    document.documentElement.setAttribute("data-smartt-loaded", "");

    const button = document.createElement("button");
    button.textContent = "SmArtt Schedule";
    button.addEventListener("click", () => {
        const student = JSON.parse(dataEL.textContent);
        console.log("SmArtt read this student:", student);
    });

    document.getElementById("smartt-mount").replaceChildren(button);
})();