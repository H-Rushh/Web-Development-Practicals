const firstInput = document.getElementById("first");
const secondInput = document.getElementById("second");
const result = document.getElementById("result");

function calculate(operation) {
  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    result.textContent = "Enter both numbers";
    return;
  }
  const a = Number(firstInput.value);
  const b = Number(secondInput.value);
  let answer;

  if (operation === "add") answer = a + b;
  if (operation === "subtract") answer = a - b;
  if (operation === "multiply") answer = a * b;
  if (operation === "divide") {
    if (b === 0) {
      result.textContent = "Cannot divide by zero";
      return;
    }
    answer = a / b;
  }
  result.textContent = Number.isInteger(answer) ? answer : Number(answer.toFixed(6));
}

document.querySelectorAll("[data-op]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.op));
});

document.getElementById("clear").addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  result.textContent = "—";
});
