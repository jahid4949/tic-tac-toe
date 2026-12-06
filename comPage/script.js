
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

// Game variables
let turnO = false;
let gameOver = false;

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

        if (box.innerText !== "" || gameOver) {
            return;
        }

        // Player X
        box.innerText = "X";
        box.disabled = true;

        if (checkWinner()) {
            return;
        }

        if (checkDraw()) {
            return;
        }

        status.innerText = "Computer's turn (O)";

        // Computer move
        turnO = true;

        setTimeout(() => {
            computerMove();
        }, 1000);

    });

});

// Computer move
function computerMove() {

    if (gameOver) return;

    let emptyBoxes = [];

    boxes.forEach((box, index) => {

        if (box.innerText === "") {
            emptyBoxes.push(index);
        }

    });

    if (emptyBoxes.length === 0) return;

    let randomIndex = Math.floor(Math.random() * emptyBoxes.length);

    let computerChoice = emptyBoxes[randomIndex];

    boxes[computerChoice].innerText = "O";
    boxes[computerChoice].disabled = true;

    turnO = false;

    if (checkWinner()) {
        return;
    }

    if (checkDraw()) {
        return;
    }

    status.innerText = "Your turn (X)";

}

// Check winner
function checkWinner() {

    for (let pattern of winPatterns) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {

            showWinner(pos1);

            return true;
        }

    }

    return false;

}

// Show winner
function showWinner(winner) {

    gameOver = true;

    msg.innerText = winner === "X"
        ? "Congratulations! You Win 🎉"
        : "Computer Wins! 🤖";
        

    msgContainer.classList.remove("hide");

    if (winnerSound) {
        winnerSound.currentTime = 0;
        winnerSound.play().catch(() => {});
    }

}

// Check draw
function checkDraw() {

    let isDraw = [...boxes].every(box => box.innerText !== "");

    if (isDraw) {

        gameOver = true;

        msg.innerText = "It's a Draw! 🤝";

        msgContainer.classList.remove("hide");

        return true;
    }

    return false;

}

// Reset game
function resetGame() {

    boxes.forEach((box) => {

        box.innerText = "";
        box.disabled = false;


    });

    gameOver = false;
    turnO = false;

    msgContainer.classList.add("hide");

    status.innerText = "Your turn (X)";

}

// Reset button
resetBtn.addEventListener("click", resetGame);

// New game button
newBtn.addEventListener("click", resetGame);
