'use strict';

// ── NAVBAR SCROLL ───────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ── PARALLAX LOGO DE FONDO ──────────────────
const bgLogo = document.getElementById('bg-logo');
if (bgLogo) {
  let targetY = 0, currentY = 0;
  window.addEventListener('scroll', () => {
    targetY = window.scrollY * 0.10;
  }, { passive: true });
  (function animateParallax() {
    currentY += (targetY - currentY) * 0.06;
    bgLogo.style.transform = `translate(-50%, calc(-50% + ${currentY}px))`;
    requestAnimationFrame(animateParallax);
  })();
}

// ── CAMPO DE ESTRELLAS ───────────────────────
const canvas = document.getElementById('wave-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let stars = [];
  let t = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function sr(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  function initStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 2800);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: sr(i * 3 + 1) * canvas.width,
        y: sr(i * 3 + 2) * canvas.height,
        r: sr(i * 3 + 3) * 1.3 + 0.3,
        phase: sr(i * 7 + 1) * Math.PI * 2,
        speed: 0.008 + sr(i * 7 + 2) * 0.02,
        color: sr(i * 7 + 3) > 0.85 ? '232,212,139' : (sr(i * 7 + 4) > 0.7 ? '184,160,216' : '180,190,220')
      });
    }
  }

  resize();
  window.addEventListener('resize', resize);

  // Nebulosa sutil de fondo
  function drawNebula() {
    const g1 = ctx.createRadialGradient(
      canvas.width * 0.25, canvas.height * 0.35, 0,
      canvas.width * 0.25, canvas.height * 0.35, canvas.width * 0.5
    );
    g1.addColorStop(0, 'rgba(107,79,160,0.045)');
    g1.addColorStop(1, 'rgba(107,79,160,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const g2 = ctx.createRadialGradient(
      canvas.width * 0.78, canvas.height * 0.65, 0,
      canvas.width * 0.78, canvas.height * 0.65, canvas.width * 0.45
    );
    g2.addColorStop(0, 'rgba(201,168,76,0.03)');
    g2.addColorStop(1, 'rgba(201,168,76,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  (function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawNebula();
    t += 0.016;
    for (const s of stars) {
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * s.speed * 60 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color},${twinkle * 0.8})`;
      ctx.fill();
    }
    requestAnimationFrame(animateStars);
  })();
}

// ── MINI MAPA ESTELAR (Euclid Wide Survey) ───
const miniMap = document.getElementById('mini-map');
if (miniMap) {
  const mc = miniMap.getContext('2d');
  const p  = miniMap.parentElement;
  miniMap.width  = p.offsetWidth;
  miniMap.height = p.offsetHeight;
  const w = miniMap.width, h = miniMap.height;

  function sr2(s) { let x = Math.sin(s) * 10000; return x - Math.floor(x); }

  // Dibujar "campos" del Euclid Wide Survey como regiones elípticas
  const fields = [
    { cx: w*0.22, cy: h*0.28, rx: w*0.16, ry: h*0.14, rot: 0.3 },
    { cx: w*0.55, cy: h*0.20, rx: w*0.18, ry: h*0.12, rot: -0.2 },
    { cx: w*0.80, cy: h*0.38, rx: w*0.14, ry: h*0.16, rot: 0.5 },
    { cx: w*0.35, cy: h*0.58, rx: w*0.17, ry: h*0.15, rot: -0.4 },
    { cx: w*0.68, cy: h*0.68, rx: w*0.16, ry: h*0.13, rot: 0.1 },
    { cx: w*0.15, cy: h*0.78, rx: w*0.12, ry: h*0.10, rot: -0.6 }
  ];

  fields.forEach((f, fi) => {
    mc.beginPath();
    mc.ellipse(f.cx, f.cy, f.rx, f.ry, f.rot, 0, Math.PI * 2);
    mc.strokeStyle = `rgba(107,79,160,${0.25 + sr2(fi*3+1)*0.2})`;
    mc.lineWidth = 0.8;
    mc.stroke();
    mc.fillStyle = `rgba(46,26,94,${0.12 + sr2(fi*3+2)*0.08})`;
    mc.fill();
  });

  // Estrellas/galaxias dentro de los campos
  for (let i = 0; i < 220; i++) {
    const fi = Math.floor(sr2(i * 5 + 1) * fields.length);
    const f = fields[fi];
    const angle = sr2(i * 5 + 2) * Math.PI * 2;
    const dist = Math.sqrt(sr2(i * 5 + 3));
    const px = f.cx + Math.cos(angle) * f.rx * dist;
    const py = f.cy + Math.sin(angle) * f.ry * dist;
    const r = sr2(i * 5 + 4) > 0.92 ? 1.8 : 1.0;
    const gold = sr2(i * 5 + 5) > 0.7;
    mc.beginPath();
    mc.arc(px, py, r, 0, Math.PI * 2);
    mc.fillStyle = gold
      ? `rgba(232,212,139,${0.5 + sr2(i*5+6)*0.4})`
      : `rgba(184,160,216,${0.4 + sr2(i*5+7)*0.4})`;
    mc.fill();
  }

  // Agujero negro central decorativo
  mc.beginPath();
  mc.arc(w*0.5, h*0.45, 6, 0, Math.PI * 2);
  mc.fillStyle = 'rgba(6,4,13,0.9)';
  mc.fill();
  mc.beginPath();
  mc.arc(w*0.5, h*0.45, 7.5, 0, Math.PI * 2);
  mc.strokeStyle = 'rgba(232,212,139,0.7)';
  mc.lineWidth = 1;
  mc.stroke();
  mc.beginPath();
  mc.ellipse(w*0.5, h*0.45, 16, 5, -0.3, 0, Math.PI * 2);
  mc.strokeStyle = 'rgba(201,168,76,0.4)';
  mc.lineWidth = 0.7;
  mc.stroke();
}

// ── SCROLL REVEAL ───────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = (entry.target.dataset.delay || 0) * 80;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
