// Task 2: Calculator.

  // document.getElementById('display') → Finds the HTML element with id="display" (your input box).
const display = document.getElementById('display');

  // Defines a function that takes a number as input.
function appendNumber(number) {

    // Adds the number to the current display value (concatenates digits).
  display.value += number;
}

  // Function for operators (+, −, ×, ÷).
function appendOperator(operator) {

  // Prevent double operators.
    // if (display.value === '' ...) return; → Prevents operator at start.
    // /[+\-*/]$/.test(display.value) → Regex checks if last character is already an operator.
    // return; → Stops function if invalid.
  if (display.value === '' || /[+\-*/]$/.test(display.value)) return;

    // Otherwise, adds operator to display.
  display.value += operator;
}

  // Sets display value to empty string → clears screen.
function clearDisplay() {
  display.value = '';
}

function deleteLast() {

    // .slice(0, -1) → Removes last character from string.
    // Updates display accordingly.
  display.value = display.value.slice(0, -1);
}

function calculateResult() {

    // try { ... } catch { ... } → Error handling.
  try {

      // eval(display.value) → Evaluates the math expression string.
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}

// ✅ Keyboard support:
  // Listens for keyboard input.
document.addEventListener('keydown', (event) => {

    // Captures the key pressed.
  const key = event.key;

    // Checks if key is a number → calls appendNumber.
  if (!isNaN(key)) {
    // Numbers 0–9
    appendNumber(key);

      // If operator → calls appendOperator.
  } else if (['+', '-', '*', '/'].includes(key)) {
    
      // Operators
    appendOperator(key);

      // Runs calculateResult.
  } else if (key === 'Enter' || key === '=') {
    
      // Equals
    calculateResult();

      // Runs deleteLast.
  } else if (key === 'Backspace') {
    
      // Delete last character
    deleteLast();

      // Runs clearDisplay.
  } else if (key === 'Escape') {
    
      // Clear display
    clearDisplay();

      // key === '.' → Adds decimal point.
  } else if (key === '.') {

      // Decimal point
    appendNumber('.');
  }
});
