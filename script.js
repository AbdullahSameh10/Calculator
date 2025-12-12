//Global Variables

let currentNumber = "";
let storedNumber = "";
let operation = "";

const numberButtons = document.querySelectorAll("[data-type]");
//---------------------------------------------------------------

//Toggle Theme Code Part

const toggleThemeBtn = document.querySelector(".themes__toggle");

const toggleThemeFunction = () =>
  toggleThemeBtn.classList.toggle("themes__toggle--isActive");

const toggleThemeWithKeyboard = (event) =>
  (event.key === "Enter" || event.key === " ") && toggleThemeFunction();

toggleThemeBtn.addEventListener("keydown", toggleThemeWithKeyboard);
toggleThemeBtn.addEventListener("click", toggleThemeFunction);
//---------------------------------------------------------------

//Calculator Buttons' Hundler Code Part

const calculatorScreen = document.querySelector(".calc__result");

const updateCalculatorScreen = (value = "") => {
  // Update Calculator Screen Code
  calculatorScreen.textContent = !value ? "0" : value;
};

const resetButtonFunction = () => {
  // Reset Button Function Code
  currentNumber = "";
  storedNumber = "";
  operation = "";
  updateCalculatorScreen();
};

const deleteButtonFunction = () => {
  // Delete Button Function Code

  if (!currentNumber || currentNumber === "0") return;
  else if (currentNumber.length === 1) currentNumber = "";
  else currentNumber = currentNumber.slice(0, -1);

  updateCalculatorScreen(currentNumber);
};

const equalButtonFunction = () => {
  // Equal Button Function Code
  if (!currentNumber || !storedNumber || !operation) return;

  switch (operation) {
    case "+":
      storedNumber = parseFloat(storedNumber) + parseFloat(currentNumber);
      break;
    case "-":
      storedNumber = parseFloat(storedNumber) - parseFloat(currentNumber);
      break;
    case "*":
      storedNumber = parseFloat(storedNumber) * parseFloat(currentNumber);
      break;
    case "/":
      storedNumber = parseFloat(storedNumber) / parseFloat(currentNumber);
      break;
  }
  updateCalculatorScreen(storedNumber);
  currentNumber = "";
  operation = "";
};

const operationButtonsFunction = (operationType) => {
  // Other Operation (+ , - , * , /) Buttons Function Code
  if (!currentNumber && !storedNumber) return;

  if (!storedNumber) {
    storedNumber = currentNumber;
    currentNumber = "";
    operation = operationType;
    return;
  }
  if (currentNumber) {
    equalButtonFunction();
  }
  operation = operationType;
};

const numberButtonClickHandler = (button) => {
  // Number Buttons Click Handler Code
  button.addEventListener("click", () => {
    const btnValue = button.dataset.value;

    if (button.dataset.type === "number") {
      // Number Buttons' Code
      if (btnValue === "." && currentNumber.includes(".")) return;
      if (btnValue === "0" && !currentNumber) return;

      currentNumber += btnValue;
      updateCalculatorScreen(currentNumber);
    } else if (button.dataset.type === "operation") {
      // Operations Buttons' Code
      switch (btnValue) {
        case "c": // Reset Button Code
          resetButtonFunction();
          break;

        case "Backspace": // Delete Button Code
          deleteButtonFunction();
          break;

        case "Enter": // Equal Button Code
          equalButtonFunction();
          break;

        default: // Other Operation (+ , - , * , /) Buttons Code
          operationButtonsFunction(btnValue);
      }
    }
  });
};

numberButtons.forEach((button) => numberButtonClickHandler(button));
//---------------------------------------------------------------

// Work With Keyboard Code Part

const NUMBERS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."];
const OPERATIONS = ["+", "-", "*", "/"];
const elements = [...NUMBERS, ...OPERATIONS, "c", "Backspace", "Enter"];

const writeWithKeyboard = (event) => {
  // Write With Keyboard Code
  if (elements.includes(event)) {
    const element = document.querySelector(`[data-value='${event}']`);

    element.classList.add("hover");
    element.click();
    setTimeout(() => element.classList.remove("hover"), 100);
  }
  if (event === "t") toggleThemeBtn.click();
};

window.addEventListener("keydown", (event) => writeWithKeyboard(event.key));
