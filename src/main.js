/* ========================================
   SALMA'S BIRTHDAY — MAIN JS
   ======================================== */

// ===== MUSIC =====
let musicPlaying = false;
function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-btn');
  if (musicPlaying) {
    audio.pause();
    btn.textContent = '🎵 Play Music';
    musicPlaying = false;
  } else {
    audio.play().catch(() => {});
    btn.textContent = '🎵 Pause Music';
    musicPlaying = true;
  }
}

// ===== BACKGROUND CANVAS (Hearts & Stars) =====
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
let particles = [];

function resizeBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
resizeBgCanvas();
window.addEventListener('resize', resizeBgCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * bgCanvas.width;
    this.y = Math.random() * bgCanvas.height + bgCanvas.height;
    this.size = Math.random() * 18 + 8;
    this.speedY = -(Math.random() * 1.2 + 0.4);
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.7 + 0.2;
    this.type = Math.random() < 0.55 ? 'heart' : 'star';
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.02;
    this.color = ['#e8537a','#f4b8c8','#f9c74f','#ff85a1','#fce4ec'][Math.floor(Math.random()*5)];
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotSpeed;
    if (this.y < -50) this.reset();
  }
  drawHeart(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    const s = this.size * 0.06;
    ctx.beginPath();
    ctx.moveTo(0, -this.size * 0.3);
    ctx.bezierCurveTo(this.size*0.5, -this.size*0.8, this.size, this.size*0.1, 0, this.size*0.6);
    ctx.bezierCurveTo(-this.size, this.size*0.1, -this.size*0.5, -this.size*0.8, 0, -this.size*0.3);
    ctx.fill();
    ctx.restore();
  }
  drawStar(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    const n = 5, outer = this.size * 0.5, inner = this.size * 0.22;
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (Math.PI / n) * i - Math.PI / 2;
      i === 0 ? ctx.moveTo(r * Math.cos(a), r * Math.sin(a)) : ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  draw(ctx) {
    this.type === 'heart' ? this.drawHeart(ctx) : this.drawStar(ctx);
  }
}

for (let i = 0; i < 80; i++) {
  const p = new Particle();
  p.y = Math.random() * bgCanvas.height;
  particles.push(p);
}

function animateBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  particles.forEach(p => { p.update(); p.draw(bgCtx); });
  requestAnimationFrame(animateBg);
}
animateBg();

// ===== GIFT ENVELOPE =====
function openGift() {
  document.getElementById('gift-overlay').classList.remove('hidden');
  setTimeout(() => {
    document.querySelector('.env-flap').classList.add('open');
    setTimeout(() => {
      document.getElementById('letter').classList.remove('hidden');
    }, 800);
  }, 400);
}
function closeGift() {
  document.getElementById('gift-overlay').classList.add('hidden');
  document.querySelector('.env-flap').classList.remove('open');
  document.getElementById('letter').classList.add('hidden');
}

// ===== PHOTO LIGHTBOX =====
function openPhoto(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.remove('hidden');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

// ===== LOVE CARDS =====
const loveCards = [
  'Your smile', 'Your kindness', 'The way you care',
  'The happiness you bring', 'Being yourself',
  'Your eyes', 'Your voice', 'Your laugh',
  'Your honesty', 'Your warmth',
];
let cardIndex = 0;
function nextCard() {
  const card = document.getElementById('card-display');
  const text = document.getElementById('card-text');
  card.style.transform = 'scale(0.9)';
  card.style.opacity = '0';
  setTimeout(() => {
    cardIndex = (cardIndex + 1) % loveCards.length;
    text.textContent = loveCards[cardIndex];
    card.style.transform = 'scale(1)';
    card.style.opacity = '1';
  }, 200);
  card.style.transition = 'transform 0.2s, opacity 0.2s';
}

// ===== TIMELINE SCROLL TRIGGER =====
const tItems = document.querySelectorAll('.t-item');
let twentiesShown = false;
const timelineObs = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      if (el.target.dataset.age === '20' && !twentiesShown) {
        twentiesShown = true;
        setTimeout(() => {
          document.getElementById('twenties-banner').classList.remove('hidden');
        }, 600);
      }
    }
  });
}, { threshold: 0.4 });
tItems.forEach(t => timelineObs.observe(t));

// ===== 20 REASONS =====
const reasons = [
  'Your eyes','Your smile','Your voice','Your beautiful features',
  'Your personality','Your kindness','Your heart','Your laugh',
  'The way you care','Your honesty','Your loyalty','Your strength',
  'Your intelligence','Your warmth','Your sense of humor','Your patience',
  'The comfort you bring','The happiness you spread',
  'The memories we make','Simply because you\'re Salma ❤️'
];
const grid = document.getElementById('reasons-grid');
reasons.forEach((r, i) => {
  const card = document.createElement('div');
  card.className = 'reason-card';
  card.style.setProperty('--delay', (i * 0.07) + 's');
  card.innerHTML = `<span class="reason-num">${i + 1}</span><p class="reason-text">${r}</p>`;
  grid.appendChild(card);
});

// ===== HEART BOMB =====
const heartCanvas = document.getElementById('heart-canvas');
const heartCtx = heartCanvas.getContext('2d');
let heartParticles = [];
let heartAnimating = false;

function heartBomb() {
  document.getElementById('heart-bomb').classList.remove('hidden');
  heartCanvas.width = window.innerWidth;
  heartCanvas.height = window.innerHeight;
  heartParticles = [];
  for (let i = 0; i < 150; i++) {
    heartParticles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 18,
      vy: (Math.random() - 0.5) * 18,
      size: Math.random() * 30 + 10,
      color: ['#e8537a','#f48fb1','#f9c74f','#ff85a1','#fce4ec'][Math.floor(Math.random()*5)],
      opacity: 1,
      gravity: Math.random() * 0.3 + 0.1
    });
  }
  heartAnimating = true;
  animateHearts();
}

function drawHeartShape(ctx, x, y, size, color, opacity) {
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - size * 0.3);
  ctx.bezierCurveTo(x + size*0.5, y - size*0.8, x + size, y + size*0.1, x, y + size*0.6);
  ctx.bezierCurveTo(x - size, y + size*0.1, x - size*0.5, y - size*0.8, x, y - size*0.3);
  ctx.fill();
  ctx.restore();
}

function animateHearts() {
  if (!heartAnimating) return;
  heartCtx.clearRect(0, 0, heartCanvas.width, heartCanvas.height);
  heartParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.98;
    p.opacity -= 0.008;
    if (p.opacity > 0) drawHeartShape(heartCtx, p.x, p.y, p.size, p.color, p.opacity);
  });
  heartParticles = heartParticles.filter(p => p.opacity > 0);
  if (heartParticles.length > 0) requestAnimationFrame(animateHearts);
  else {
    // Respawn loop
    heartBombRespawn();
  }
}
function heartBombRespawn() {
  if (!document.getElementById('heart-bomb').classList.contains('hidden')) {
    for (let i = 0; i < 80; i++) {
      heartParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        size: Math.random() * 20 + 8,
        color: ['#e8537a','#f48fb1','#f9c74f','#ff85a1','#fce4ec'][Math.floor(Math.random()*5)],
        opacity: Math.random() * 0.6 + 0.4,
        gravity: 0.05
      });
    }
    animateHearts();
  }
}
function closeHeartBomb() {
  heartAnimating = false;
  document.getElementById('heart-bomb').classList.add('hidden');
}

// ===== SECRET =====
function checkSecret() {
  const val = document.getElementById('secret-input').value.trim();
  const msg = document.getElementById('secret-msg');
  const wrong = document.getElementById('secret-wrong');
  msg.classList.add('hidden');
  wrong.classList.add('hidden');
  if (val === '2110') {
    msg.classList.remove('hidden');
  } else {
    wrong.classList.remove('hidden');
  }
}
document.getElementById('secret-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkSecret();
});

// ===== FINALE STARRY SKY =====
const starCanvas = document.getElementById('star-canvas');
const starCtx = starCanvas.getContext('2d');

function resizeStarCanvas() {
  const sec = document.getElementById('finale');
  starCanvas.width = sec.offsetWidth || window.innerWidth;
  starCanvas.height = sec.offsetHeight || window.innerHeight;
}

// Star SALMA letter paths (dot coordinates in a 500x100 grid)
const letterDots = {
  S: [[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[0,2],[1,2],[2,2],[3,2],[4,3],[4,4],[0,4],[1,4],[2,4],[3,4],[4,4]],
  A: [[2,0],[1,1],[3,1],[0,2],[4,2],[0,3],[1,3],[2,3],[3,3],[4,3],[0,4],[4,4]],
  L: [[0,0],[0,1],[0,2],[0,3],[0,4],[1,4],[2,4],[3,4],[4,4]],
  M: [[0,0],[0,1],[0,2],[0,3],[0,4],[1,1],[2,2],[3,1],[4,0],[4,1],[4,2],[4,3],[4,4]],
  finalA: [[2,0],[1,1],[3,1],[0,2],[4,2],[0,3],[1,3],[2,3],[3,3],[4,3],[0,4],[4,4]],
};

let finaleStarted = false;

const finaleObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !finaleStarted) {
    finaleStarted = true;
    resizeStarCanvas();
    startFinale();
  }
}, { threshold: 0.3 });
finaleObs.observe(document.getElementById('finale'));

function startFinale() {
  const W = starCanvas.width, H = starCanvas.height;
  let bgStars = [];
  for (let i = 0; i < 200; i++) {
    bgStars.push({ x: Math.random()*W, y: Math.random()*H, r: Math.random()*1.5+0.3, o: 0, delay: i * 20 });
  }

  // Build SALMA word stars
  const letters = ['S','A','L','M','finalA'];
  const letterLabels = ['S','A','L','M','A'];
  const dotSize = 10, gap = 12;
  const totalW = letters.length * (5 * gap + 20);
  let wordStars = [];
  const startX = (W - totalW) / 2;
  const startY = H * 0.35;

  letters.forEach((lKey, li) => {
    const dots = letterDots[lKey];
    dots.forEach(([col, row]) => {
      wordStars.push({
        x: startX + li * (5 * gap + 20) + col * gap,
        y: startY + row * dotSize,
        r: 3, o: 0,
        delay: 3000 + li * 300 + (col + row) * 80,
        color: '#f9c74f'
      });
    });
  });

  let startTime = null;
  function animateFinale(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;
    starCtx.fillStyle = '#0a0a12';
    starCtx.fillRect(0, 0, W, H);

    // Bg stars
    bgStars.forEach(s => {
      if (elapsed > s.delay) {
        s.o = Math.min(1, s.o + 0.015);
        starCtx.globalAlpha = s.o * (0.5 + 0.5 * Math.sin(elapsed * 0.001 + s.x));
        starCtx.fillStyle = '#fff';
        starCtx.beginPath();
        starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        starCtx.fill();
      }
    });

    // Word stars
    wordStars.forEach(s => {
      if (elapsed > s.delay) {
        s.o = Math.min(1, s.o + 0.03);
        starCtx.globalAlpha = s.o;
        starCtx.fillStyle = s.color;
        starCtx.shadowColor = s.color;
        starCtx.shadowBlur = 8;
        starCtx.beginPath();
        starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        starCtx.fill();
        starCtx.shadowBlur = 0;
      }
    });

    starCtx.globalAlpha = 1;

    // Show text lines
    if (elapsed > 5000) {
      const txt = document.getElementById('finale-text');
      txt.classList.remove('hidden');
      const l1 = document.getElementById('finale-line1');
      const l2 = document.getElementById('finale-line2');
      const l3 = document.getElementById('finale-line3');
      if (elapsed > 5200) { l1.textContent = 'SALMA ❤️'; l1.style.opacity = '1'; }
      if (elapsed > 6500) { l2.textContent = 'Happy 20th Birthday'; l2.style.opacity = '1'; }
      if (elapsed > 8000) { l3.textContent = 'From Your Love, Abdelrahman ❤️'; l3.style.opacity = '1'; }
    }

    requestAnimationFrame(animateFinale);
  }
  requestAnimationFrame(animateFinale);
}

// ===== AUTO-PLAY MUSIC ON FIRST INTERACTION =====
document.addEventListener('click', function tryPlay() {
  if (!musicPlaying) {
    document.getElementById('bg-music').play().then(() => {
      musicPlaying = true;
      document.getElementById('music-btn').textContent = '🎵 Pause Music';
    }).catch(() => {});
  }
  document.removeEventListener('click', tryPlay);
}, { once: true });
