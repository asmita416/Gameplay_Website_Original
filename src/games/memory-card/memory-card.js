const board = document.getElementById("gameBoard");
let cards = ["🍎","🍎","🍌","🍌","🍇","🍇","🍉","🍉"];
let firstCard = null;
let secondCard = null;
let lockBoard = false;

function startGame() {
  board.innerHTML = "";
  firstCard = null;
  secondCard = null;
  lockBoard = false;

  // shuffle cards
  cards.sort(() => Math.random() - 0.5);

  // create cards
  cards.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.innerText = "?";
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard || this.classList.contains("flipped")) return;

  this.classList.add("flipped");
  this.innerText = this.dataset.symbol;

  if (!firstCard) {
    firstCard = this;
  } else {
    secondCard = this;
    checkMatch();
  }
}

function checkMatch() {
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    firstCard = null;
    secondCard = null;
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard.innerText = "?";
      secondCard.innerText = "?";
      firstCard = null;
      secondCard = null;
      lockBoard = false;
    }, 800);
  }
}

// start the game on page load
startGame();