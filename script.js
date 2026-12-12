const boxes = document.querySelectorAll(".box");
const playerStatus = document.querySelector(".status");
const result = document.querySelector(".result");
const restartBtn = document.querySelector(".restart-btn");
const playerXScore = document.querySelector(".playerX");
const drawScore = document.querySelector(".draw");
const playerOScore = document.querySelector(".playerO");
const newGameBtn = document.querySelector(".newGame-btn");
const userVsUserBtn = document.querySelector(".userVsUserBtn");
const userVsCompBtn = document.querySelector(".userVsCompBtn");

let turnX = true;
let gameActive = true;
let scoreX = 0;
let draw = 0;
let scoreO = 0;
let gameMode = "pvp";
let computerTimer = null;

let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// All Boxes add click event
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameActive === false || box.innerText != "") {
      return;
    }

    if (gameMode === "pvc" && turnX === false) {
      return;
    }

    // Turn -> X
    if (turnX == true) {
      box.innerText = "X";
      box.classList.add("xStyle");
      playerStatus.innerText = "Player O's Turn";
      turnX = false;

      // Turn -> O
    } else {
      box.innerText = "O";
      box.classList.add("oStyle");
      playerStatus.innerText = "Player X's Turn";
      turnX = true;
    }

    checkWinner();

    if (gameMode === "pvc" && turnX === false && gameActive === true) {
      computerTimer = setTimeout(computerMove, 500);
    }
  });
});

// Check Winner function
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    // Got the winner
    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        playerStatus.innerText = "Game Over!";
        result.innerText = `Player ${pos1Val} Wins!`;

        if (pos1Val === "X") {
          scoreX++;
          playerXScore.innerText = scoreX;
        } else {
          scoreO++;
          playerOScore.innerText = scoreO;
        }

        gameActive = false;

        pattern.forEach((index) => {
          boxes[index].classList.add("winner");
        });
        return;
      }
    }
  }

  // Game Draw
  if ([...boxes].every((box) => box.innerText !== "")) {
    playerStatus.innerText = "Game Over!";
    result.innerText = "It's a Draw!";
    draw++;
    drawScore.innerText = draw;
    gameActive = false;
    return;
  }
};

// Restart Game functionality
const restartBoard = () => {
  for (let box of boxes) {
    box.innerText = "";
    box.classList.remove("xStyle", "oStyle", "winner");
  }

  turnX = true;
  gameActive = true;
  playerStatus.innerText = "Player X's Turn";
  result.innerText = "";

  clearTimeout(computerTimer);
  computerTimer = null;
};

restartBtn.addEventListener("click", restartBoard);

// New game functionality
const newGame = () => {
  restartBoard();
  scoreX = 0;
  draw = 0;
  scoreO = 0;

  playerXScore.innerText = scoreX;
  drawScore.innerText = draw;
  playerOScore.innerText = scoreO;
};

newGameBtn.addEventListener("click", newGame);

// Mode switching functionality
userVsUserBtn.addEventListener("click", () => {
  if (gameMode === "pvp") {
    return;
  }
  gameMode = "pvp";
  userVsUserBtn.classList.add("hoverBtn");
  userVsCompBtn.classList.remove("hoverBtn");
  newGame();
});

userVsCompBtn.addEventListener("click", () => {
  if (gameMode === "pvc") {
    return;
  }
  gameMode = "pvc";
  userVsCompBtn.classList.add("hoverBtn");
  userVsUserBtn.classList.remove("hoverBtn");
  newGame();
});

// Computer move functionality
const computerMove = () => {
  let emptyBoxes = [];
  for (let box of boxes) {
    if (box.innerText === "") {
      emptyBoxes.push(box);
    }
  }
  if (emptyBoxes.length === 0) {
    return;
  }

  randomChoice(emptyBoxes);
};

// Random Computer Choice
const randomChoice = (emptyBoxes) => {
  let randIdx = Math.floor(Math.random() * emptyBoxes.length);
  let randomBox = emptyBoxes[randIdx];
  randomBox.innerText = "O";
  randomBox.classList.add("oStyle");
  turnX = true;
  playerStatus.innerText = "Player X's Turn";
  checkWinner();
};
