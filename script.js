const symbols = ["🍎", "🍊", "🍋", "🍇", "🍓", "🍑", "🥝", "🍒"];

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const pairsEl = document.getElementById("pairs");
const resetBtn = document.getElementById("reset");
const winEl = document.getElementById("win");
const winStatsEl = document.getElementById("win-stats");

let cards = [];
let flipped = [];
let moves = 0;
let matchedPairs = 0;
let lock = false;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createBoard() {
  board.innerHTML = "";
  cards = shuffle([...symbols, ...symbols]);
  flipped = [];
  moves = 0;
  matchedPairs = 0;
  lock = false;
  winEl.classList.add("hidden");
  updateStats();

  cards.forEach((symbol, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.index = index;
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-back"></div>
        <div class="card-face card-front">${symbol}</div>
      </div>
    `;
    card.addEventListener("click", () => flipCard(card, index));
    board.appendChild(card);
  });
}

function updateStats() {
  movesEl.textContent = moves;
  pairsEl.textContent = `${matchedPairs} / ${symbols.length}`;
}

function flipCard(card, index) {
  if (lock || card.classList.contains("flipped") || card.classList.contains("matched")) {
    return;
  }

  card.classList.add("flipped");
  flipped.push({ card, index, symbol: cards[index] });

  if (flipped.length === 2) {
    moves++;
    updateStats();
    checkMatch();
  }
}

function checkMatch() {
  lock = true;
  const [first, second] = flipped;

  if (first.symbol === second.symbol) {
    first.card.classList.add("matched");
    second.card.classList.add("matched");
    flipped = [];
    matchedPairs++;
    updateStats();
    lock = false;

    if (matchedPairs === symbols.length) {
      winEl.classList.remove("hidden");
      winStatsEl.textContent = `Completed in ${moves} moves`;
    }
  } else {
    setTimeout(() => {
      first.card.classList.remove("flipped");
      second.card.classList.remove("flipped");
      flipped = [];
      lock = false;
    }, 800);
  }
}

resetBtn.addEventListener("click", createBoard);

createBoard();
