const menu = document.getElementById('menu');
const choose = document.getElementById('choose');
const gameScreen = document.getElementById('game');
const boardEl = document.getElementById('board');
const status = document.getElementById('status');
const scoresEl = document.getElementById('scores');
const cells = document.querySelectorAll('.cell');

let playerSymbol = 'X';
let botSymbol = 'O';
let currentPlayer = 'X';
let gameBoard = Array(9).fill(null);
let gameActive = false;
let playerScore = 0;
let botScore = 0;

function showScreen(screen) {
  [menu, choose, gameScreen].forEach(s => s.classList.add('hidden'));
  screen.classList.remove('hidden');
  setTimeout(() => screen.style.transform = 'translateY(0)', 50);
}

document.getElementById('play').onclick = () => showScreen(choose);

document.getElementById('back').onclick = () => showScreen(menu);

document.getElementById('chooseX').onclick = () => startGame('X');
document.getElementById('chooseO').onclick = () => startGame('O');

function startGame(symbol) {
  playerSymbol = symbol;
  botSymbol = symbol === 'X' ? 'O' : 'X';
  currentPlayer = 'X';
  gameBoard = Array(9).fill(null);
  gameActive = true;
  playerScore = 0;
  botScore = 0;
  updateScores();

  cells.forEach(c => {
    c.textContent = '';
    c.classList.remove('x', 'o', 'win');
  });

  showScreen(gameScreen);

  updateStatus();
  if (currentPlayer === botSymbol) {
    setTimeout(botMove, 700);
  }
}

function updateScores() {
  scoresEl.textContent = `You: ${playerScore} – Bot: ${botScore}`;
}

function updateStatus() {
  if (!gameActive) return;
  if (currentPlayer === playerSymbol) {
    status.textContent = "Your turn";
  } else {
    status.textContent = "Bot thinking...";
  }
}

function handleClick(e) {
  if (!gameActive) return;
  if (currentPlayer !== playerSymbol) return;

  const index = Number(e.target.dataset.index);
  if (gameBoard[index] !== null) return;

  makeMove(index, playerSymbol);

  if (checkGameOver()) return;

  currentPlayer = botSymbol;
  updateStatus();
  setTimeout(botMove, 600 + Math.random() * 500);
}

function makeMove(index, symbol) {
  gameBoard[index] = symbol;
  cells[index].textContent = symbol;
  cells[index].classList.add(symbol.toLowerCase());

  const winCombo = checkWin(symbol);
  if (winCombo) {
    gameActive = false;
    status.textContent = symbol === playerSymbol ? "You win! 🎉" : "Bot wins 😔";
    winCombo.forEach(i => cells[i].classList.add('win'));
    if (symbol === playerSymbol) playerScore++;
    else botScore++;
    updateScores();
    return;
  }

  if (!gameBoard.includes(null)) {
    gameActive = false;
    status.textContent = "Draw";
    return;
  }
}

function checkWin(sym) {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  for (let combo of wins) {
    if (combo.every(i => gameBoard[i] === sym)) {
      return combo;
    }
  }
  return null;
}

function checkGameOver() {
  return checkWin(playerSymbol) || checkWin(botSymbol) || !gameBoard.includes(null);
}

function botMove() {
  if (!gameActive || currentPlayer !== botSymbol) return;

  let available = [];
  for (let i = 0; i < 9; i++) {
    if (gameBoard[i] === null) available.push(i);
  }

  for (let i of available) {
    gameBoard[i] = botSymbol;
    if (checkWin(botSymbol)) {
      gameBoard[i] = null;
      makeMove(i, botSymbol);
      currentPlayer = playerSymbol;
      updateStatus();
      return;
    }
    gameBoard[i] = null;
  }

  for (let i of available) {
    gameBoard[i] = playerSymbol;
    if (checkWin(playerSymbol)) {
      gameBoard[i] = null;
      makeMove(i, botSymbol);
      currentPlayer = playerSymbol;
      updateStatus();
      return;
    }
    gameBoard[i] = null;
  }

  if (available.includes(4)) {
    makeMove(4, botSymbol);
    currentPlayer = playerSymbol;
    updateStatus();
    return;
  }

  const randomIndex = available[Math.floor(Math.random() * available.length)];
  makeMove(randomIndex, botSymbol);
  currentPlayer = playerSymbol;
  updateStatus();
}

function resetRound() {
  gameBoard = Array(9).fill(null);
  gameActive = true;
  currentPlayer = 'X';

  cells.forEach(c => {
    c.textContent = '';
    c.classList.remove('x', 'o', 'win');
  });

  updateStatus();

  if (currentPlayer === botSymbol) {
    setTimeout(botMove, 700);
  }
}

document.getElementById('restart').onclick = resetRound;
document.getElementById('toMenu').onclick = () => showScreen(menu);

cells.forEach(cell => cell.addEventListener('click', handleClick));