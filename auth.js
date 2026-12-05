/* =========================================================
   AUTHENTICATION (SUPABASE)
========================================================= */

const SUPABASE_URL = 'https://jxxcufmqqbgeqhuwilsc.supabase.co'; 
const SUPABASE_ANON_KEY = 'sb_publishable_VCpMPxmjVDcJ-rNNYmou9w_hc8xDDTG';

// التحقق من تسجيل الدخول
async function checkAuth() {
  if (typeof supabase === 'undefined') return null;
  
  const client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const { data: { session } } = await client.auth.getSession();
  return session;
}

// تسجيل الخروج
async function logout() {
  if (typeof supabase === 'undefined') return;
  
  const client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  await client.auth.signOut();
  window.location.href = 'index.html'; // تم تغييره للرئيسية لأن login.html غير موجود
}