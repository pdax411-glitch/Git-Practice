const navbar = document.getElementById("navbar");
const display = document.getElementById("display");
const laps = document.getElementById("laps");

let interval = null;
let elapsedTime = 0;
let startTime = 0;
let lapCount = 0;


window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

function formatTime(time) {
    let ms = Math.floor(time % 1000);
    let seconds = Math.floor(time / 1000) % 60;
    let minutes = Math.floor(time / 60000) % 60;
    let hours = Math.floor(time / 3600000);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(ms).padStart(3, "0")
    );
  };

// Start stopwatch
document.getElementById("start").onclick = function () {
    if (interval !== null) return;

    startTime = performance.now() - elapsedTime;

    interval = setInterval(function () {
        elapsedTime = performance.now() - startTime;
        display.textContent = formatTime(elapsedTime);
    }, 10);
};

// Pause stopwatch
document.getElementById("pause").onclick = function () {
    if (interval === null) return;

    clearInterval(interval);
    interval = null;
    elapsedTime = performance.now() - startTime;
    display.textContent = formatTime(elapsedTime);
};

// Reset stopwatch
document.getElementById("reset").onclick = function () {
    clearInterval(interval);

    interval = null;
    elapsedTime = 0;
    lapCount = 0;

    display.textContent = "00:00:00.000";
    laps.innerHTML = "";
};

// Record lap time
document.getElementById("lap").onclick = function () {
    if (interval === null) return;

    lapCount++;

    const currentTime = performance.now() - startTime;
    const li = document.createElement("li");

    li.textContent =
        "Lap " + lapCount + " : " + formatTime(currentTime);

    laps.appendChild(li);
};  