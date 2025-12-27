function convert() {
  let usd = document.getElementById("usd").value;
  let rate = 83; // static rate
  let output = document.getElementById("output");

  if (usd === "") {
    output.innerHTML = "Please enter USD amount.";
    return;
  }

  let inr = usd * rate;
  output.innerHTML = "₹ " + inr.toFixed(2) + " INR";
}