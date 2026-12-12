
const supabaseClient = window.supabase.createClient(
  window.APP_CONFIG.SUPABASE_URL,
  window.APP_CONFIG.SUPABASE_ANON_KEY
);

console.log("Supabase library loaded:", !!window.supabase);
console.log("Supabase client initialized:", !!supabaseClient);

async function testSupabaseConnection() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error("SUPABASE CONNECTION FAILED:", error.message);
  } else {
    console.log("SUPABASE CONNECTION SUCCESS!");
    console.log("Current session:", data.session ? "Logged in" : "Not logged in");
  }
}

testSupabaseConnection();
http://localhost:5000/api/health
<form id="forgotPasswordForm">
  <h2>Forgot Password?</h2>

  <input
    type="email"
    id="email"
    placeholder="Enter your email"
    required
  />

  <button type="submit">Send Reset Link</button>

  <p id="message"></p>
</form>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="config.js"></script>
<script src="forgot-password.js"></script>
const supabaseClient = window.supabase.createClient(
  window.APP_CONFIG.SUPABASE_URL,
  window.APP_CONFIG.SUPABASE_ANON_KEY
);

const form = document.getElementById("forgotPasswordForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();

  message.textContent = "Sending reset link...";

  const { error } = await supabaseClient.auth.resetPasswordForEmail(
    email,
    {
      redirectTo: `${window.location.origin}/reset-password.html`
    }
  );

  if (error) {
    message.textContent = error.message;
    message.style.color = "red";
    return;
  }

  message.textContent =
    "If an account exists for this email, a reset link has been sent.";
  message.style.color = "green";
});<form id="resetPasswordForm">
  <h2>Create New Password</h2>

  <input
    type="password"
    id="password"
    placeholder="New password"
    minlength="6"
    required
  />

  <input
    type="password"
    id="confirmPassword"
    placeholder="Confirm new password"
    minlength="6"
    required
  />

  <button type="submit">Update Password</button>

  <p id="message"></p>
</form>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="config.js"></script>
<script src="reset-password.js"></script>
const supabaseClient = window.supabase.createClient(
  window.APP_CONFIG.SUPABASE_URL,
  window.APP_CONFIG.SUPABASE_ANON_KEY
);

const form = document.getElementById("resetPasswordForm");
const message = document.getElementById("message");

let recoverySessionReady = false;

supabaseClient.auth.onAuthStateChange((event, session) => {
  if (event === "PASSWORD_RECOVERY" && session) {
    recoverySessionReady = true;
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const password = document.getElementById("password").value;
  const confirmPassword =
    document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    message.textContent = "Passwords do not match.";
    message.style.color = "red";
    return;
  }

  const { error } = await supabaseClient.auth.updateUser({
    password
  });

  if (error) {
    message.textContent = error.message;
    message.style.color = "red";
    return;
  }

  message.textContent = "Password updated successfully.";
  message.style.color = "green";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
});
<a href="forgot-password.html">Forgot password?</a>

