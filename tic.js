let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let winnerSound = document.querySelector("#winnerSound");
let gameMusic = document.querySelector("#gamemusic");
let clickSound = new Audio("audio/2nd.mp3");
let icon = document.querySelector("#icon");


let turno = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turno = true;
    enableBoxes();
    msgContainer.classList.add("hide");

    gameMusic.volume = 0.2;
    gameMusic.currentTime = 0;
    gameMusic.play();

}

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        clickSound.volume = 0.3;
        clickSound.currentTime = 0;
        clickSound.play();

        if(turno) {
            box.innerText = "O";
            turno = false;
        }
        else {
            box.innerText = "X";
            turno = true;
        }
        box.disabled = true;
        checkWinner();

        if (!msgContainer.classList.contains("hide")) {
            return;
        }

        gameMusic.play();
    })
})

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText ="";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations, winner is ${winner}`;
    icon.classList.remove("hide");
    msgContainer.classList.remove("hide");
    disableBoxes ();
    gameMusic.pause();
    winnerSound.currentTime = 0;
    winnerSound.play();
}

const checkDraw = () => {
    let isDraw = true;

    for(let box of boxes) {
        if(box.innerText === "") {
            isDraw = false;
            break;
        }
    }
    if(isDraw) {
        msg.innerText = "Game is Draw !";
        icon.classList.add("hide");
        msgContainer.classList.remove("hide");
        disableBoxes();
        gameMusic.pause();
    }
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                // console.log ("Winner",pos1Val);
                showWinner(pos1Val);
                return;
            }
        }
    }
    checkDraw();
};
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);