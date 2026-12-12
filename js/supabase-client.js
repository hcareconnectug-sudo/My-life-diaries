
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
