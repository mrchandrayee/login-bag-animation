const bagContainer = document.getElementById("bagContainer");
const bagLogo = document.getElementById("bagLogo");
const closeBtn = document.getElementById("closeBtn");
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const submitBtn = document.getElementById("submitBtn");
const messageBox = document.getElementById("messageBox");
const hint = document.getElementById("hint");

let loginTimer;

function openLogin() {
  bagContainer.classList.add("open");
  hint.textContent = "Enter your email address and password";
  window.setTimeout(() => emailInput.focus(), 450);
}

function closeLogin() {
  window.clearTimeout(loginTimer);
  bagContainer.classList.remove("open");
  loginForm.reset();
  clearMessage();
  submitBtn.disabled = false;
  submitBtn.textContent = "Sign In";
  hint.textContent = "Click the bag to open the login form";
}

function showMessage(message, type) {
  messageBox.textContent = message;
  messageBox.className = `message-box show ${type}`;
}

function clearMessage() {
  messageBox.textContent = "";
  messageBox.className = "message-box";
}

bagLogo.addEventListener("click", openLogin);
bagLogo.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openLogin();
  }
});

closeBtn.addEventListener("click", closeLogin);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearMessage();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    showMessage("Please enter your email and password.", "error");
    return;
  }

  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailIsValid) {
    showMessage("Please enter a valid email address.", "error");
    emailInput.focus();
    return;
  }

  if (password.length < 6) {
    showMessage("Password must be at least 6 characters.", "error");
    passwordInput.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Authenticating...";
  hint.textContent = "Checking your details…";

  loginTimer = window.setTimeout(() => {
    // Front-end demo only: no server or real authentication is connected.
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign In";
    showMessage("✓ Login Successful!", "success");
    hint.textContent = "Demo sign-in complete";
  }, 1300);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && bagContainer.classList.contains("open")) {
    closeLogin();
  }
});
