// Clean minimal golden particles animation for hero sections
class HeroParticles {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      console.error(`Canvas with id "${canvasId}" not found`);
      return;
    }

    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 50;
    this.colors = [
      'rgba(212, 175, 55, 0.8)',
      'rgba(201, 165, 92, 0.6)',
      'rgba(184, 134, 11, 0.4)',
      'rgba(255, 215, 0, 0.3)'
    ];
    
    this.options = {
      particleSize: 2,
      speed: 0.3,
      density: 0.5,
      connectionDistance: 120,
      connectionOpacity: 0.1,
      ...options
    };

    this.setup();
    this.animate();
  }

  setup() {
    this.resize();
    this.createParticles();
    
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
  }

  createParticles() {
    this.particles = [];
    const count = Math.floor(this.particleCount * this.options.density);
    
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * this.options.speed,
        vy: (Math.random() - 0.5) * this.options.speed,
        size: Math.random() * this.options.particleSize + 1,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        opacity: Math.random() * 0.5 + 0.3
      });
    }
  }

  updateParticles() {
    this.particles.forEach(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      // Boundary checks
      if (particle.x < 0 || particle.x > this.canvas.width) {
        particle.vx *= -1;
        particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
      }
      if (particle.y < 0 || particle.y > this.canvas.height) {
        particle.vy *= -1;
        particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
      }
    });
  }

  drawParticles() {
    this.particles.forEach(particle => {
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.color;
      this.ctx.fill();
    });
  }

  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.options.connectionDistance) {
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - distance / this.options.connectionDistance) * this.options.connectionOpacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.updateParticles();
    this.drawConnections();
    this.drawParticles();
    
    requestAnimationFrame(() => this.animate());
  }

  destroy() {
    window.removeEventListener('resize', () => this.resize());
  }
}

// Initialize animation when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const canvasElements = document.querySelectorAll('canvas[data-hero-particles]');
  canvasElements.forEach(canvas => {
    new HeroParticles(canvas.id, {
      particleSize: parseFloat(canvas.dataset.particleSize) || 2,
      speed: parseFloat(canvas.dataset.speed) || 0.3,
      density: parseFloat(canvas.dataset.density) || 0.5,
      connectionDistance: parseFloat(canvas.dataset.connectionDistance) || 120,
      connectionOpacity: parseFloat(canvas.dataset.connectionOpacity) || 0.1
    });
  });
});

// Export for direct use
window.HeroParticles = HeroParticles;
