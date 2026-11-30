const form = document.getElementById("form");
const button = document.getElementById("btn1");
const message = document.getElementById("message");

function checkForm() {
  button.disabled = !form.checkValidity();
}

form.addEventListener("input", () => {
  checkForm();
  message.textContent = "";
  message.className = "";
});

form.addEventListener("change", checkForm);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  message.textContent = "Registration Successful!";
  message.className = "success-message";
  form.reset();
  button.disabled = true;
});

form.addEventListener("reset", () => {
  button.disabled = true;
  message.textContent = "";
  message.className = "";
});

// Keep the submit button disabled when the page first loads.
checkForm();
