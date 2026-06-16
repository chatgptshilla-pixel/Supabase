import { supabase } from './supabase-client.js';

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

async function renderFeed() {
  const feedEl = document.getElementById('feed');
  if (!feedEl) return;

  const { data: posts, error } = await supabase
    .from('posts')
    .select('id, title, content, created_at, profiles(username, avatar_emoji)')
    .order('created_at', { ascending: false });

  if (error) {
    feedEl.innerHTML = `<p class="empty-state">게시글을 불러오지 못했습니다.</p>`;
    console.error(error);
    return;
  }

  if (!posts || posts.length === 0) {
    feedEl.innerHTML = `<p class="empty-state">아직 게시글이 없습니다. 첫 글을 작성해보세요.</p>`;
    return;
  }

  feedEl.innerHTML = posts.map((post) => `
    <article class="card post-card">
      <div class="post-meta">
        <span class="post-avatar">${post.profiles?.avatar_emoji ?? '🙂'}</span>
        <span class="post-author">${escapeHtml(post.profiles?.username ?? '익명')}</span>
        <span class="post-date">${formatDate(post.created_at)}</span>
      </div>
      <h3 class="post-title">${escapeHtml(post.title)}</h3>
      <p class="post-content">${escapeHtml(post.content)}</p>
    </article>
  `).join('');
}

renderFeed();
