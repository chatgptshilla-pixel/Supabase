import { supabase } from './supabase-client.js';

const form = document.getElementById('signupForm');
const errorEl = document.getElementById('errorMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorEl.textContent = '';

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    errorEl.textContent = '회원가입에 실패했습니다: ' + error.message;
    return;
  }

  if (!data.session) {
    errorEl.style.color = 'var(--color-ash)';
    errorEl.textContent = '가입 확인 이메일을 보냈습니다. 메일함을 확인해주세요.';
    return;
  }

  window.location.href = 'index.html';
});
