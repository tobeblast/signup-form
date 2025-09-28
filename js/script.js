const formEl = document.getElementById("form");
const firstNameEl = document.getElementById("firstName");
const lastNameEl = document.getElementById("lastName");
const emailAddressEl = document.getElementById("emailAddress");
const passwordEl = document.getElementById("password");
const submitBtnEl = document.getElementById("submitBtn");
const overlayContainerEl = document.getElementById("overlay-container");
const contentEl = document.getElementById("content");
const closeBtnEl = document.getElementById("close-btn");
const okBtnEl = document.getElementById("ok-btn");
const passwordMessageEl = document.getElementById("passwordMessage");

// Popup Modal Function
function openModal() {
  overlayContainerEl.classList.remove("hidden");
}

// Close Modal Function
function closeModal() {
  overlayContainerEl.classList.add("hidden");
}

// Value on modal function
function allInputValue() {
  const firstNameValue = firstNameEl.value.trim();
  const lastNameValue = lastNameEl.value.trim();
  const emailAddressValue = emailAddressEl.value.trim();
  const passwordValue = passwordEl.value.trim();

  contentEl.innerHTML = `
    <p><strong>First Name:</strong> ${firstNameValue}</p>
    <p><strong>Last Name:</strong> ${lastNameValue}</p>
    <p><strong>Email:</strong> ${emailAddressValue}</p>
    <p><strong>Password:</strong> ${"*".repeat(passwordValue.length)}</p>
  `;
}

// Validate all inputs
function validateInputs() {
  const firstNameValue = firstNameEl.value.trim();
  const lastNameValue = lastNameEl.value.trim();
  const emailAddressValue = emailAddressEl.value.trim();
  const passwordValue = passwordEl.value.trim();

  // Check all fields filled
  const allFilled =
    firstNameValue && lastNameValue && emailAddressValue && passwordValue;

  // Password must be > 6 chars and contain at least 1 special symbol
  const passwordStrong =
    passwordValue.length > 6 && /[^A-Za-z0-9]/.test(passwordValue);

  // Show/hide password message
  if (!passwordStrong && passwordValue.length > 0) {
    passwordMessageEl.style.display = "block";
  } else {
    passwordMessageEl.style.display = "none";
  }

  submitBtnEl.disabled = !(allFilled && passwordStrong);
}

// Validate input before showing modal
submitBtnEl.addEventListener("click", () => {
  allInputValue();
  openModal();
});

//Close action
closeBtnEl.addEventListener("click", closeModal);
okBtnEl.addEventListener("click", () => {
  closeModal();
  alert(
    `Dear ${firstNameEl.value} ${lastNameEl.value} you have signup successfully 🎉🎉🎉`
  );
  formEl.reset();
  validateInputs();
});

//Prevent page reload
formEl.addEventListener("submit", (e) => {
  e.preventDefault();
});

// Live input validation 🔥
[firstNameEl, lastNameEl, emailAddressEl, passwordEl].forEach((input) => {
  input.addEventListener("input", validateInputs);
});

submitBtnEl.disabled = true;
