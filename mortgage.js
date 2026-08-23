(function attachMortgageCore(globalScope) {
  "use strict";

  function toFiniteNumber(value, fieldName) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      throw new TypeError(`${fieldName} must be a valid number.`);
    }

    return number;
  }

  function calculateMortgage({ homePrice, downPayment, annualRate, years }) {
    const price = toFiniteNumber(homePrice, "Home price");
    const down = toFiniteNumber(downPayment, "Down payment");
    const rate = toFiniteNumber(annualRate, "Interest rate");
    const term = toFiniteNumber(years, "Loan term");

    if (price <= 0) throw new RangeError("Home price must be greater than zero.");
    if (down < 0) throw new RangeError("Down payment cannot be negative.");
    if (down > price) throw new RangeError("Down payment cannot exceed the home price.");
    if (rate < 0 || rate > 100) throw new RangeError("Interest rate must be between 0% and 100%.");
    if (term <= 0 || !Number.isInteger(term)) throw new RangeError("Loan term must be a whole number of years.");

    const loanAmount = price - down;
    const numberOfPayments = term * 12;
    const monthlyRate = rate / 100 / 12;

    let monthlyPayment = 0;

    if (loanAmount > 0) {
      monthlyPayment = monthlyRate === 0
        ? loanAmount / numberOfPayments
        : loanAmount * (monthlyRate * (1 + monthlyRate) ** numberOfPayments)
          / ((1 + monthlyRate) ** numberOfPayments - 1);
    }

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = Math.max(0, totalPayment - loanAmount);

    return {
      loanAmount,
      monthlyPayment,
      totalInterest,
      totalPayment,
      numberOfPayments,
    };
  }

  const api = { calculateMortgage };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.MortgageCore = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
