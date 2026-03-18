/**
 * Premium Golden Stream Animation for End-to-End Production
 * Flowing golden particle streams - different from floating orbs
 * Theme support included
 */

(function () {
  const STREAM_COUNT = 25;
  const PARTICLE_COUNT = 60;

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function getBgColor() {
    return isLightTheme() ? '#f8f8f8' : '#08080c';
  }

  function init() {
    const canvas = document.getElementById('end-to-end-particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let W, H;
    let streams = [];
    let mouseX = 0, mouseY = 0;

    function resize() {
      const parent = canvas.parentElement;
      if (parent && parent.offsetWidth > 0 && parent.offsetHeight > 0) {
        W = parent.offsetWidth;
        H = parent.offsetHeight;
      } else {
        W = window.innerWidth;
        H = window.innerHeight;
      }
      canvas.width = W;
      canvas.height = H;
    }

    function createStream() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        length: 80 + Math.random() * 120,
        angle: -Math.PI / 2 + (Math.random() - 0.5) * 0.5,
        speed: 0.3 + Math.random() * 0.5,
        width: 1 + Math.random() * 2,
        alpha: 0.03 + Math.random() * 0.08,
        hue: 38 + Math.random() * 15,
        wave: Math.random() * Math.PI * 2,
        waveSpeed: 0.01 + Math.random() * 0.02
      };
    }

    function createParticles() {
      const particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          size: 1 + Math.random() * 2,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          alpha: 0.1 + Math.random() * 0.2,
          hue: 40 + Math.random() * 20
        });
      }
      return particles;
    }

    let particles = createParticles();

    function drawStream(s, now) {
      ctx.beginPath();
      ctx.strokeStyle = `hsla(${s.hue}, 70%, 55%, ${s.alpha})`;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';

      const waveOffset = Math.sin(s.wave + now * 0.001) * 20;
      
      ctx.moveTo(s.x, s.y);
      const endX = s.x + Math.cos(s.angle + waveOffset * 0.01) * s.length;
      const endY = s.y + Math.sin(s.angle + waveOffset * 0.01) * s.length;
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // Glow
      ctx.beginPath();
      ctx.strokeStyle = `hsla(${s.hue}, 70%, 55%, ${s.alpha * 0.3})`;
      ctx.lineWidth = s.width * 4;
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }

    function drawParticle(p) {
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
      gradient.addColorStop(0, `hsla(${p.hue}, 60%, 60%, ${p.alpha})`);
      gradient.addColorStop(1, `hsla(${p.hue}, 60%, 50%, 0)`);
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    }

    function drawBackground() {
      ctx.fillStyle = getBgColor();
      ctx.fillRect(0, 0, W, H);
    }

    function drawCenterGlow() {
      const cx = W / 2;
      const cy = H / 2;
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.4);
      
      if (isLightTheme()) {
        gradient.addColorStop(0, 'rgba(255, 250, 240, 0.15)');
        gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.05)');
        gradient.addColorStop(1, 'transparent');
      } else {
        gradient.addColorStop(0, 'rgba(201, 169, 110, 0.12)');
        gradient.addColorStop(0.5, 'rgba(201, 169, 110, 0.04)');
        gradient.addColorStop(1, 'transparent');
      }
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);
    }

    function drawVignette() {
      const cx = W / 2, cy = H / 2;
      const radius = Math.sqrt(cx * cx + cy * cy);
      const gradient = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius);
      
      if (isLightTheme()) {
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
      } else {
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
      }
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);
    }

    function tick(now) {
      drawBackground();
      drawCenterGlow();

      // Update and draw streams
      streams.forEach((s, i) => {
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.wave += s.waveSpeed;

        // Mouse influence
        const dx = mouseX - s.x;
        const dy = mouseY - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (200 - dist) / 200;
          s.x += dx * force * 0.02;
          s.y += dy * force * 0.02;
        }

        // Wrap around
        if (s.y < -s.length) s.y = H + s.length;
        if (s.y > H + s.length) s.y = -s.length;
        if (s.x < -s.length) s.x = W + s.length;
        if (s.x > W + s.length) s.x = -s.length;

        drawStream(s, now);
      });

      // Update and draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        drawParticle(p);
      });

      drawVignette();
      requestAnimationFrame(tick);
    }

    // Event listeners
    window.addEventListener('resize', () => {
      resize();
      streams = Array.from({ length: STREAM_COUNT }, createStream);
      particles = createParticles();
    });

    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    // Initialize
    resize();
    streams = Array.from({ length: STREAM_COUNT }, createStream);
    particles = createParticles();
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 0);
  }
})();
