
// Select all boxes
let boxes = document.querySelectorAll(".box");

// Select buttons
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");

// Select message elements
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

// Select status
let status = document.querySelector("#status");

// Select winner sound
let winnerSound = document.querySelector("#winnerSound");
//click sound
let clickSound = new Audio("../audio/2nd.mp3");
let icon = document.querySelector("#icon");

// Game variables
let gameOver = false;
let player = "X";
let computer = "O";

// Winning patterns
let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Player move
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        clickSound.volume = 0.3;
        clickSound.currentTime = 0;
        clickSound.play();

        if (box.innerText !== "" || gameOver) {
            return;
        }

        // Player X move
        box.innerText = player;
        box.disabled = true;

        if (checkWinner()) return;
        if (checkDraw()) return;

        status.innerText = "Computer's turn (O)";

        // Computer AI move
        setTimeout(() => {
            computerMove();
        }, 2000);

    });

});

// Computer AI
function computerMove() {

    if (gameOver) return;

    let bestMove = findBestMove();

    if (bestMove === -1) return;

    clickSound.currentTime = 0;
    clickSound.play();

    boxes[bestMove].innerText = computer;
    boxes[bestMove].disabled = true;

    if (checkWinner()) return;
    if (checkDraw()) return;

    status.innerText = "Your turn (X)";

}

// Find best move
function findBestMove() {

    // 1. Check computer winning move
    for (let pattern of winPatterns) {

        let move = getWinningMove(pattern, computer);

        if (move !== -1) {
            return move;
        }

    }

    // 2. Block player winning move
    for (let pattern of winPatterns) {

        let move = getWinningMove(pattern, player);

        if (move !== -1) {
            return move;
        }

    }

    // 3. Take center
    if (boxes[4].innerText === "") {
        return 4;
    }

    // 4. Take corner
    let corners = [0, 2, 6, 8];

    let emptyCorners = corners.filter(index => {
        return boxes[index].innerText === "";
    });

    if (emptyCorners.length > 0) {
        return emptyCorners[
            Math.floor(Math.random() * emptyCorners.length)
        ];
    }

    // 5. Take any remaining empty box
    let emptyBoxes = [];

    boxes.forEach((box, index) => {


        if (box.innerText === "") {
            emptyBoxes.push(index);
        }

    });

    if (emptyBoxes.length > 0) {
        return emptyBoxes[
            Math.floor(Math.random() * emptyBoxes.length)
        ];
    }

    return -1;

}

// Find winning opportunity
function getWinningMove(pattern, symbol) {

    let values = pattern.map(index => boxes[index].innerText);

    let count = values.filter(value => value === symbol).length;

    let emptyCount = values.filter(value => value === "").length;

    if (count === 2 && emptyCount === 1) {

        return pattern[values.indexOf("")];

    }

    return -1;

}

// Check winner
function checkWinner() {

    for (let pattern of winPatterns) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (
            pos1 !== "" &&
            pos1 === pos2 &&
            pos2 === pos3
        ) {

            showWinner(pos1);
            return true;

        }

    }

    return false;

}

// Show winner
function showWinner(winner) {

    gameOver = true;

    msg.innerText = winner === player
        ? "Congratulations! You Win 🎉"
        : "Computer Wins! 🤖";

    icon.classList.remove("hide");

    msgContainer.classList.remove("hide");

    if (winnerSound) {

        winnerSound.currentTime = 0;
        winnerSound.play().catch(() => {});

    }

}

// Check draw
function checkDraw() {

    let isDraw = [...boxes].every(box => {
        return box.innerText !== "";
    });

    if (isDraw) {

        gameOver = true;

        msg.innerText = "It's  Draw! 🤝";
        icon.classList.add("hide");

        msgContainer.classList.remove("hide");

        return true;

    }

    return false;

}

// Reset game
function resetGame() {

    boxes.forEach(box => {

        box.innerText = "";
        box.disabled = false;

    });

    gameOver = false;

    msgContainer.classList.add("hide");

    status.innerText = "Your turn (X)";

    if (winnerSound) {

        winnerSound.pause();
        winnerSound.currentTime = 0;

    }

}

// Reset button
resetBtn.addEventListener("click", resetGame);

// New game button
newBtn.addEventListener("click", resetGame);
