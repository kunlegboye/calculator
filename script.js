// Basic math functions
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b === 0 ? "Error 😏" : a / b; }

// Operate function
function operate(operator, a, b) {
  switch(operator) {
    case '+': return add(a, b);
    case '-': return subtract(a, b);
    case '*': return multiply(a, b);
    case '/': return divide(a, b);
    default: return null;
  }
}

// Variables
let firstNumber = '';
let secondNumber = '';
let currentOperator = null;
let shouldResetDisplay = false;

const display = document.querySelector('#display');
const digitButtons = document.querySelectorAll('.digit');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('#equals');
const clearButton = document.querySelector('#clear');
const backspaceButton = document.querySelector('#backspace');
const decimalButton = document.querySelector('#decimal');

// Update display
function updateDisplay(num) {
  if (display.textContent === "0" || shouldResetDisplay) {
    display.textContent = num;
    shouldResetDisplay = false;
  } else {
    display.textContent += num;
  }
}

// Handle digits
digitButtons.forEach(button =>
  button.addEventListener('click', () => updateDisplay(button.textContent))
);

// Handle operators
operatorButtons.forEach(button =>
  button.addEventListener('click', () => setOperator(button.textContent))
);

function setOperator(op) {
  if (currentOperator !== null) evaluate();
  firstNumber = display.textContent;
  currentOperator = op;
  shouldResetDisplay = true;
}

// Evaluate
equalsButton.addEventListener('click', evaluate);

function evaluate() {
  if (currentOperator === null || shouldResetDisplay) return;
  secondNumber = display.textContent;
  let result = operate(currentOperator, parseFloat(firstNumber), parseFloat(secondNumber));
  display.textContent = roundResult(result);
  currentOperator = null;
}

function roundResult(num) {
  if (typeof num !== "number") return num; // for "Error 😏"
  return Math.round(num * 1000) / 1000;
}

// Clear
clearButton.addEventListener('click', clear);

function clear() {
  display.textContent = "0";
  firstNumber = '';
  secondNumber = '';
  currentOperator = null;
  shouldResetDisplay = false;
}

// Backspace
backspaceButton.addEventListener('click', () => {
  display.textContent = display.textContent.slice(0, -1) || "0";
});

// Decimal
decimalButton.addEventListener('click', () => {
  if (shouldResetDisplay) resetDisplay();
  if (!display.textContent.includes('.')) {
    display.textContent += '.';
  }
});

function resetDisplay() {
  display.textContent = "";
  shouldResetDisplay = false;
}

// Keyboard support
window.addEventListener('keydown', handleKeyboardInput);

function handleKeyboardInput(e) {
  if (e.key >= 0 && e.key <= 9) updateDisplay(e.key);
  if (e.key === '.') decimalButton.click();
  if (e.key === '=' || e.key === 'Enter') evaluate();
  if (e.key === 'Backspace') backspaceButton.click();
  if (e.key === 'Escape') clear();
  if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
}
