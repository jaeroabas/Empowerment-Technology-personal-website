// 1️⃣ Quotes Array
const quotes = [
  // Seneca
  { text: "We suffer more often in imagination than in reality.", author: "Seneca" },
  { text: "Luck is what happens when preparation meets opportunity.", author: "Seneca" },
  { text: "As long as you live, keep learning how to live.", author: "Seneca" },
  { text: "It is not the man who has too little, but the man who craves more, that is poor.", author: "Seneca" },

  // Marcus Aurelius
  { text: "You have power over your mind — not outside events.", author: "Marcus Aurelius" },
  { text: "If it is not right, do not do it; if it is not true, do not say it.", author: "Marcus Aurelius" },
  { text: "The impediment to action advances action.", author: "Marcus Aurelius" },
  { text: "Waste no more time arguing what a good man should be. Be one.", author: "Marcus Aurelius" },

  // Epictetus
  { text: "It’s not what happens to you, but how you react to it that matters.", author: "Epictetus" },
  { text: "First say to yourself what you would be; then do what you have to do.", author: "Epictetus" },
  { text: "Freedom is the only worthy goal in life.", author: "Epictetus" },

  // Musashi
  { text: "You must understand that there is more than one path to the top of the mountain.", author: "Miyamoto Musashi" },
  { text: "Do nothing which is of no use.", author: "Miyamoto Musashi" },
  { text: "Perceive that which cannot be seen with the eye.", author: "Miyamoto Musashi" },

  // Zeno
  { text: "Man conquers the world by conquering himself.", author: "Zeno of Citium" },

  // Aristotle
  { text: "We are what we repeatedly do. Excellence, then, is not an act but a habit.", author: "Aristotle" }
];

// 2️⃣ Daily Quote (changes once per day)
const today = new Date().toDateString();
const saved = localStorage.getItem("quoteDate");

let quote;
if (saved !== today) {
  quote = quotes[Math.floor(Math.random() * quotes.length)];
  localStorage.setItem("dailyQuote", JSON.stringify(quote));
  localStorage.setItem("quoteDate", today);
} else {
  quote = JSON.parse(localStorage.getItem("dailyQuote"));
}

if (document.getElementById("quote")) {
  document.getElementById("quote").textContent = `"${quote.text}"`;
  document.getElementById("author").textContent = `— ${quote.author}`;
}

// 3️⃣ Fade-in on scroll
const faders = document.querySelectorAll('.fade');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // only fade once
    }
  });
}, { threshold: 0.2 });

faders.forEach(fade => observer.observe(fade));

// 4️⃣ Dark/Light Mode Toggle
const toggle = document.getElementById("themeToggle");
if (toggle) {
  toggle.onclick = () => document.body.classList.toggle("light");
}