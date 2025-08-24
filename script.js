 // Car Insurance
function calculateCarInsurance() {
    let value = parseFloat(document.getElementById("carValue").value);
    let age = parseInt(document.getElementById("driverAge").value);
    let coverage = document.getElementById("coverage").value;
    let rate = 0.05;
  
    if (age < 25) rate += 0.02;
    if (coverage === "standard") rate += 0.01;
    if (coverage === "premium") rate += 0.03;
  
    let premium = value * rate;
    document.getElementById("carResult").innerText =
      "Estimated Annual Premium: $" + premium.toFixed(2);
  }
  
  // Life Insurance
  function calculateLifeInsurance() {
    let income = parseFloat(document.getElementById("annualIncome").value);
    let debts = parseFloat(document.getElementById("debts").value);
    let dependents = parseInt(document.getElementById("dependents").value);
  
    let need = (income * 10) + debts + (dependents * 50000);
    document.getElementById("lifeResult").innerText =
      "Recommended Coverage: $" + need.toFixed(2);
  }
  
  // Travel Insurance
  function calculateTravelInsurance() {
    let cost = parseFloat(document.getElementById("tripCost").value);
    let duration = parseInt(document.getElementById("tripDuration").value);
    let travelers = parseInt(document.getElementById("travelers").value);
  
    let rate = 0.05 + (duration * 0.001);
    let premium = cost * rate * travelers;
  
    document.getElementById("travelResult").innerText =
      "Estimated Travel Insurance Cost: $" + premium.toFixed(2);
  }
  
