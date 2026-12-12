
const authScreen = document.getElementById("authScreen");
const appShell = document.getElementById("appShell");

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

let authMode = "login";

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";

  authTitle.textContent = registering ? "Create your account" : "Welcome back";
  authDescription.textContent = registering
    ? "Create your private My life diaries account."
    : "Sign in to access your personal care space.";

  fullNameField.hidden = !registering;
  authFullName.required = registering;
  authPassword.autocomplete = registering ? "new-password" : "current-password";

  authSubmit.textContent = registering ? "Create account" : "Sign in";

  loginTab.classList.toggle("active", !registering);
  registerTab.classList.toggle("active", registering);

  authFeedback.textContent = "";
}

loginTab.addEventListener("click", () => setAuthMode("login"));
registerTab.addEventListener("click", () => setAuthMode("register"));

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  authSubmit.disabled = true;
  authFeedback.textContent = "Please wait...";

  try {
    const email = authEmail.value.trim();
    const password = authPassword.value;

    if (authMode === "register") {
      const fullName = authFullName.value.trim();

      const { data, error } = await supabaseClient.auth.signUp({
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
        authFeedback.textContent = "Account created successfully!";
      } else {
        authFeedback.textContent =
          "Account created. Check your email for the confirmation link before logging in.";
      }

    
    } else {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) throw error;

    if (!data.session) {
        throw new Error("Login succeeded, but no active session was returned. Check email confirmation.");
    }

    displaySession(data.session);

    authFeedback.textContent = "Login successful!";
    }


  } catch (error) {
    authFeedback.textContent = error.message;
  } finally {
    authSubmit.disabled = false;
  }
});

// Add a logout button to the existing dashboard.
const logoutButton = document.createElement("button");
logoutButton.type = "button";
logoutButton.textContent = "Log out";
logoutButton.className = "button button-outline button-small";

document.querySelector(".top-actions").appendChild(logoutButton);

logoutButton.addEventListener("click", async () => {
  logoutButton.disabled = true;

  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    alert(error.message);
    logoutButton.disabled = false;
  }
});

// Show the dashboard only when a valid session exists.
function displaySession(session) {
  const loggedIn = !!session;

  authScreen.hidden = loggedIn;
  appShell.hidden = !loggedIn;

  if (loggedIn) {
    const profileName = document.querySelector(".profile-mini strong");
    if (profileName) {
      profileName.textContent =
        session.user.user_metadata?.full_name || session.user.email;
    }
  }
}

supabaseClient.auth.onAuthStateChange((_event, session) => {
  displaySession(session);
});

async function restoreSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    authFeedback.textContent = error.message;
    return;
  }

  displaySession(data.session);
}

restoreSession();
