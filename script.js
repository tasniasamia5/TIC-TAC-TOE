const cells = document.querySelectorAll(".cell");
const turnText = document.getElementById("turnText");
const turnDot = document.getElementById("turnIndicator");
const restartBtn = document.getElementById("restart");
const modeBtn = document.getElementById("mode");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const celebrate = document.getElementById("celebrate");
const celebrateText = document.getElementById("celebrateText");

const moveSound = new Audio('sound/click.wav'); 
const winSound = new Audio('sound/win.wav'); 
const drawSound = new Audio('sound/lose.wav'); 

let board = ["","","","","","","","",""];
let current = "X";
let active = true;
let vsAI = true;
let xScore = 0;
let oScore = 0;

const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach((cell, i) => {
    cell.addEventListener("click", () => {
        if (!active || board[i]) return;
        if (vsAI && current === "O") return;

        makeMove(i, current);

        if (active && vsAI) setTimeout(aiMove, 300);
    });
});

function makeMove(i, player) {
    board[i] = player;
    cells[i].textContent = player;
    cells[i].classList.add(player.toLowerCase());

    moveSound.currentTime = 0;
    moveSound.play();

    if (checkWin(player)) return;

    current = current === "X" ? "O" : "X";
    updateTurn();
}

function aiMove() {
    if (!active) return;

    const move =
        findMove("O") ??
        findMove("X") ??
        (board[4] === "" ? 4 : board.findIndex(v => v === ""));

    makeMove(move, "O");
}

function findMove(p) {
    for (let w of wins) {
        const [a,b,c] = w;
        const line = [board[a], board[b], board[c]];
        if (line.filter(v=>v===p).length===2 && line.includes("")) return w[line.indexOf("")];
    }
    return null;
}

function checkWin(player) {
    for (let w of wins) {
        const [a,b,c] = w;
        if (board[a]===player && board[b]===player && board[c]===player) {
            [a,b,c].forEach(i => cells[i].classList.add("win", player.toLowerCase()));
            active = false;

            if (player==="X") scoreX.textContent = ++xScore;
            else scoreO.textContent = ++oScore;

            winSound.play();
            showCelebration(player);
            return true;
        }
    }

    if (!board.includes("")) {
        active = false;
        drawSound.play();
        showDraw();
    }
    return false;
}

function showCelebration(player) {
    celebrate.className = `celebrate show ${player.toLowerCase()}`;
    celebrateText.textContent = `${player} Wins 🎉`;
    setTimeout(()=>celebrate.classList.remove("show"), 1800);
}

function showDraw() {
    celebrate.className = "celebrate show draw";
    celebrateText.textContent = "Game Draw! Please try again";
    setTimeout(()=>celebrate.classList.remove("show"), 1800);
}

function updateTurn() {
    turnText.textContent = `${current} Turn`;
    turnDot.className = `dot ${current.toLowerCase()}`;
}

restartBtn.addEventListener("click", resetGame);

function resetGame() {
    board = ["","","","","","","","",""];
    active = true;
    current = "X";
    updateTurn();
    celebrate.classList.remove("show");

    cells.forEach(c=>{
        c.textContent="";
        c.className="cell";
    });
}

modeBtn.addEventListener("click", () => {
    vsAI = !vsAI;
    modeBtn.textContent = vsAI ? "Vs Computer" : "2 Player";
    resetGame();
});