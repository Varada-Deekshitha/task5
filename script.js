// script.js

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

const winningConditions = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];

function handleCellClick(e) {

    const clickedCell = e.target;
    const index = clickedCell.getAttribute("data-index");

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;

    clickedCell.textContent = currentPlayer;

    clickedCell.classList.add(currentPlayer.toLowerCase());

    checkWinner();

}

function checkWinner() {

    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {

        const condition = winningConditions[i];

        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        if (a === "" || b === "" || c === "") {
            continue;
        }

        if (a === b && b === c) {
            roundWon = true;
            break;
        }

    }

    if (roundWon) {

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;

    }

    if (!board.includes("")) {

        statusText.textContent = "🤝 Match Draw!";
        gameActive = false;
        return;

    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer} Turn`;

}

function restartGame() {

    currentPlayer = "X";
    gameActive = true;

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    statusText.textContent = "Player X Turn";

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("x");
        cell.classList.remove("o");

    });

}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);