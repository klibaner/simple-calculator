(function attachCalculatorCore(globalScope) {
  "use strict";

  const MAX_INPUT_LENGTH = 14;

  function calculate(left, operator, right) {
    const a = Number(left);
    const b = Number(right);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      return "Error";
    }

    let result;

    switch (operator) {
      case "+":
        result = a + b;
        break;
      case "−":
        result = a - b;
        break;
      case "×":
        result = a * b;
        break;
      case "÷":
        if (b === 0) return "Error";
        result = a / b;
        break;
      default:
        return right;
    }

    if (!Number.isFinite(result)) return "Error";

    return String(Number(result.toPrecision(12)));
  }

  function createCalculator() {
    let current = "0";
    let stored = null;
    let operator = null;
    let waitingForOperand = false;
    let expression = "";

    function snapshot() {
      return { current, expression, operator, stored, waitingForOperand };
    }

    function reset() {
      current = "0";
      stored = null;
      operator = null;
      waitingForOperand = false;
      expression = "";
      return snapshot();
    }

    function inputDigit(digit) {
      if (!/^\d$/.test(digit)) return snapshot();

      if (current === "Error" || waitingForOperand) {
        current = digit;
        waitingForOperand = false;
      } else if (current === "0") {
        current = digit;
      } else if (current.replace(/[.-]/g, "").length < MAX_INPUT_LENGTH) {
        current += digit;
      }

      return snapshot();
    }

    function inputDecimal() {
      if (current === "Error" || waitingForOperand) {
        current = "0.";
        waitingForOperand = false;
      } else if (!current.includes(".")) {
        current += ".";
      }

      return snapshot();
    }

    function chooseOperator(nextOperator) {
      if (!["+", "−", "×", "÷"].includes(nextOperator)) return snapshot();
      if (current === "Error") return reset();

      if (operator && !waitingForOperand) {
        current = calculate(stored, operator, current);
        stored = current;
      } else {
        stored = current;
      }

      if (current === "Error") {
        operator = null;
        stored = null;
        expression = "Cannot divide by zero";
        waitingForOperand = true;
        return snapshot();
      }

      operator = nextOperator;
      expression = `${current} ${operator}`;
      waitingForOperand = true;
      return snapshot();
    }

    function equals() {
      if (!operator || stored === null || current === "Error") return snapshot();

      const right = current;
      const completedExpression = `${stored} ${operator} ${right} =`;
      current = calculate(stored, operator, right);
      expression = current === "Error" ? "Cannot divide by zero" : completedExpression;
      stored = null;
      operator = null;
      waitingForOperand = true;
      return snapshot();
    }

    function toggleSign() {
      if (current !== "0" && current !== "Error") {
        current = current.startsWith("-") ? current.slice(1) : `-${current}`;
      }
      return snapshot();
    }

    function percent() {
      if (current !== "Error") {
        current = String(Number(current) / 100);
      }
      return snapshot();
    }

    function backspace() {
      if (current === "Error" || waitingForOperand) return snapshot();
      current = current.length > 1 ? current.slice(0, -1) : "0";
      if (current === "-") current = "0";
      return snapshot();
    }

    return { backspace, chooseOperator, equals, inputDecimal, inputDigit, percent, reset, snapshot, toggleSign };
  }

  const api = { calculate, createCalculator };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.CalculatorCore = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
