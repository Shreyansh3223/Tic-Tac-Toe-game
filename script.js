const boxes = document.querySelectorAll(".box");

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

let turnO = true;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(box.innerText != "") {
            return;
        }
        if(turnO == true) {
            box.innerText = "X";
            box.classList.add("xStyle");
            turnO = false;
        }
        else {
            box.innerText = "O";
            box.classList.add("oStyle");
            turnO = true;
        }
    })
})