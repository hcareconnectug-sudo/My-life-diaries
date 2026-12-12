const resetPasswordForm =
  document.getElementById("resetPasswordForm");

const resetMessage = document.getElementById("resetMessage");

resetPasswordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const password =
    document.getElementById("newPassword").value;

  const confirmPassword =
    document.getElementById("confirmPassword").value;

  const button = resetPasswordForm.querySelector(
    'button[type="submit"]'
  );

  if (password.length < 8) {
    resetMessage.textContent =
      "Your password must contain at least 8 characters.";
    return;
  }

  if (password !== confirmPassword) {
    resetMessage.textContent = "Your passwords do not match.";
    return;
  }

  button.disabled = true;
  resetMessage.textContent = "Updating your password...";

  try {
    const { data, error } = await supabaseClient.auth.updateUser({
      password: password
    });

    if (error) throw error;

    if (!data.user) {
      throw new Error("Password update could not be confirmed.");
    }

    resetMessage.textContent =
      "Your password has been updated successfully. You can now log in.";

    resetPasswordForm.reset();

  } catch (error) {
    console.error("Password update error:", error);

    resetMessage.textContent =
      "Could not update your password: " + error.message;

  } finally {
    button.disabled = false;
  }
});