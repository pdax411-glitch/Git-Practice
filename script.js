const navbar = document.getElementById("navbar");
const display = document.getElementById("display");
const laps = document.getElementById("laps");
const board = document.getElementById("board");
const statusText = document.getElementById("status");
const restart = document.getElementById("restart");
const mode = document.getElementById("mode");

let cells = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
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

function makeMove(index) {
    cells[index] = currentPlayer;

    const cell = board.children[index];
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.disabled = true;

    if (checkWinner()) {
        gameOver = true;
        statusText.textContent = `Player ${currentPlayer} Wins!`;
        return;
    }

    if (!cells.includes("")) {
        gameOver = true;
        statusText.textContent = "Game Draw!";
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
    for (const pattern of winningPatterns) {
        const [a, b, c] = pattern;

        if (
            cells[a] !== "" &&
            cells[a] === cells[b] &&
            cells[a] === cells[c]
        ) {
            pattern.forEach(index => {
                board.children[index].classList.add("winner");
            });

            return true;
        }
    }

    return false;
}

function aiMove() {
    const available = [];

    cells.forEach((value, index) => {
        if (value === "") available.push(index);
    });

    if (available.length === 0) return;

    const randomIndex = Math.floor(
        Math.random() * available.length
    );

    makeMove(available[randomIndex]);
}

function resetGame() {
    cells = Array(9).fill("");
    currentPlayer = "X";
    gameOver = false;
    statusText.textContent = "Player X's Turn";
    createBoard();
}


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

restart.addEventListener("click", resetGame);
mode.addEventListener("change", resetGame);

createBoard();