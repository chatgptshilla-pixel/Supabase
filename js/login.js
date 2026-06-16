import { supabase } from './supabase-client.js';

const form = document.getElementById('loginForm');
const errorEl = document.getElementById('errorMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorEl.textContent = '';

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    errorEl.textContent = '로그인에 실패했습니다: ' + error.message;
    return;
  }

  window.location.href = 'index.html';
});
