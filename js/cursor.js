// ─── CURSOR ANIMATION (sab pages pe lagao) ───────────────────────

const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
const glow = document.getElementById('cursorGlow');

// Only run cursor animation if elements exist
if (dot && ring && glow) {

  let mx = -300, my = -300; // actual mouse
  let rx = -300, ry = -300; // ring lag
  let gx = -300, gy = -300; // glow lag

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animateCursor() {

    // Glow — zyada lag, smooth blurry trail
    gx += (mx - gx) * 0.07;
    gy += (my - gy) * 0.07;
    glow.style.left = gx + 'px';
    glow.style.top  = gy + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect on links/buttons
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(2.5)';
      ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
      ring.style.borderColor = 'rgba(212,175,55,1)';
      glow.style.width  = '260px';
      glow.style.height = '260px';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(1)';
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.borderColor = 'rgba(212,175,55,0.6)';
      glow.style.width  = '180px';
      glow.style.height = '180px';
    });
  });

}