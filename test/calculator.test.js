"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { calculate, createCalculator } = require("../calculator.js");

test("performs the four basic operations", () => {
  assert.equal(calculate("7", "+", "5"), "12");
  assert.equal(calculate("7", "−", "5"), "2");
  assert.equal(calculate("7", "×", "5"), "35");
  assert.equal(calculate("7", "÷", "2"), "3.5");
});

test("avoids common floating-point display noise", () => {
  assert.equal(calculate("0.1", "+", "0.2"), "0.3");
});

test("handles division by zero", () => {
  assert.equal(calculate("5", "÷", "0"), "Error");
});

test("supports a complete keyboard-style calculation", () => {
  const calculator = createCalculator();
  calculator.inputDigit("1");
  calculator.inputDigit("2");
  calculator.chooseOperator("+");
  calculator.inputDigit("3");
  assert.equal(calculator.equals().current, "15");
});

test("supports decimal, sign, percent, and backspace actions", () => {
  const calculator = createCalculator();
  calculator.inputDigit("4");
  calculator.inputDecimal();
  calculator.inputDigit("5");
  assert.equal(calculator.toggleSign().current, "-4.5");
  assert.equal(calculator.percent().current, "-0.045");
  calculator.reset();
  calculator.inputDigit("9");
  calculator.inputDigit("8");
  assert.equal(calculator.backspace().current, "9");
});
