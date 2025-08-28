document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Get values
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // If everything is fine, redirect
  window.location.href = "index.html";
});