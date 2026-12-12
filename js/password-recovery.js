
/* ==========================================
   MY LIFE DIARIES
   PASSWORD RECOVERY
========================================== */

(function () {
  const supabase = window.supabaseClient;

  const recoveryForm = document.getElementById("forgotPasswordForm");

  if (!supabase || !recoveryForm) {
    console.error("Password recovery could not initialize.");
    return;
  }

  recoveryForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("resetEmail").value.trim();
    const message = document.getElementById("resetFeedback");
    const button = recoveryForm.querySelector(
      'button[type="submit"]'
    );

    button.disabled = true;
    message.textContent = "Sending reset link...";

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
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
      console.error("Password recovery error:", error);
      message.textContent = error.message;

    } finally {
      button.disabled = false;
    }
  });

})();
