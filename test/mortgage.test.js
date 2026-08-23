"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateMortgage } = require("../mortgage.js");

test("calculates a standard 30-year fixed mortgage", () => {
  const result = calculateMortgage({
    homePrice: 350000,
    downPayment: 70000,
    annualRate: 6.5,
    years: 30,
  });

  assert.equal(result.loanAmount, 280000);
  assert.equal(result.numberOfPayments, 360);
  assert.ok(Math.abs(result.monthlyPayment - 1769.79) < 0.01);
  assert.ok(Math.abs(result.totalInterest - 357124.57) < 0.02);
});

test("handles a zero-interest loan", () => {
  const result = calculateMortgage({
    homePrice: 150000,
    downPayment: 30000,
    annualRate: 0,
    years: 10,
  });

  assert.equal(result.monthlyPayment, 1000);
  assert.equal(result.totalInterest, 0);
  assert.equal(result.totalPayment, 120000);
});

test("handles a fully paid home without division errors", () => {
  const result = calculateMortgage({
    homePrice: 250000,
    downPayment: 250000,
    annualRate: 5,
    years: 30,
  });

  assert.equal(result.loanAmount, 0);
  assert.equal(result.monthlyPayment, 0);
  assert.equal(result.totalInterest, 0);
});

test("rejects invalid mortgage details", () => {
  assert.throws(
    () => calculateMortgage({ homePrice: 0, downPayment: 0, annualRate: 5, years: 30 }),
    /greater than zero/,
  );
  assert.throws(
    () => calculateMortgage({ homePrice: 200000, downPayment: 250000, annualRate: 5, years: 30 }),
    /cannot exceed/,
  );
  assert.throws(
    () => calculateMortgage({ homePrice: 200000, downPayment: 20000, annualRate: -1, years: 30 }),
    /between 0% and 100%/,
  );
});
