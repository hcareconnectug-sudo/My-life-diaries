
// ==========================================
// MY LIFE DIARIES - AUTHENTICATION
// ==========================================

const supabaseClient = window.supabaseClient;

if (!supabaseClient) {
  throw new Error(
    "Supabase client is not initialized. Check supabase-client.js."
  );
}

// ==========================================
// HTML ELEMENTS
// ==========================================

const authScreen = document.getElementById("authScreen");
const appShell = document.getElementById("appShell");

const patientIdCard = document.getElementById("patientIdCard");
const patientIdValue = document.getElementById("patientIdValue");

const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authFeedback = document.getElementById("authFeedback");
const authSubmit = document.getElementById("authSubmit");

const fullNameField = document.getElementById("fullNameField");
const authFullName = document.getElementById("authFullName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const forgotPasswordRow = document.getElementById("forgotPasswordRow");
const forgotPasswordLink = document.getElementById("forgotPasswordLink");
const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const backToLogin = document.getElementById("backToLogin");

const authTabs = document.querySelector(".auth-tabs");
const togglePassword = document.getElementById("togglePassword");

const accountTypeSelector =
  document.getElementById("accountTypeSelector");

const patientNumber = document.getElementById("patientNumber");
const patientNumberField =
  document.getElementById("patientNumberField");

const doctorEmailField =
  document.getElementById("doctorEmailField");

// ==========================================
// AUTHENTICATION STATE
// ==========================================

let authMode = "login";
let selectedAccount = null;

// Require account selection before showing login/register.
authTabs.hidden = true;
authForm.hidden = true;
forgotPasswordForm.hidden = true;

authTitle.textContent = "Choose your account type";
authDescription.textContent =
  "Select Patient or Doctor to continue.";

document.querySelectorAll(".account-type").forEach(button => {
  button.classList.remove("active");
});

// ==========================================
// ACCOUNT TYPE SELECTION
// ==========================================

document.querySelectorAll(".account-type").forEach(button => {
  button.addEventListener("click", () => {
    selectedAccount = button.dataset.account;

    document.querySelectorAll(".account-type").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    authTabs.hidden = false;
    authForm.hidden = false;
    forgotPasswordForm.hidden = true;

    setAuthMode("login");
  });
});

// ==========================================
// LOGIN AND REGISTRATION MODES
// ==========================================

function setAuthMode(mode) {
  if (!selectedAccount) {
    authFeedback.textContent =
      "Please select Patient or Doctor first.";
    return;
  }

  authMode = mode;

  const registering = mode === "register";

  // Patient number is only used for patient login.
  patientNumberField.hidden =
    registering || selectedAccount !== "patient";

  patientNumber.required =
    !registering && selectedAccount === "patient";

  // Email is used for all registrations and doctor login.
  doctorEmailField.hidden =
    !registering && selectedAccount !== "doctor";

  authEmail.required =
    registering || selectedAccount === "doctor";

  // Change the email label according to the selected action.
  doctorEmailField.childNodes[0].textContent =
    registering ? "Gmail address" : "Gmail address";

  // Full name is required during patient registration.
  fullNameField.hidden = !registering;
  authFullName.required = registering;

  // Doctor registration is not publicly permitted.
  if (registering && selectedAccount === "doctor") {
    authTitle.textContent = "Doctor account access";

    authDescription.textContent =
      "Doctor accounts must be created and authorised by an administrator.";

    authForm.hidden = true;
    authFeedback.style.color = "#087f8c";
    authFeedback.textContent =
      "Please contact your administrator for authorised doctor account access.";
  } else {
    authForm.hidden = false;

    authTitle.textContent = registering
      ? "Create your account"
      : "Welcome back";

    authDescription.textContent = registering
      ? "Create your private My life diaries account."
      : selectedAccount === "doctor"
        ? "Sign in using your registered doctor Gmail address."
        : "Sign in using your patient identification number.";
    
    authFeedback.textContent = "";
  }

  authPassword.autocomplete = registering
    ? "new-password"
    : "current-password";

  authSubmit.textContent = registering
    ? "Create account"
    : "Sign in";

  loginTab.classList.toggle("active", !registering);
  registerTab.classList.toggle("active", registering);

  forgotPasswordRow.hidden = registering;

  authTabs.hidden = false;
  forgotPasswordForm.hidden = true;
}

loginTab.addEventListener("click", () => {
  setAuthMode("login");
});

registerTab.addEventListener("click", () => {
  setAuthMode("register");
});

// ==========================================
// FORGOT PASSWORD
// ==========================================

forgotPasswordLink.addEventListener("click", event => {
  event.preventDefault();

  if (!selectedAccount) {
    authFeedback.textContent =
      "Please select your account type first.";
    return;
  }

  accountTypeSelector.hidden = true;
  authForm.hidden = true;
  authTabs.hidden = true;
  forgotPasswordRow.hidden = true;

  forgotPasswordForm.hidden = false;

  authTitle.textContent = "Forgot your password?";

  authDescription.textContent =
    "Enter your registered email address to receive a recovery link.";
});

backToLogin.addEventListener("click", () => {
  forgotPasswordForm.hidden = true;
  accountTypeSelector.hidden = false;

  authTabs.hidden = false;
  authForm.hidden = false;

  setAuthMode("login");
});

// ==========================================
// PASSWORD VISIBILITY
// ==========================================

if (togglePassword) {
  togglePassword.addEventListener("click", () => {
    const isHidden = authPassword.type === "password";

    authPassword.type = isHidden ? "text" : "password";

    togglePassword.classList.toggle(
      "password-visible",
      isHidden
    );

    togglePassword.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password"
    );
  });
}

// ==========================================
// LOGIN AND REGISTRATION
// ==========================================

authForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!selectedAccount) {
    authFeedback.textContent =
      "Please select Patient or Doctor first.";
    return;
  }

  if (
    authMode === "register" &&
    selectedAccount === "doctor"
  ) {
    authFeedback.textContent =
      "Doctor registration requires administrator authorisation.";
    return;
  }

  // Patient number login will use a secure server-side lookup.
  if (
    authMode === "login" &&
    selectedAccount === "patient"
  ) {
    authFeedback.style.color = "#087f8c";
    authFeedback.textContent =
      "Patient-number login is not connected yet. We will connect the secure patient lookup next.";
    return;
  }

  authSubmit.disabled = true;
  authFeedback.style.color = "#087f8c";
  authFeedback.textContent = "Please wait...";

  try {
    const email = authEmail.value.trim().toLowerCase();
    const password = authPassword.value;

    if (
      selectedAccount === "doctor" &&
      !email.endsWith("@gmail.com")
    ) {
      throw new Error(
        "Please enter your registered Gmail address."
      );
    }

    // PATIENT REGISTRATION
    if (authMode === "register") {
      const fullName = authFullName.value.trim();

      if (!fullName) {
        throw new Error("Please enter your full name.");
      }

      const { data, error } =
        await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName
            }
          }
        });

      if (error) throw error;

      if (data.session) {
        await displaySession(data.session, true);
      } else {
        authFeedback.style.color = "#087f8c";
        authFeedback.textContent =
          "Account created successfully. Check your email and confirm your account before logging in.";
      }

    } else {
      // DOCTOR LOGIN
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      if (!data.session) {
        throw new Error(
          "No active session returned. Check your email confirmation."
        );
      }

      await displaySession(data.session, true);
    }

  } catch (error) {
    console.error("AUTHENTICATION ERROR:", error);

    authFeedback.style.color = "red";
    authFeedback.textContent = error.message;

  } finally {
    authSubmit.disabled = false;
  }
});

// ==========================================
// LOGOUT
// ==========================================

const logoutButton = document.createElement("button");

logoutButton.type = "button";
logoutButton.textContent = "Log out";
logoutButton.className =
  "button button-outline button-small";

document.querySelector(".top-actions").appendChild(
  logoutButton
);

logoutButton.addEventListener("click", async () => {
  logoutButton.disabled = true;

  const { error } =
    await supabaseClient.auth.signOut();

  if (error) {
    alert(error.message);
    logoutButton.disabled = false;
  }
});

// ==========================================
// DISPLAY VERIFIED USER PROFILE
// ==========================================

async function displaySession(session, checkSelectedRole = false) {
  if (!session) {
    authScreen.hidden = false;
    appShell.hidden = true;
    window.currentUserProfile = null;
    return;
  }

  try {
    const { data: profile, error } = await supabaseClient
      .from("profiles")
      .select("full_name, role, patient_number")
      .eq("id", session.user.id)
      .single();

    if (error) throw error;

    if (
      !profile ||
      !["doctor", "patient"].includes(profile.role)
    ) {
      throw new Error(
        "Your account role is not configured."
      );
    }

    // Check that the selected login type matches the real role.
    if (
      checkSelectedRole &&
      selectedAccount !== profile.role
    ) {
      await supabaseClient.auth.signOut();

      throw new Error(
        "This account is not registered with the selected account type."
      );
    }

    const profileName = document.querySelector(
      ".profile-mini strong"
    );

    const profileDescription = document.querySelector(
      ".profile-mini small"
    );

    if (profileName) {
      profileName.textContent = profile.full_name;
    }

    if (profileDescription) {
      profileDescription.textContent =
        profile.role === "doctor"
          ? "Doctor account"
          : "Patient account";
    }

    window.currentUserProfile = profile;

// Display patient identification number.
if (patientIdCard && patientIdValue) {
  if (profile.role === "patient" && profile.patient_number) {
    patientIdValue.textContent = profile.patient_number;
    patientIdCard.hidden = false;
  } else {
    patientIdCard.hidden = true;
  }
}

authScreen.hidden = true;
appShell.hidden = false;

  } catch (error) {
    console.error("PROFILE ERROR:", error);

    await supabaseClient.auth.signOut();

    authScreen.hidden = false;
    appShell.hidden = true;

    authFeedback.style.color = "red";
    authFeedback.textContent =
      error.message || "Unable to load your account.";
  }
}

// ==========================================
// SESSION MONITORING
// ==========================================

supabaseClient.auth.onAuthStateChange(
  (_event, session) => {
    displaySession(session);
  }
);

// ==========================================
// RESTORE EXISTING SESSION
// ==========================================

async function restoreSession() {
  const { data, error } =
    await supabaseClient.auth.getSession();

  if (error) {
    authFeedback.textContent = error.message;
    return;
  }

  await displaySession(data.session);
}

restoreSession();
