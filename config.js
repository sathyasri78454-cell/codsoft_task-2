// 1. Create a project at https://supabase.com/
// 2. Open Project Settings -> API.
// 3. Copy the Project URL and anon/public key below.
// IMPORTANT: Never put your service_role/secret key in browser code.
const SUPABASE_URL = "https://ekdcwnbwpmdlwwhvrzuo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_0lVAk2_xQjQGm9XkGkETsQ_zsd-mStU";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
