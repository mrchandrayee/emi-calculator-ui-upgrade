const MIN_LOAN = 50000;
const MAX_LOAN = 5000000;
const money = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Math.round(value));

function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 1200;
  if (months <= 0) return { emi: 0, total: 0, interest: 0 };
  const emi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);
  const total = emi * months;
  return { emi, total, interest: total - principal };
}

document.querySelectorAll("[data-calculator]").forEach(card => {
  const amountInput = card.querySelector(".amount-input");
  const range = card.querySelector(".loan-range");
  const rateSelect = card.querySelector(".rate-select");
  const basicTenure = card.querySelector(".tenure-select");
  const premiumPills = [...card.querySelectorAll("[data-months]")];
  const customTenure = card.querySelector(".custom-tenure");
  const isPremium = card.dataset.calculator === "premium";

  function currentMonths() {
    if (!isPremium) return Number(basicTenure.value);
    const selected = card.querySelector(".tenure-pills .active");
    return selected ? Number(selected.dataset.months) : Number(customTenure.value || 24);
  }

  function update() {
    let principal = Math.min(MAX_LOAN, Math.max(MIN_LOAN, Number(amountInput.value) || MIN_LOAN));
    amountInput.value = principal;
    range.value = principal;
    const pct = ((principal - MIN_LOAN) / (MAX_LOAN - MIN_LOAN)) * 100;
    range.style.setProperty("--range-progress", `${pct}%`);
    const rate = Number(rateSelect.value);
    const months = currentMonths();
    const result = calculateEMI(principal, rate, months);

    card.querySelector(".monthly-emi").textContent = money(result.emi);
    if (isPremium) {
      card.querySelector(".principal-amount").textContent = money(principal);
      card.querySelectorAll(".interest-amount").forEach(el => el.textContent = money(result.interest));
      card.querySelector(".total-payable").textContent = money(result.total);
    } else {
      card.querySelector(".summary-rate").textContent = `${rate}%`;
      card.querySelector(".total-payable").textContent = money(result.total);
    }
  }

  amountInput.addEventListener("input", update);
  range.addEventListener("input", () => { amountInput.value = range.value; update(); });
  rateSelect.addEventListener("change", update);
  if (basicTenure) basicTenure.addEventListener("change", update);

  premiumPills.forEach(button => button.addEventListener("click", () => {
    premiumPills.forEach(item => item.classList.toggle("active", item === button));
    customTenure.value = "";
    update();
  }));
  if (customTenure) customTenure.addEventListener("change", () => {
    if (customTenure.value) premiumPills.forEach(button => button.classList.remove("active"));
    update();
  });
  update();
});
