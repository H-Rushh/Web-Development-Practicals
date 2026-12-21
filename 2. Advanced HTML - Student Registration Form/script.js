const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const studentName = document.getElementById("name").value.trim();
  message.textContent = `Thank you, ${studentName}! Your demo form has been completed.`;
  form.reset();
});
