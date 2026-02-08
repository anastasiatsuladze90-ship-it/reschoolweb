const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
let score = 0;
let time = 30;
let currentLetter = "";
let timerInterval;

const letterDiv = document.getElementById("letter");
const scoreDiv = document.getElementById("score");
const timerDiv = document.getElementById("timer");
const startBtn = document.getElementById("start");

function randomLetter() {
  const index = Math.floor(Math.random() * letters.length);
  currentLetter = letters[index];
  letterDiv.textContent = currentLetter;
}

function updateScore(correct) {
  if (correct) {
    score++;
    document.body.className = "correct";
  } else {
    score--;
    document.body.className = "wrong";
  }
  scoreDiv.textContent = "Score: " + score;
  setTimeout(() => document.body.className = "", 600);
}

function startGame() {
  score = 0;
  time = 60;
  scoreDiv.textContent = "Score: 0";
  timerDiv.textContent = "Time: 60s";
  randomLetter();

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    time--;
    timerDiv.textContent = "Time: " + time + "s";
    if (time <= 0) {
      clearInterval(timerInterval);
      letterDiv.textContent = "Good Job!";
    }
  }, 1000);
}

document.addEventListener("keydown", (e) => {
  if (time > 0 && currentLetter) {
    if (e.key.toUpperCase() === currentLetter) {
      updateScore(true);
      randomLetter();
    } else {
      updateScore(false);
    }
  }
});

startBtn.addEventListener("click", startGame);

