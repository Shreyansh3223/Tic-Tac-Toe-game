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
const playerOLabel = document.querySelector(".playerOLabel");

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

// Handle Box Click Events
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameActive === false || box.innerText != "") {
      return;
    }

    if (gameMode === "pvc" && turnX === false) {
      return;
    }

    // Player X's Turn
    if (turnX == true) {
      box.innerText = "X";
      box.classList.add("xStyle");
      playerStatus.innerText = "Player O's Turn";
      turnX = false;

      // Player O's Turn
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

// Check for Winner or Draw
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    // Check Winning Combination
    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        playerStatus.innerText = "Game Over!";
        if(gameMode === "pvc"  && pos1Val === 'O') {
          result.innerText = "Computer Wins!";
        }
        else {
          result.innerText = `Player ${pos1Val} Wins!`;
        }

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

  // Check for Draw
  if ([...boxes].every((box) => box.innerText !== "")) {
    playerStatus.innerText = "Game Over!";
    result.innerText = "It's a Draw!";
    draw++;
    drawScore.innerText = draw;
    gameActive = false;
    return;
  }
};

// Restart Game Functionality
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

// New Game Functionality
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

// Game Mode Switching
userVsUserBtn.addEventListener("click", () => {
  if (gameMode === "pvp") {
    return;
  }
  gameMode = "pvp";
  userVsUserBtn.classList.add("hoverBtn");
  userVsCompBtn.classList.remove("hoverBtn");
  playerOLabel.innerText = "Player O";
  newGame();
});

userVsCompBtn.addEventListener("click", () => {
  if (gameMode === "pvc") {
    return;
  }
  gameMode = "pvc";
  userVsCompBtn.classList.add("hoverBtn");
  userVsUserBtn.classList.remove("hoverBtn");
  playerOLabel.innerText = "Computer";
  newGame();
});

// Computer Move Logic
const computerMove = () => {
  let emptyBoxes = [];
  let winningIndex = findWinningMove("O");
  if (winningIndex !== null) {
    let winningBox = boxes[winningIndex];
    winningBox.innerText = "O";
    winningBox.classList.add("oStyle");
    checkWinner();

    return;
  }

  let blockingIndex = findWinningMove("X");
  if (blockingIndex !== null) {
    let blockingBox = boxes[blockingIndex];
    blockingBox.innerText = "O";
    blockingBox.classList.add("oStyle");
    turnX = true;
    playerStatus.innerText = "Player X's Turn";
    checkWinner();
    return;
  }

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

// Random Computer Move
const randomChoice = (emptyBoxes) => {
  let randIdx = Math.floor(Math.random() * emptyBoxes.length);
  let randomBox = emptyBoxes[randIdx];
  randomBox.innerText = "O";
  randomBox.classList.add("oStyle");
  turnX = true;
  playerStatus.innerText = "Player X's Turn";
  checkWinner();
};

// Find Winning or Blocking Move
const findWinningMove = (player) => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val === player && pos2Val === player && pos3Val === "") {
      return pattern[2];
    }

    if (pos1Val === player && pos2Val === "" && pos3Val === player) {
      return pattern[1];
    }

    if (pos1Val === "" && pos2Val === player && pos3Val === player) {
      return pattern[0];
    }
  }

  return null;
};
