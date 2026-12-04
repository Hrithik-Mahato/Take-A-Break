const heading = document.querySelector(".content02 h1");
const togglePlayBtn = document.getElementById("togglePlayBtn");
const restartBtn = document.getElementById("restartBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");

// 1. Wrap words in spans while preserving line breaks & spaces
const text = heading.textContent.trim();
const tokens = text.split(/(\s+)/); // Keeps spaces and newlines intact

heading.textContent = "";

tokens.forEach((token) => {
    if (!token) return;

    if (/^\s+$/.test(token)) {
        // Keep exact whitespace / newlines
        heading.appendChild(document.createTextNode(token));
    } else {
        const span = document.createElement("span");
        span.classList.add("word");
        span.textContent = token;
        heading.appendChild(span);
    }
});

const wordElements = heading.querySelectorAll(".word");
let currentIndex = 0;
let isPlaying = true;
let timerId = null;
const intervalMs = 600; // Highlight speed in milliseconds

function setActiveWord(index) {
    wordElements[currentIndex].classList.remove("active-word");
    currentIndex = index;
    wordElements[currentIndex].classList.add("active-word");
}

function startHighlighter() {
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
        const nextIndex = (currentIndex + 1) % wordElements.length;
        setActiveWord(nextIndex);
    }, intervalMs);
    isPlaying = true;
    togglePlayBtn.textContent = "⏸ Pause";
}

function pauseHighlighter() {
    clearInterval(timerId);
    timerId = null;
    isPlaying = false;
    togglePlayBtn.textContent = "▶ Resume";
}

// Initialize first word and start
if (wordElements.length > 0) {
    wordElements[0].classList.add("active-word");
    startHighlighter();
}

// Pause / Resume button
togglePlayBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseHighlighter();
    } else {
        startHighlighter();
    }
});

// Restart button
restartBtn.addEventListener("click", () => {
    setActiveWord(0);
    if (!isPlaying) {
        startHighlighter();
    }
});

// Optional: Click any word to jump highlight directly to it
wordElements.forEach((wordEl, index) => {
    wordEl.addEventListener("click", () => {
        setActiveWord(index);
    });
});

// Dark Mode Toggle (with saved preference)
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggleBtn.textContent = "☀️ Light Mode";
}

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});