import { supabase } from './supabase-client.js';

async function renderNav() {
  const navAuth = document.getElementById('navAuth');
  if (!navAuth) return;

  const { data: { session } } = await supabase.auth.getSession();

  if (session) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('username, avatar_emoji')
      .eq('id', session.user.id)
      .single();

    navAuth.innerHTML = `
      <span class="nav-user">
        <span>${profile?.avatar_emoji ?? '🙂'}</span>
        <span>${profile?.username ?? session.user.email}</span>
      </span>
      <button class="btn-ghost" id="logoutBtn">LOGOUT</button>
    `;

    document.getElementById('logoutBtn').addEventListener('click', async () => {
      await supabase.auth.signOut();
      window.location.href = 'index.html';
    });
  } else {
    navAuth.innerHTML = `
      <a class="btn-ghost" href="login.html">LOG IN</a>
      <a class="btn-primary" href="signup.html">SIGN UP</a>
    `;
  }
}

renderNav();
