// ==============================
// Get HTML Elements
// ==============================

const playerInputs = document.getElementById("player-inputs");
const addPlayerBtn = document.getElementById("add-player-btn");
const startGameBtn = document.getElementById("start-game-btn");

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");

const playersContainer = document.getElementById("players-container");

const currentTurn = document.querySelector("#current-turn span");

const diceBox = document.getElementById("dice-box");
const rollBtn = document.getElementById("roll-btn");

const message = document.getElementById("message");

const winnerPopup = document.getElementById("winner-popup");
const winnerName = document.getElementById("winner-name");
const winnerScore = document.getElementById("winner-score");
const playAgainBtn = document.getElementById("play-again-btn");


// ==============================
// Variables
// ==============================

let playerCount = 2;

let players = [];

let currentPlayerIndex = 0;

const winningScore = 50;


// ==============================
// Add Player
// ==============================

addPlayerBtn.addEventListener("click", function () {

    playerCount++;

    const input = document.createElement("input");

    input.type = "text";

    input.placeholder = `Player ${playerCount} Name`;

    input.className = "player-input";

    playerInputs.appendChild(input);

});


// ==============================
// Start Game
// ==============================

startGameBtn.addEventListener("click", function () {

    const inputs = document.querySelectorAll(".player-input");

    players = [];

    playersContainer.innerHTML = "";

    inputs.forEach(function (input, index) {

        let playerName = input.value.trim();

        if (playerName == "") {

            playerName = `Player ${index + 1}`;

        }

        players.push({

            name: playerName,

            total: 0,

            turns: 0,

            highest: 0,

            lowest: 6

        });

    });

    startScreen.style.display = "none";

    gameScreen.style.display = "block";

    createPlayerCards();

    updateTurn();

});


// ==============================
// Create Player Cards
// ==============================

function createPlayerCards() {

    playersContainer.innerHTML = "";

    players.forEach(function (player, index) {

        playersContainer.innerHTML += `

        <div class="player-card" id="player-${index}">

            <h3>${player.name}</h3>

            <p><strong>Total:</strong> <span class="total">0</span></p>

            <p><strong>Average:</strong> <span class="average">0.00</span></p>

            <p><strong>Highest:</strong> <span class="highest">0</span></p>

            <p><strong>Lowest:</strong> <span class="lowest">0</span></p>

        </div>

        `;

    });

}


// ==============================
// Roll Dice
// ==============================

rollBtn.addEventListener("click", function () {

    // Generate random number from 1 to 6
    let dice = Math.floor(Math.random() * 6) + 1;

    diceBox.innerHTML = dice;

    diceBox.classList.remove("roll-animation");
    void diceBox.offsetWidth;
    diceBox.classList.add("roll-animation");

    let player = players[currentPlayerIndex];

    player.turns++;

    // Double Rule
    if (dice === 6) {

        player.total += dice * 2;

        message.innerHTML = "🔥 Double Score! +12";

        message.style.color = "yellow";

    } else {

        player.total += dice;

        message.innerHTML = "";

    }

    // Highest Roll
    if (dice > player.highest) {

        player.highest = dice;

    }

    // Lowest Roll
    if (dice < player.lowest) {

        player.lowest = dice;

    }

    updateCards();

    // Check Winner
    if (player.total >= winningScore) {

        showWinner(player);

        return;

    }

    // Next Player
    currentPlayerIndex++;

    if (currentPlayerIndex >= players.length) {

        currentPlayerIndex = 0;

    }

    updateTurn();

});


// ==============================
// Update Cards
// ==============================

function updateCards() {

    players.forEach(function (player, index) {

        const card = document.getElementById(`player-${index}`);

        card.querySelector(".total").innerHTML = player.total;

        card.querySelector(".average").innerHTML =
            (player.total / player.turns).toFixed(2);

        card.querySelector(".highest").innerHTML = player.highest;

        card.querySelector(".lowest").innerHTML = player.lowest;

    });

}


// ==============================
// Current Turn
// ==============================

function updateTurn() {

    currentTurn.innerHTML = players[currentPlayerIndex].name;

    document.querySelectorAll(".player-card").forEach(function (card) {

        card.classList.remove("active-player");

    });

    document
        .getElementById(`player-${currentPlayerIndex}`)
        .classList.add("active-player");

}


// ==============================
// Winner
// ==============================

function showWinner(player) {

    winnerPopup.style.display = "flex";

    winnerName.innerHTML = `🏆 ${player.name} Wins!`;

    winnerScore.innerHTML = `Score : ${player.total}`;

}


// ==============================
// Play Again
// ==============================

playAgainBtn.addEventListener("click", function () {

    location.reload();

});