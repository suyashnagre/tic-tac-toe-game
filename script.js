
const cells = [...document.querySelectorAll(".cell")];
const statusText = document.getElementById("status");
const statusPanel = document.querySelector(".status-panel");
const resetButton = document.getElementById("reset-button");

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

function updateStatus(message) {
  statusText.textContent = message;
  statusPanel.classList.toggle("o-turn", currentPlayer === "O" && gameActive);
}

function getWinningLine() {
  return winningLines.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

function playTurn(cell) {
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-label", `Cell marked ${currentPlayer}`);

  const winningLine = getWinningLine();
  if (winningLine) {
    gameActive = false;
    winningLine.forEach((winningIndex) => {
      cells[winningIndex].classList.add("winner");
    });
    cells.forEach((item) => {
      item.disabled = true;
    });
    updateStatus(`Player ${currentPlayer} wins!`);
    return;
  }

  if (board.every(Boolean)) {
    gameActive = false;
    cells.forEach((item) => {
      item.disabled = true;
    });
    updateStatus("It's a draw!");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;

  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "winner");
    cell.setAttribute("aria-label", [
      "Top left cell",
      "Top middle cell",
      "Top right cell",
      "Middle left cell",
      "Center cell",
      "Middle right cell",
      "Bottom left cell",
      "Bottom middle cell",
      "Bottom right cell",
    ][index]);
  });

  updateStatus("Player X's turn");
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => playTurn(cell));
});

resetButton.addEventListener("click", resetGame);
