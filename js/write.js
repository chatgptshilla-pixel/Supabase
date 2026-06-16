import { supabase } from './supabase-client.js';

const form = document.getElementById('writeForm');
const errorEl = document.getElementById('errorMsg');

const { data: { session } } = await supabase.auth.getSession();
if (!session) {
  window.location.href = 'login.html';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorEl.textContent = '';

  const { data: { session: currentSession } } = await supabase.auth.getSession();
  if (!currentSession) {
    window.location.href = 'login.html';
    return;
  }

  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();

  const { error } = await supabase.from('posts').insert({
    user_id: currentSession.user.id,
    title,
    content,
  });

  if (error) {
    errorEl.textContent = '게시글 등록에 실패했습니다: ' + error.message;
    return;
  }

  window.location.href = 'index.html';
});
