const artists = [
    { name: "LADY GAGA", pop: "Stefani Germanotta", debut: "2017 ^", gender: "FEMALE" },
    { name: "THE WEEKND", pop: "ABEL TESFAYE", debut: "2011 ^", gender: "MALE" },
    { name: "NIKI", pop: "NICOLE ZEFA", debut: "2017 ^", gender: "FEMALE" },
    { name: "BRUNO MARS", pop: "PETER HERNANDEZ", debut: "2010 ^", gender: "MALE" }
];

const maxAttempts = 10;
let currentArtist = null;
let attempts = 0;
let isGameOver = false;

// DOM Elements
const input = document.getElementById('user-guess');
const playBtn = document.getElementById('btn-play');
const modal = document.getElementById('game-modal');
const displayAttempts = document.getElementById('display-attempts');

function initGame() {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('lastPlayDate');
    let artistIndex;

    // Check if it's a new day
    if (savedDate !== today) {
        // Pick a consistent artist for today using the date as a seed
        artistIndex = Math.floor(Math.random() * artists.length);
        localStorage.setItem('lastPlayDate', today);
        localStorage.setItem('currentArtistIndex', artistIndex);
        localStorage.setItem('attempts', 0);
        localStorage.setItem('isGameOver', "false");
    } else {
        artistIndex = parseInt(localStorage.getItem('currentArtistIndex'));
        attempts = parseInt(localStorage.getItem('attempts'));
        isGameOver = localStorage.getItem('isGameOver') === "true";
    }

    currentArtist = artists[artistIndex];
    updateUI();

    if (isGameOver) {
        showResult("ALREADY PLAYED", "You have used your tries for today.");
        disableGame();
    }
}

function updateUI() {
    document.getElementById('val-pop').innerText = currentArtist.pop;
    document.getElementById('val-debut').innerText = currentArtist.debut;
    document.getElementById('val-gender').innerText = currentArtist.gender;
    displayAttempts.innerText = "ATTEMPTS " + attempts + "/" + maxAttempts;
}

function handleGuess() {
    if (isGameOver) return;

    const userValue = input.value.trim().toUpperCase();
    if (!userValue) return;

    attempts++;
    localStorage.setItem('attempts', attempts);
    displayAttempts.innerText = "ATTEMPTS " + attempts + "/" + maxAttempts;

    if (userValue === currentArtist.name) {
        endGame("CORRECT!", "You guessed " + currentArtist.name + "!");
    } else if (attempts >= maxAttempts) {
        endGame("GAME OVER", "The artist was " + currentArtist.name);
    } else {
        input.value = "";
        input.placeholder = "WRONG! TRY AGAIN...";
    }
}

function endGame(title, message) {
    isGameOver = true;
    localStorage.setItem('isGameOver', "true");
    showResult(title, message);
    disableGame();
}

function showResult(title, message) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-text').innerText = message;
    modal.style.display = "flex";
}

function disableGame() {
    input.disabled = true;
    playBtn.disabled = true;
    playBtn.style.opacity = "0.5";
}

// Events
playBtn.addEventListener('click', handleGuess);
input.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleGuess(); });

initGame();