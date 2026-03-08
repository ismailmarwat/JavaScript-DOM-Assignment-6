// Select elements
const form = document.getElementById('registration-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const messageDiv = document.getElementById('message');
const resetBtn = document.getElementById('reset-btn');

// Function to show message
function showMessage(text, type = 'error') {
  messageDiv.textContent = text;
  messageDiv.className = 'message ' + type;
}

// Function to clear message
function clearMessage() {
  messageDiv.textContent = '';
  messageDiv.className = 'message';
}

// Main form submission handler
form.addEventListener('submit', function(e) {
  e.preventDefault();           // Prevent page reload

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Reset previous messages
  clearMessage();

  // Validation checks
  if (!name) {
    showMessage('Name is required');
    nameInput.focus();
    return;
  }

  if (!email.includes('@')) {
    showMessage('Invalid Email – must contain @');
    emailInput.focus();
    return;
  }

  if (password.length < 6) {
    showMessage('Password must be at least 6 characters');
    passwordInput.focus();
    return;
  }

  // If we reach here → everything is valid
  showMessage('Form Submitted Successfully!', 'success');

  // Optional: you can also console.log the data
  console.log({
    name: name,
    email: email,
    password: password
  });

  // You can reset form here if you want auto-clear after success
  // form.reset();
  // clearMessage(); // after 2–3 seconds, etc.
});

// Reset button functionality
resetBtn.addEventListener('click', function() {
  form.reset();           // clears all inputs
  clearMessage();
});

// Optional bonus: live validation (better UX)
nameInput.addEventListener('input', () => {
  if (nameInput.value.trim()) {
    clearMessage();
  }
});

emailInput.addEventListener('input', () => {
  if (emailInput.value.includes('@')) {
    clearMessage();
  }
});

passwordInput.addEventListener('input', () => {
  if (passwordInput.value.length >= 6) {
    clearMessage();
  }
});
