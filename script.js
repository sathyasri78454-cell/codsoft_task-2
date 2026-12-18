let currentUser = null;
const $ = (id) => document.getElementById(id);
const message = (text, bad = false) => {
  $("message").textContent = text;
  $("message").style.color = bad ? "#b91c1c" : "#047857";
};
function authMessage(text) { $("authStatus").textContent = text; }

async function signUp() {
  const { error } = await supabaseClient.auth.signUp({
    email: $("email").value.trim(), password: $("password").value
  });
  authMessage(error ? error.message : "Sign-up request sent. Check your email if confirmation is enabled.");
}
async function logIn() {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: $("email").value.trim(), password: $("password").value
  });
  if (error) return authMessage(error.message);
  currentUser = data.user;
  authMessage(`Logged in as ${currentUser.email}`);
  loadRecords();
}
async function logOut() {
  const { error } = await supabaseClient.auth.signOut();
  currentUser = null;
  $("recordList").textContent = "Log in to view records.";
  authMessage(error ? error.message : "Logged out.");
}

async function addRecord(event) {
  event.preventDefault();
  if (!currentUser) return message("Please log in first.", true);
  const name = $("studentName").value.trim();
  const email = $("studentEmail").value.trim().toLowerCase();
  const department = $("department").value.trim();

  if (name.length < 2 || !email.includes("@") || department.length < 2) {
    return message("Enter a valid name, email and department.", true);
  }

  // Check first for a friendly duplicate message.
  const { data: existing, error: checkError } = await supabaseClient
    .from("student_records").select("id").eq("email", email).maybeSingle();
  if (checkError) return message(checkError.message, true);
  if (existing) return message("Duplicate detected: this email already exists.", true);

  // The database UNIQUE constraint is the final protection against duplicates.
  const { error } = await supabaseClient.from("student_records").insert({
    name, email, department, created_by: currentUser.id
  });
  if (error) {
    if (error.code === "23505") return message("Duplicate detected: this email already exists.", true);
    return message(error.message, true);
  }
  $("studentForm").reset();
  message("Unique record saved successfully.");
  loadRecords();
}

async function loadRecords() {
  if (!currentUser) return;
  const { data, error } = await supabaseClient.from("student_records")
    .select("id,name,email,department,created_at")
    .order("created_at", { ascending: false });
  if (error) { message(error.message, true); return; }
  const list = $("recordList");
  list.replaceChildren();
  if (!data.length) { list.textContent = "No records yet."; return; }
  data.forEach(record => {
    const div = document.createElement("div");
    div.className = "record";
    const title = document.createElement("strong");
    title.textContent = record.name;
    const detail = document.createElement("small");
    detail.textContent = `${record.email} · ${record.department}`;
    div.append(title, detail);
    list.append(div);
  });
}

$("signupBtn").addEventListener("click", signUp);
$("loginBtn").addEventListener("click", logIn);
$("logoutBtn").addEventListener("click", logOut);
$("studentForm").addEventListener("submit", addRecord);
$("refreshBtn").addEventListener("click", loadRecords);
supabaseClient.auth.getSession().then(({ data }) => {
  currentUser = data.session?.user || null;
  if (currentUser) { authMessage(`Logged in as ${currentUser.email}`); loadRecords(); }
});
