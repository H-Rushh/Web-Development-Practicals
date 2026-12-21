// Highlight a course box when it is clicked
document.querySelectorAll(".course-box").forEach((box) => {
  box.addEventListener("click", () => {
    box.classList.toggle("selected");
  });
});

// Enquiry form: check the fields, then show a confirmation message
const form = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const name = form.elements["name"].value.trim();
  formMessage.textContent = `Thank you, ${name}. Your enquiry has been noted.`;
  form.reset();
});

// Back to top button: shown after scrolling down
const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  topButton.hidden = window.scrollY < 300;
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
