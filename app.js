const textEl = document.getElementById("text");
const input = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accEl = document.getElementById("acc");
const leaderboardEl = document.getElementById("leaderboard");
const startBtn = document.getElementById("start");

const sampleText = "Typing speed tests are fun and improve your keyboard skills.";

let time = 60;
let timer = null;
let started = false;

startBtn.onclick = () => {
  reset();
  textEl.textContent = sampleText;
  input.disabled = false;
  input.focus();
  started = true;

  timer = setInterval(() => {
    time--;
    timeEl.textContent = time;

    if (time <= 0) finish();
  }, 1000);
};

input.addEventListener("input", () => {
  if (!started) return;

  const typed = input.value;
  const original = sampleText;

  let correct = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === original[i]) correct++;
  }

  const accuracy = Math.round((correct / typed.length) * 100) || 0;
  accEl.textContent = accuracy;

  const words = typed.length / 5;
  const wpm = Math.round(words / ((60 - time) / 60)) || 0;
  wpmEl.textContent = wpm;
});

function finish() {
  clearInterval(timer);
  input.disabled = true;

  const wpm = wpmEl.textContent;
  saveScore(wpm);
  renderLeaderboard();
}

function reset() {
  time = 60;
  timeEl.textContent = time;
  input.value = "";
  wpmEl.textContent = 0;
  accEl.textContent = 100;
}

function saveScore(score) {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  scores.push(score);
  scores.sort((a, b) => b - a);
  scores = scores.slice(0, 5);
  localStorage.setItem("scores", JSON.stringify(scores));
}

function renderLeaderboard() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  leaderboardEl.innerHTML = "";

  scores.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s + " WPM";
    leaderboardEl.appendChild(li);
  });
}

// init
renderLeaderboard();
input.disabled = true;