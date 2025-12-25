// ------------------ QUOTE STORAGE ------------------
// Load saved quotes if they exist, or use defaults
let quotes = JSON.parse(localStorage.getItem("quotes")) || [
  { text: "Start where you are. Use what you have. Do what you can.", category: "Motivation" },
  { text: "Learning to code is learning to create.", category: "Tech" }
];

// Save quotes to localStorage
function saveQuotes() {
  localStorage.setItem("quotes", JSON.stringify(quotes));
}

// ------------------ SHOW RANDOM QUOTE ------------------
function showRandomQuote() {
  if (quotes.length === 0) {
    alert("No quotes available!");
    return;
  }

  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];

  const quoteDisplay = document.getElementById("quoteDisplay");
  quoteDisplay.innerHTML = `<p>"${randomQuote.text}"</p><strong>— ${randomQuote.category}</strong>`;
}

// Link the button to show random quote
document.getElementById("newQuote").addEventListener("click", showRandomQuote);


// ------------------ ADD NEW QUOTE ------------------
function addQuote() {
  const text = document.getElementById("newQuoteText").value.trim();
  const category = document.getElementById("newQuoteCategory").value.trim();

  if (text === "" || category === "") {
    alert("Please enter both quote and category");
    return;
  }

  quotes.push({ text, category });
  saveQuotes(); // Save to localStorage

  // Clear input fields
  document.getElementById("newQuoteText").value = "";
  document.getElementById("newQuoteCategory").value = "";

  alert("Quote added successfully!");
}

// ------------------ EXPORT QUOTES ------------------
function exportQuotes() {
  if (!quotes || quotes.length === 0) {
    alert("No quotes to export!");
    return;
  }

  const jsonData = JSON.stringify(quotes, null, 2); // Convert array to JSON
  const blob = new Blob([jsonData], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "quotes.json"; // File name
  link.click();

  URL.revokeObjectURL(url); // Free memory
}

// ------------------ IMPORT QUOTES ------------------
function importQuotes(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedQuotes = JSON.parse(e.target.result);
      quotes.push(...importedQuotes);
      saveQuotes();
      alert("Quotes imported successfully!");
    } catch (error) {
      alert("Invalid JSON file!");
    }
  };

  reader.readAsText(file);
}

