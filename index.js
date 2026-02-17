const inputBtn = document.getElementById("input-btn")
const input = document.getElementById("input-box")

const lengthOutput = document.getElementById("length-output")
const volumeOutput = document.getElementById("volume-output")
const massOutput = document.getElementById("mass-output")

// 1 meter = 3.281 feet
// 1 liter = 0.264 gallon
// 1 kilogram = 2.204 pound
inputBtn.addEventListener("click", function(){
    converter()
})

function converter() {

    let value = Number(input.value); // convert string → number

    if (!value) {
        alert("Please enter a number");
        return;
    }

    lengthOutput.textContent = 
      `${value} meters = ${(3.281 * value).toFixed(3)} feet | 
       ${value} feet = ${(value / 3.281).toFixed(3)} meters`;

    volumeOutput.textContent = 
      `${value} liters = ${(0.264 * value).toFixed(3)} gallons | 
       ${value} gallons = ${(value / 0.264).toFixed(3)} liters`;

    massOutput.textContent = 
      `${value} kilos = ${(2.204 * value).toFixed(3)} pounds | 
       ${value} pounds = ${(value / 2.204).toFixed(3)} kilos`;
}
