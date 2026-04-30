const themeBtn = document.getElementById("themeBtn");
const quoteBtn = document.getElementById("quoteBtn");
const quote = document.getElementById("quote");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

const quotes = [
  "Code is like humor. When you have to explain it, it’s bad.",
  "First solve the problem, then write the code.",
  "Experience is the name everyone gives to their mistakes.",
  "JavaScript: turning coffee into websites."
];

quoteBtn.addEventListener("click", () => {
  const random = Math.floor(Math.random() * quotes.length);
  quote.textContent = quotes[random];
});