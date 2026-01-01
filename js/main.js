function submitSignIn(event) {
  event.preventDefault();

  const emailInput = document.getElementById("Email");
  const passwordInput = document.getElementById("Password");
  const messageElement = document.getElementById("signin-message");
  const submitButton = event.target.querySelector('button[type="submit"]');

  submitButton.disabled = true;

  if (!emailInput.value || !passwordInput.value) {
    showMessage(messageElement, "error", "Please fill all fields");
    submitButton.disabled = false;
    return;
  }

  const users = JSON.parse(localStorage.getItem("userList")) || [];
  const user = users.find(
    (user) =>
      user.email === emailInput.value && user.password === passwordInput.value
  );

  if (user) {
    showMessage(
      messageElement,
      "success",
      "Login Successful! Welcome " + user.name
    );
    localStorage.setItem("currentUser", JSON.stringify(user));

    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  } else {
    showMessage(messageElement, "error", "Invalid email or password");
    passwordInput.value = "";
    submitButton.disabled = false;
  }
}

function showInputError(input, message) {
  input.parentElement.classList.add("incorrect");
  const alertDiv = input.nextElementSibling;
  alertDiv.textContent = message;
  alertDiv.classList.replace("d-none", "d-block");
}

function resetValidationState(inputs) {
  inputs.forEach((input) => {
    input.parentElement.classList.remove("incorrect");
  });
}

// Validation patterns
const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const NAME_REGEX = /^[a-zA-Z\s]{3,}$/;
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

// Handle signup submission with validation
function submitSignup(event) {
  event.preventDefault();

  const nameInput = document.getElementById("Name");
  const emailInput = document.getElementById("Email");
  const passwordInput = document.getElementById("Password");
  const messageElement = document.getElementById("signup-message");
  const submitButton = event.target.querySelector('button[type="submit"]');

  // Reset previous errors
  clearAllErrors([nameInput, emailInput, passwordInput]);

  // Validate all fields
  let isValid = true;

  // Name validation
  if (!nameInput.value.trim()) {
    showError(nameInput, "Name is required");
    isValid = false;
  } else if (!NAME_REGEX.test(nameInput.value.trim())) {
    showError(nameInput, "Name must contain only letters (at least 3)");
    isValid = false;
  }

  // Email validation
  if (!emailInput.value.trim()) {
    showError(emailInput, "Email is required");
    isValid = false;
  } else if (!EMAIL_REGEX.test(emailInput.value)) {
    showError(emailInput, "Please enter a valid email address");
    isValid = false;
  }

  // Password validation
  if (!passwordInput.value) {
    showError(passwordInput, "Password is required");
    isValid = false;
  } else if (!PASSWORD_REGEX.test(passwordInput.value)) {
    showError(
      passwordInput,
      "Password must be at least 8 characters with letters and numbers"
    );
    isValid = false;
  }

  if (!isValid) {
    showMessage(messageElement, "error", "Please fill all fields correctly");
    return;
  }

  // Check for existing email
  const users = JSON.parse(localStorage.getItem("userList")) || [];
  if (users.some((user) => user.email === emailInput.value)) {
    showError(emailInput, "Email already exists");
    return;
  }

  // Save new user
  const newUser = {
    name: nameInput.value.trim(),
    email: emailInput.value,
    password: passwordInput.value,
  };

  users.push(newUser);
  localStorage.setItem("userList", JSON.stringify(users));

  // Show success and redirect
  showMessage(messageElement, "success", "Account created successfully!");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}

// Utility functions
function showError(input, message) {
  const alertDiv = input.nextElementSibling;
  alertDiv.textContent = message;
  alertDiv.classList.replace("d-none", "d-block");
  input.classList.add("is-invalid");
}

function clearError(input) {
  const alertDiv = input.nextElementSibling;
  alertDiv.classList.replace("d-block", "d-none");
  input.classList.remove("is-invalid");
}

function clearAllErrors(inputs) {
  inputs.forEach((input) => clearError(input));
}

function showMessage(element, type, message) {
  element.textContent = message;
  element.className = `alert alert-${type === "error" ? "danger" : "success"}`;
  element.style.display = "block";
}

// Add real-time validation
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  if (!form) return;

  const nameInput = document.getElementById("Name");
  const emailInput = document.getElementById("Email");
  const passwordInput = document.getElementById("Password");

  // Real-time validation for name
  nameInput?.addEventListener("input", function () {
    if (this.value.trim() === "") {
      showError(this, "Name is required");
    } else if (!NAME_REGEX.test(this.value.trim())) {
      showError(this, "Name must contain only letters (at least 3)");
    } else {
      clearError(this);
    }
  });

  // Real-time validation for email
  emailInput?.addEventListener("input", function () {
    if (this.value.trim() === "") {
      showError(this, "Email is required");
    } else if (!EMAIL_REGEX.test(this.value)) {
      showError(this, "Please enter a valid email address");
    } else {
      clearError(this);
    }
  });

  // Real-time validation for password
  passwordInput?.addEventListener("input", function () {
    if (this.value === "") {
      showError(this, "Password is required");
    } else if (!PASSWORD_REGEX.test(this.value)) {
      showError(
        this,
        "Password must be at least 8 characters with letters and numbers"
      );
    } else {
      clearError(this);
    }
  });

  // Form submission
  form.addEventListener("submit", submitSignup);
});

// Add loading spinner CSS
function addSpinnerStyles() {
  const style = document.createElement("style");
  style.textContent = `
        .spinner-border {
            display: inline-block;
            width: 1rem;
            height: 1rem;
            border: 0.2em solid currentColor;
            border-right-color: transparent;
            border-radius: 50%;
            animation: spinner-border .75s linear infinite;
        }
        
        @keyframes spinner-border {
            to { transform: rotate(360deg); }
        }
        
        .me-2 {
            margin-right: 0.5rem;
        }
    `;
  document.head.appendChild(style);
}

// Check if user is authenticated
function checkAuth() {
  const currentUser = localStorage.getItem("currentUser");
  if (!currentUser) {
    window.location.href = "index.html"; // Redirect to login if not authenticated
  }
}

// Display the user's name on the home page
function displayUserName() {
  const userNameElement = document.getElementById("userName");
  if (userNameElement) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    userNameElement.textContent = currentUser ? currentUser.name : "";
  }
}

// Logout function
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// Updated home page initialization
function initializeHomePage() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }

  const userNameElement = document.getElementById("userName");
  if (userNameElement) {
    userNameElement.textContent = currentUser.name;

    // Show welcome message
    const welcomeMessage = document.createElement("div");
    welcomeMessage.className = "alert alert-success mt-3";
    welcomeMessage.textContent = `Welcome back, ${currentUser.name}!`;
    userNameElement.parentElement.appendChild(welcomeMessage);
  }
}

// Initialize based on page
document.addEventListener("DOMContentLoaded", function () {
  const isHomePage = window.location.pathname.includes("home.html");
  const isLoginPage = window.location.pathname.includes("index.html");

  if (isHomePage) {
    initializeHomePage();
  } else if (isLoginPage) {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      window.location.href = "home.html";
    }
  }
});
