(function () {
  'use strict';

  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0;
  let H = 0;
  let mouseX = -999;
  let mouseY = -999;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const particles = [];
  const PCOUNT = 46;
  for (let i = 0; i < PCOUNT; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.8 + 0.5,
      o: Math.random() * 0.22 + 0.04,
      gold: Math.random() > 0.55
    });
  }

  const orbs = [
    { x: W * 0.2, y: H * 0.3, r: 190, vx: 0.12, vy: 0.08, hue: 40, sat: 55, light: 50, o: 0.02 },
    { x: W * 0.8, y: H * 0.7, r: 220, vx: -0.1, vy: -0.06, hue: 220, sat: 35, light: 45, o: 0.016 },
    { x: W * 0.5, y: H * 0.5, r: 160, vx: 0.06, vy: -0.1, hue: 35, sat: 45, light: 55, o: 0.014 }
  ];

  function drawParticles(t) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0 && dist < 140) {
        p.vx += (dx / dist) * 0.018;
        p.vy += (dy / dist) * 0.018;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.998;
      p.vy *= 0.998;
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;

      const pulse = Math.sin(t * 0.001 + i) * 0.5 + 0.5;
      const alpha = p.o * (0.6 + pulse * 0.4);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? `rgba(201,168,76,${alpha})` : `rgba(180,190,210,${alpha})`;
      ctx.fill();
    }

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = dx * dx + dy * dy;
        if (d < 15000) {
          const alpha = 0.028 * (1 - d / 15000);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(201,168,76,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function drawOrbs(t) {
    for (const o of orbs) {
      o.x += o.vx;
      o.y += o.vy;
      if (o.x < -o.r || o.x > W + o.r) o.vx *= -1;
      if (o.y < -o.r || o.y > H + o.r) o.vy *= -1;

      const pulse = Math.sin(t * 0.0005) * 0.3 + 0.7;
      const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      grad.addColorStop(0, `hsla(${o.hue},${o.sat}%,${o.light}%,${o.o * pulse})`);
      grad.addColorStop(1, `hsla(${o.hue},${o.sat}%,${o.light}%,0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function animate(t) {
    ctx.clearRect(0, 0, W, H);
    drawOrbs(t);
    drawParticles(t);
    if (!prefersReduced) requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
