// CMPM 121 Smelly Code Activity — Refactored Version
// Improvements: Removed globals, extracted reusable UI updates, clarified names, reduced duplication

let counter = 0;

function createUI() {
  document.body.innerHTML = `
    <h1>CMPM 121 Project</h1>
    <p>Counter: <span id="counter">0</span></p>
    <button id="increment">Click Me!</button>
    <button id="decrement">Decrement</button>
    <button id="reset">Reset</button>
  `;
}

function updateUI() {
  const counterEl = document.getElementById("counter");
  if (!counterEl) return;

  counterEl.textContent = `${counter}`;
  document.title = `Clicked ${counter}`;
  document.body.style.backgroundColor = counter % 2 === 0
    ? "lightblue"
    : "pink";
}

function attachEvents() {
  const incBtn = document.getElementById("increment");
  const decBtn = document.getElementById("decrement");
  const resetBtn = document.getElementById("reset");

  if (!incBtn || !decBtn || !resetBtn) return;

  incBtn.addEventListener("click", () => {
    counter++;
    updateUI();
  });

  decBtn.addEventListener("click", () => {
    counter--;
    updateUI();
  });

  resetBtn.addEventListener("click", () => {
    counter = 0;
    updateUI();
  });
}

function start() {
  createUI();
  attachEvents();
}

start();
