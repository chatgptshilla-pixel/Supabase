const COLORS = ['#8052ff', '#ffb829', '#15846e', '#ffffff'];
const SHAPES = ['circle', 'triangle', 'diamond', 'square'];

function drawShape(ctx, p) {
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;
  ctx.beginPath();

  switch (p.shape) {
    case 'circle':
      ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
      break;
    case 'square':
      ctx.rect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      break;
    case 'triangle':
      ctx.moveTo(p.x, p.y - p.size / 2);
      ctx.lineTo(p.x + p.size / 2, p.y + p.size / 2);
      ctx.lineTo(p.x - p.size / 2, p.y + p.size / 2);
      ctx.closePath();
      break;
    case 'diamond':
      ctx.moveTo(p.x, p.y - p.size / 2);
      ctx.lineTo(p.x + p.size / 2, p.y);
      ctx.lineTo(p.x, p.y + p.size / 2);
      ctx.lineTo(p.x - p.size / 2, p.y);
      ctx.closePath();
      break;
  }

  ctx.fill();
  ctx.globalAlpha = 1;
}

export function initParticles(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.floor((canvas.width * canvas.height) / 9000);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 4 + 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      speedX: (Math.random() - 0.5) * 0.15,
      speedY: (Math.random() - 0.5) * 0.15,
      opacity: Math.random() * 0.5 + 0.15,
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      drawShape(ctx, p);
    }
    requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
}
