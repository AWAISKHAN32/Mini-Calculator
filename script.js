let num1 = Math.floor(Math.random() * 50) + 1;
let num2 = Math.ceil(Math.random() * 25) + 1;

document.getElementById("num-el1").textContent = num1;
document.getElementById("num-el2").textContent = num2;

let result = document.getElementById("sum-el");

function addNum() {
  let count = num1 + num2;
  result.textContent = "Sum: " + count;
}
function subNum() {
  let count = num1 - num2;
  result.textContent = "Sub: " + count;
}
function mulNum() {
  let count = num1 * num2;
  result.textContent = "Mul: " + count;
}
function devNum() {
  let count = num1 / num2;
  result.textContent = "Div: " + count;
}
