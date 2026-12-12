// Show and hide password
const passwordInput = document.getElementById("authPassword");
const togglePassword = document.getElementById("togglePassword");

if (passwordInput && togglePassword) {
  togglePassword.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    togglePassword.textContent = isHidden ? "Hide" : "Show";
    togglePassword.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password"
    );
  });
}

// Forgot password screen
const forgotPasswordLink =
  document.getElementById("forgotPasswordLink");

const authForm = document.getElementById("authForm");
const forgotPasswordForm =
  document.getElementById("forgotPasswordForm");

const forgotPasswordRow =
  document.getElementById("forgotPasswordRow");

const authTitle = document.getElementById("authTitle");
const authDescription =
  document.getElementById("authDescription");

forgotPasswordLink.addEventListener("click", (event) => {
  event.preventDefault();

  const email = document.getElementById("authEmail").value.trim();

  authForm.hidden = true;
  forgotPasswordRow.hidden = true;
  forgotPasswordForm.hidden = false;

  document.getElementById("resetEmail").value = email;

  authTitle.textContent = "Reset your password";
  authDescription.textContent =
    "Enter your registered email address to receive a reset link.";
});

document.getElementById("backToLogin").addEventListener("click", () => {
  forgotPasswordForm.hidden = true;
  authForm.hidden = false;
  forgotPasswordRow.hidden = false;

  authTitle.textContent = "Welcome back";
  authDescription.textContent =
    "Sign in to access your personal care space.";
});

// Send password reset email
forgotPasswordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("resetEmail").value.trim();
  const message = document.getElementById("resetFeedback");
  const button = forgotPasswordForm.querySelector(
    'button[type="submit"]'
  );

  button.disabled = true;
  message.textContent = "Sending reset link...";

  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(
      email,
      {
        redirectTo:
          "https://hcareconnectug-sudo.github.io/My-life-diaries/reset-password.html"
      }
    );

    if (error) throw error;

    message.textContent =
      "If an account exists for this email, a reset link has been sent.";

  } catch (error) {
    console.error("Password reset error:", error);
    message.textContent = error.message;

  } finally {
    button.disabled = false;
  }
});