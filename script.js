
const heading = document.querySelector(".content02 h1");

// Get original paragraph
const text = heading.textContent.trim();

// Separate every word
const words = text.split(/\s+/);

// Remove original text
heading.textContent = "";

// Create individual span for every word
words.forEach((word) => {
    const span = document.createElement("span");

    span.classList.add("word");
    span.textContent = word;

    heading.appendChild(span);

    // Preserve spaces between words
    heading.appendChild(document.createTextNode(" "));
});

// Get all individual words
const wordElements = heading.querySelectorAll(".word");

let currentIndex = 0;

// Highlight first word
wordElements[currentIndex].classList.add("active-word");

// Change highlighted word every 1.3 seconds
setInterval(() => {

    // Remove previous highlight
    wordElements[currentIndex].classList.remove("active-word");

    // Move to next word
    currentIndex = (currentIndex + 1) % wordElements.length;

    // Highlight next word
    wordElements[currentIndex].classList.add("active-word");

}, 600);
