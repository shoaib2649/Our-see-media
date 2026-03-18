// Clean minimal hero animation for Launch Videos
// Simple, performant gradient orbs animation

class LaunchVideosAnimation {
  constructor() {
    this.init();
  }

  init() {
    const canvas = document.getElementById('launch-videos-particles');
    if (!canvas) return;
    
    this.canvas = canvas;
    this.ctx = this.canvas.getContext('2d');
    this.time = 0;
    this.resize();
    
    // Create stars
    this.createStars();
    
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  createStars() {
    const container = document.getElementById('starsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    const starCount = 50;
    
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 60 + '%';
      star.style.animationDelay = Math.random() * 2 + 's';
      star.style.opacity = Math.random() * 0.5 + 0.3;
      container.appendChild(star);
    }
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
  }

  animate() {
    this.time += 0.006;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    // Clear
    ctx.clearRect(0, 0, w, h);
    
    // Check theme
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    
    if (isDark) {
      // Dark theme background
      const bgGrad = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.max(w, h) * 0.8);
      bgGrad.addColorStop(0, '#0b0b0e');
      bgGrad.addColorStop(1, '#030304');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);
    } else {
      // Light theme background
      const bgGrad = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.max(w, h) * 0.8);
      bgGrad.addColorStop(0, '#f5f5f5');
      bgGrad.addColorStop(1, '#e0e0e0');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);
    }
    
    const t = this.time;
    
    // Moving particles (like rocket exhaust)
    ctx.fillStyle = 'rgba(255, 200, 100, 0.6)';
    for (let i = 0; i < 20; i++) {
      const px = w * 0.5 + Math.sin(t * 2 + i) * 30;
      const py = h * 0.7 + (i * 15) + Math.sin(t * 3 + i * 0.5) * 10;
      const size = Math.random() * 3 + 1;
      const alpha = 0.3 - (i * 0.015);
      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 180, 50, ${Math.max(0, alpha)})`;
      ctx.fill();
    }
    
    // Gentle floating orbs
    // Orb 1
    const ox1 = w * 0.3 + Math.sin(t * 0.4) * 60;
    const oy1 = h * 0.4 + Math.cos(t * 0.3) * 40;
    const og1 = ctx.createRadialGradient(ox1, oy1, 0, ox1, oy1, h * 0.5);
    og1.addColorStop(0, 'rgba(196, 164, 94, 0.04)');
    og1.addColorStop(0.4, 'rgba(180, 140, 40, 0.02)');
    og1.addColorStop(1, 'transparent');
    ctx.fillStyle = og1;
    ctx.fillRect(0, 0, w, h);
    
    // Orb 2
    const ox2 = w * 0.7 + Math.cos(t * 0.35) * 50;
    const oy2 = h * 0.6 + Math.sin(t * 0.45) * 35;
    const og2 = ctx.createRadialGradient(ox2, oy2, 0, ox2, oy2, h * 0.45);
    og2.addColorStop(0, 'rgba(212, 175, 55, 0.035)');
    og2.addColorStop(0.4, 'rgba(180, 140, 40, 0.015)');
    og2.addColorStop(1, 'transparent');
    ctx.fillStyle = og2;
    ctx.fillRect(0, 0, w, h);
    
    // Center subtle highlight
    const cg = ctx.createRadialGradient(w/2, h/2 - h*0.1, 0, w/2, h/2, h * 0.6);
    cg.addColorStop(0, 'rgba(255, 250, 220, 0.015)');
    cg.addColorStop(0.5, 'rgba(212, 175, 55, 0.008)');
    cg.addColorStop(1, 'transparent');
    ctx.fillStyle = cg;
    ctx.fillRect(0, 0, w, h);
    
    // Subtle top aurora
    const ag = ctx.createLinearGradient(0, 0, 0, h * 0.4);
    ag.addColorStop(0, 'rgba(180, 140, 40, 0.03)');
    ag.addColorStop(1, 'transparent');
    ctx.fillStyle = ag;
    ctx.fillRect(0, 0, w, h * 0.4);
    
    requestAnimationFrame(() => this.animate());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new LaunchVideosAnimation();
  
  // Listen for theme changes
  const observer = new MutationObserver(() => {
    // Animation will automatically use correct colors based on current theme
  });
  observer.observe(document.documentElement, { 
    attributes: true, 
    attributeFilter: ['data-theme'] 
  });
});
