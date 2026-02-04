function timeToMinutes(time) {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
}

function minutesToTime(minutes) {
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function calculate() {
    try {
        let wfoStart = timeToMinutes(document.getElementById("wfoStart").value);
        let wfoEnd = timeToMinutes(document.getElementById("wfoEnd").value);
        let wfhEnd = timeToMinutes(document.getElementById("wfhEnd").value);

        const crossMidnight = document.getElementById("crossMidnight").checked;
        const [th, tm] = document.getElementById("target").value.split(":").map(Number);
        const targetMinutes = th * 60 + tm;

        if (crossMidnight) {
            if (wfoEnd <= wfoStart) wfoEnd += 1440;
            if (wfhEnd <= wfoStart) wfhEnd += 1440;
        }

        const wfoWorked = wfoEnd - wfoStart;
        const wfhRequired = targetMinutes - wfoWorked;
        const wfhStart = wfhEnd - wfhRequired;

        document.getElementById("result").innerText =
            `Apply WFH from ${minutesToTime(wfhStart)} to ${minutesToTime(wfhEnd)}` +
            (crossMidnight ? " (Today → Tomorrow)" : "");

    } catch {
        document.getElementById("result").innerText = "Invalid input";
    }
}

/* 🌙 Dark mode logic */
const toggle = document.getElementById("darkToggle");
const savedTheme = localStorage.getItem("theme");

if (
    savedTheme === "dark" ||
    (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
    document.body.classList.add("dark");
    toggle.checked = true;
}

toggle.addEventListener("change", () => {
    if (toggle.checked) {
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark");
        localStorage.setItem("theme", "light");
    }
});
