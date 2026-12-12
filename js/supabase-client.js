
/* ==========================================
   MY LIFE DIARIES
   SUPABASE CLIENT INITIALIZATION
========================================== */

(function () {
  if (!window.supabase) {
    console.error("Supabase library has not loaded.");
    return;
  }

  if (!window.APP_CONFIG) {
    console.error("Supabase configuration is missing.");
    return;
  }

  const { SUPABASE_URL, SUPABASE_ANON_KEY } =
    window.APP_CONFIG;

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error("Supabase URL or public key is missing.");
    return;
  }

  try {
    window.supabaseClient = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    );

    console.log("My Life Diaries: Supabase initialized.");

  } catch (error) {
    console.error("Supabase initialization failed:", error);
  }
})();
