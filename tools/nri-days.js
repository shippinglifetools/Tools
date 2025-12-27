function checkNRI() {
  let days = document.getElementById("days").value;
  let result = document.getElementById("result");

  if (days === "") {
    result.innerHTML = "Please enter days.";
    return;
  }

  if (days < 182) {
    result.innerHTML = "✅ You are an NRI for tax purposes.";
  } else {
    result.innerHTML = "❌ You are a Resident Indian.";
  }
}