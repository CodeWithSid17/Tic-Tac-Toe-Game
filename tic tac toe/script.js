// Get all the required elements from HTML
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGame = document.querySelector("#new");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

// Keep track of player's turn: true = 0, false = X
let turn0 = true;

// All winning combinations
let winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// Function to reset the game
function resetGame() {
  turn0 = true; // start with 0
  enableBoxes(); // make boxes clickable again
  msgContainer.classList.add("hide"); // hide winner message
}

// When a box is clicked
boxes.forEach(function(box) {
  box.addEventListener("click", function() {
    if (turn0) {
      box.innerText = "0";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true; // stop clicking same box
    checkWinner(); // check if anyone has won
  });
});

// Function to enable all boxes (for new game)
function enableBoxes() {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].innerText = "";
    boxes[i].disabled = false;
  }
}

// Function to disable all boxes (after someone wins)
function disableBoxes() {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].disabled = true;
  }
}

// Function to show the winner
function showWinner(winner) {
  msg.innerText = "Congratulations, Winner is " + winner;
  msgContainer.classList.remove("hide"); // show winner message
  disableBoxes(); // stop further playing
}

// Function to check if anyone has won
function checkWinner() {
  for (let i = 0; i < winPatterns.length; i++) {
    let pattern = winPatterns[i];
    let val1 = boxes[pattern[0]].innerText;
    let val2 = boxes[pattern[1]].innerText;
    let val3 = boxes[pattern[2]].innerText;

    if (val1 !== "" && val2 !== "" && val3 !== "") {
      if (val1 === val2 && val2 === val3) {
        showWinner(val1); // show the winner (either 0 or X)
      }
    }
  }
}

// Reset game when clicking "New Game" or "Reset"
newGame.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
