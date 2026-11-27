/**
 * Confetti, Floating Hearts, and Sparkles Generator
 * Ringan, tanpa library luar, dioptimalkan untuk performa layar smartphone (60 FPS)
 */

class ConfettiParty {
  constructor() {
    this.canvas = document.getElementById('confettiCanvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animationId = null;
    this.colors = ['#FFD84D', '#FF6B8B', '#FFA726', '#48DBFB', '#1DD1A1', '#FF9FF3', '#FECA57'];

    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(count = 70, originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: Math.random() * 8 + 4,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        shape: Math.random() > 0.4 ? 'circle' : (Math.random() > 0.5 ? 'heart' : 'ribbon'),
        alpha: 1,
        decay: Math.random() * 0.015 + 0.008
      });
    }

    if (!this.animationId) {
      this.loop();
    }
  }

  loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15; // Gravity
      p.vx *= 0.98; // Air friction
      p.rotation += p.rotationSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > this.canvas.height + 20) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = Math.max(0, p.alpha);
      this.ctx.fillStyle = p.color;

      if (p.shape === 'heart') {
        this.drawHeart(0, 0, p.size);
      } else if (p.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }

      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animationId = requestAnimationFrame(() => this.loop());
    } else {
      this.animationId = null;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  drawHeart(x, y, size) {
    const s = size * 0.8;
    this.ctx.beginPath();
    this.ctx.moveTo(x, y + s / 4);
    this.ctx.quadraticCurveTo(x, y, x + s / 4, y);
    this.ctx.quadraticCurveTo(x + s / 2, y, x + s / 2, y + s / 4);
    this.ctx.quadraticCurveTo(x + s / 2, y, x + (3 * s) / 4, y);
    this.ctx.quadraticCurveTo(x + s, y, x + s, y + s / 4);
    this.ctx.quadraticCurveTo(x + s, y + s / 2, x + (3 * s) / 4, y + (3 * s) / 4);
    this.ctx.lineTo(x + s / 2, y + s);
    this.ctx.lineTo(x + s / 4, y + (3 * s) / 4);
    this.ctx.quadraticCurveTo(x, y + s / 2, x, y + s / 4);
    this.ctx.fill();
  }
}

// Spawner Hati Melayang pada Interaksi
window.spawnHearts = function(count = 6, startX, startY) {
  const container = document.getElementById('floatingHeartsContainer') || document.body;
  const x = startX || window.innerWidth / 2;
  const y = startY || window.innerHeight / 2;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart-particle';
    const emojis = ['💛', '💖', '🥰', '✨', '🎂', '🐉'];
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const offsetX = (Math.random() - 0.5) * 80;
    const offsetY = (Math.random() - 0.5) * 40;
    heart.style.left = `${x + offsetX}px`;
    heart.style.top = `${y + offsetY}px`;
    heart.style.fontSize = `${Math.random() * 14 + 18}px`;

    container.appendChild(heart);
    setTimeout(() => heart.remove(), 1800);
  }
};

window.triggerToast = function(msg) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
};

document.addEventListener('DOMContentLoaded', () => {
  window.confettiParty = new ConfettiParty();
});
