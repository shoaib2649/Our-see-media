// ============================================================
// Premium Minimal Hero Animation
// Floating golden orbs with subtle particle dust — elegant & light
// ============================================================

class HeroAnimation {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.orbs = [];
    this.particles = [];
    this.orbCount = 5;
    this.particleCount = 60;
    this.animationId = null;
    this.isPaused = false;

    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.initOrbs();
    this.initParticles();
    this.animate();
  }

  resize() {
    const hero = this.canvas.closest('.hero');
    if (hero) {
      this.canvas.width = hero.offsetWidth;
      this.canvas.height = hero.offsetHeight;
    }
  }

  // ── Large glowing orbs drifting slowly ──
  initOrbs() {
    const goldColors = [
      'rgba(212, 175, 55,',  // classic gold
      'rgba(180, 140, 30,',  // deep gold
      'rgba(255, 200, 80,',  // warm gold
      'rgba(200, 160, 50,',  // muted gold
      'rgba(160, 120, 20,',  // dark amber
    ];

    for (let i = 0; i < this.orbCount; i++) {
      this.orbs.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 200 + 120,
        color: goldColors[i % goldColors.length],
        opacity: Math.random() * 0.06 + 0.03,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.18,
        pulseSpeed: Math.random() * 0.005 + 0.002,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }
  }

  // ── Tiny drifting particles ──
  initParticles() {
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle() {
    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      radius: Math.random() * 1.2 + 0.3,
      opacity: Math.random() * 0.5 + 0.1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      twinkle: Math.random() * 0.01 + 0.004,
      twinkleDir: Math.random() > 0.5 ? 1 : -1,
    };
  }

  updateOrbs() {
    this.orbs.forEach(orb => {
      orb.x += orb.speedX;
      orb.y += orb.speedY;

      // Soft wrap — bounce gently
      if (orb.x < -orb.radius) orb.x = this.canvas.width + orb.radius;
      if (orb.x > this.canvas.width + orb.radius) orb.x = -orb.radius;
      if (orb.y < -orb.radius) orb.y = this.canvas.height + orb.radius;
      if (orb.y > this.canvas.height + orb.radius) orb.y = -orb.radius;

      // Slow pulse
      orb.pulsePhase += orb.pulseSpeed;
    });
  }

  drawOrbs() {
    this.orbs.forEach(orb => {
      const pulse = 1 + 0.15 * Math.sin(orb.pulsePhase);
      const r = orb.radius * pulse;
      const opacity = orb.opacity * (0.85 + 0.15 * Math.sin(orb.pulsePhase));

      const gradient = this.ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, r);
      gradient.addColorStop(0, `${orb.color}${(opacity * 1.4).toFixed(3)})`);
      gradient.addColorStop(0.5, `${orb.color}${(opacity * 0.6).toFixed(3)})`);
      gradient.addColorStop(1, `${orb.color}0)`);

      this.ctx.save();
      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.arc(orb.x, orb.y, r, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    });
  }

  updateParticles() {
    this.particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;

      // Twinkle
      p.opacity += p.twinkle * p.twinkleDir;
      if (p.opacity > 0.6 || p.opacity < 0.05) p.twinkleDir *= -1;

      // Wrap
      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;
    });
  }

  drawParticles() {
    this.particles.forEach(p => {
      this.ctx.save();
      this.ctx.globalAlpha = p.opacity;

      const glow = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
      glow.addColorStop(0, 'rgba(212, 175, 55, 0.9)');
      glow.addColorStop(1, 'rgba(212, 175, 55, 0)');

      this.ctx.fillStyle = glow;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
      this.ctx.fill();

      // Bright core
      this.ctx.globalAlpha = p.opacity * 1.5;
      this.ctx.fillStyle = 'rgba(255, 220, 100, 0.9)';
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.restore();
    });
  }

  animate() {
    if (!this.isPaused) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.updateOrbs();
      this.drawOrbs();
      this.updateParticles();
      this.drawParticles();
    }
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  pause() { this.isPaused = true; }
  resume() { this.isPaused = false; }
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('fallingStarsCanvas');
  if (canvas) {
    window.heroAnim = new HeroAnimation(canvas);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) window.heroAnim.pause();
      else window.heroAnim.resume();
    });
  }
});
