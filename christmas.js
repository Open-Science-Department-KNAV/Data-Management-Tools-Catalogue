
// Christmas snowfall toggle

const snowflakes = document.querySelector(".snowflakes");
const snowToggle = document.querySelector("#snow-toggle");

// Restore visitor's saved preference
const savedPreference = localStorage.getItem("christmasSnow");

if (savedPreference === "off") {
    snowflakes.classList.add("snow-off");
    snowToggle.textContent = "☃️";
    snowToggle.setAttribute("aria-label", "Turn on snowfall");
    snowToggle.setAttribute("aria-pressed", "false");
    snowToggle.setAttribute("data-tooltip", "Turn on Christmas snowfall");
}

// Toggle snowfall when clicking the tree
snowToggle.addEventListener("click", () => {

    const snowIsOff = snowflakes.classList.toggle("snow-off");

    if (snowIsOff) {
        snowToggle.textContent = "☃️";
        snowToggle.setAttribute("aria-label", "Turn on snowfall");
        snowToggle.setAttribute("aria-pressed", "false");
        localStorage.setItem("christmasSnow", "off");
        snowToggle.setAttribute("data-tooltip", "Turn on Christmas snowfall");

    } else {
        snowToggle.textContent = "🎄";
        snowToggle.setAttribute("aria-label", "Turn off snowfall");
        snowToggle.setAttribute("aria-pressed", "true");
        localStorage.setItem("christmasSnow", "on");
        snowToggle.setAttribute("data-tooltip", "Turn off Christmas snowfall");
    }
});
