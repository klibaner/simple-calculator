"use strict";

const form = document.querySelector("#mortgage-form");
const homePriceInput = document.querySelector("#home-price");
const downPaymentInput = document.querySelector("#down-payment");
const rateInput = document.querySelector("#interest-rate");
const yearsInput = document.querySelector("#loan-term");
const errorMessage = document.querySelector("#form-error");
const downPaymentPercent = document.querySelector("#down-payment-percent");

const output = {
  monthlyPayment: document.querySelector("#monthly-payment"),
  loanAmount: document.querySelector("#loan-amount"),
  totalInterest: document.querySelector("#total-interest"),
  totalPayment: document.querySelector("#total-payment"),
  principalBar: document.querySelector("#principal-bar"),
  interestBar: document.querySelector("#interest-bar"),
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function getValues() {
  return {
    homePrice: homePriceInput.value,
    downPayment: downPaymentInput.value,
    annualRate: rateInput.value,
    years: yearsInput.value,
  };
}

function renderDownPaymentPercent() {
  const price = Number(homePriceInput.value);
  const down = Number(downPaymentInput.value);
  const percent = price > 0 && down >= 0 ? (down / price) * 100 : 0;
  downPaymentPercent.textContent = `${percent.toFixed(percent % 1 === 0 ? 0 : 1)}% of home price`;
}

function renderResults(result) {
  output.monthlyPayment.textContent = currency.format(result.monthlyPayment);
  output.loanAmount.textContent = currency.format(result.loanAmount);
  output.totalInterest.textContent = currency.format(result.totalInterest);
  output.totalPayment.textContent = currency.format(result.totalPayment);

  const principalShare = result.totalPayment > 0
    ? (result.loanAmount / result.totalPayment) * 100
    : 100;

  output.principalBar.style.width = `${principalShare}%`;
  output.interestBar.style.width = `${100 - principalShare}%`;
}

function calculate() {
  renderDownPaymentPercent();

  try {
    const result = MortgageCore.calculateMortgage(getValues());
    errorMessage.hidden = true;
    renderResults(result);
    return true;
  } catch (error) {
    errorMessage.textContent = error.message;
    errorMessage.hidden = false;
    return false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculate();
});

form.addEventListener("input", calculate);
form.addEventListener("change", calculate);

calculate();
