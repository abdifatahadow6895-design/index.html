const btn = document.querySelector(".btn");

btn.addEventListener("click", () => {
  const amount = parseFloat(
    document.querySelector(".input-box input").value.replace(/,/g, ""),
  );

  const years = parseFloat(
    document.querySelectorAll(".small-input input")[0].value,
  );

  const rate = parseFloat(
    document.querySelectorAll(".small-input input")[1].value,
  );

  const monthlyRate = rate / 100 / 12;
  const months = years * 12;

  // Mortgage repayment formula
  const monthly =
    (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const total = monthly * months;

  document.querySelector(".result-card h1").innerText =
    "£" + monthly.toFixed(2);

  document.querySelector(".result-card h4").innerText = "£" + total.toFixed(2);
});
