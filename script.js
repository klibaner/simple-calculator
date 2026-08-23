"use strict";

const calculator = CalculatorCore.createCalculator();
const display = document.querySelector("#display");
const expression = document.querySelector("#expression");
const keypad = document.querySelector("#keypad");

function render(state) {
  display.value = state.current;
  display.textContent = state.current;
  expression.textContent = state.expression || "\u00a0";
}

function runAction(button) {
  let state;

  if (button.dataset.digit) state = calculator.inputDigit(button.dataset.digit);
  if (button.dataset.operator) state = calculator.chooseOperator(button.dataset.operator);

  switch (button.dataset.action) {
    case "clear":
      state = calculator.reset();
      break;
    case "decimal":
      state = calculator.inputDecimal();
      break;
    case "equals":
      state = calculator.equals();
      break;
    case "toggle-sign":
      state = calculator.toggleSign();
      break;
    case "percent":
      state = calculator.percent();
      break;
  }

  if (state) render(state);
}

function flashKey(button) {
  button.classList.add("is-pressed");
  window.setTimeout(() => button.classList.remove("is-pressed"), 100);
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) runAction(button);
});

document.addEventListener("keydown", (event) => {
  const operatorMap = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  let selector = null;

  if (/^\d$/.test(event.key)) selector = `[data-digit="${event.key}"]`;
  if (operatorMap[event.key]) selector = `[data-operator="${operatorMap[event.key]}"]`;
  if (event.key === "." || event.key === ",") selector = '[data-action="decimal"]';
  if (event.key === "Enter" || event.key === "=") selector = '[data-action="equals"]';
  if (event.key === "Escape") selector = '[data-action="clear"]';

  if (event.key === "Backspace") {
    event.preventDefault();
    render(calculator.backspace());
    return;
  }

  const button = selector ? keypad.querySelector(selector) : null;
  if (!button) return;

  event.preventDefault();
  flashKey(button);
  runAction(button);
});

render(calculator.snapshot());
