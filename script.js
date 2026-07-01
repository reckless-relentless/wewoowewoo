const startBtn = document.getElementById("startBtn");
const startPage = document.getElementById("startPage");
const birthdayPage = document.getElementById("birthdayPage");
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

startBtn.addEventListener("click", () => {
  bgm.play().catch(() => {});

  startPage.classList.add("fade-out");

  setTimeout(() => {
    startPage.style.display = "none";
    birthdayPage.classList.remove("hidden-page");

    setTimeout(() => {
      birthdayPage.classList.add("show-page");
      launchConfetti();
    }, 50);
  }, 800);
});

musicBtn.addEventListener("click", () => {
  if (bgm.paused) {
    bgm.play();
    musicBtn.textContent = "Pause Music ⏸";
  } else {
    bgm.pause();
    musicBtn.textContent = "Play Music ▶";
  }
});

const memories = [
  "Memory status: 2%. Confidence: 100%.",
  "She forgot the plan but still became the leader.",
  "One more game at 11 PM became midnight. Classic.",
  "Goldfish mode activated. Please wait... wait for what?",
  "She does not know though, but she is always right.",
  "Memory missing. Cuteness detected instead."
];

function memoryGame() {
  const text = document.getElementById("memoryText");
  text.textContent = memories[Math.floor(Math.random() * memories.length)];
}

function showSurprise() {
  const box = document.getElementById("surpriseBox");
  box.classList.remove("hidden");
  launchConfetti();
}

function launchConfetti() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("span");
    confetti.textContent = ["🎉", "✨", "🎂", "💖", "🎮", "🐠"][Math.floor(Math.random() * 6)];
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-30px";
    confetti.style.fontSize = Math.random() * 18 + 18 + "px";
    confetti.style.zIndex = "999";
    confetti.style.pointerEvents = "none";
    document.body.appendChild(confetti);

    let y = -30;
    const fall = setInterval(() => {
      y += 5;
      confetti.style.top = y + "px";
      if (y > window.innerHeight) {
        clearInterval(fall);
        confetti.remove();
      }
    }, 16);
  }
}
