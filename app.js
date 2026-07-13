// ── Solar System ──────────────────────────────────────────────
const canvas = document.getElementById('space');
const ctx    = canvas.getContext('2d');

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

const stars = Array.from({ length: 200 }, () => ({
  x: Math.random(), y: Math.random(),
  r: Math.random() * 1.5 + 0.3,
  o: Math.random(), speed: Math.random() * 0.02 + 0.005,
  phase: Math.random() * Math.PI * 2,
}));

const shootingStars = [];
function spawnShootingStar() {
  shootingStars.push({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height * 0.5,
    len: Math.random() * 120 + 60, speed: Math.random() * 8 + 6,
    opacity: 1, angle: Math.PI / 5,
  });
}
setInterval(spawnShootingStar, 3000);

const planets = [
  { name: 'Mercury', a: 100, b: 32,  r: 10, color: '#9ca3af', speed: 0.008,  angle: 0,   glow: '#9ca3af' },
  { name: 'Venus',   a: 145, b: 46,  r: 15, color: '#fcd34d', speed: 0.006,  angle: 1.2, glow: '#fcd34d' },
  { name: 'Earth',   a: 195, b: 62,  r: 17, color: '#3b82f6', speed: 0.004,  angle: 2.5, glow: '#3b82f6', hasMoon: true },
  { name: 'Mars',    a: 245, b: 78,  r: 13, color: '#ef4444', speed: 0.003,  angle: 4.0, glow: '#ef4444' },
  { name: 'Jupiter', a: 315, b: 100, r: 30, color: '#f97316', speed: 0.0018, angle: 0.8, glow: '#f97316', hasRing: true },
  { name: 'Saturn',  a: 385, b: 122, r: 26, color: '#eab308', speed: 0.0012, angle: 3.0, glow: '#eab308', hasRing: true },
  { name: 'Uranus',  a: 445, b: 141, r: 20, color: '#67e8f9', speed: 0.0009, angle: 1.5, glow: '#67e8f9' },
  { name: 'Neptune', a: 495, b: 157, r: 18, color: '#6366f1', speed: 0.0007, angle: 5.0, glow: '#6366f1' },
];

let sunPulse = 0;
function getSunCenter() { return { x: canvas.width * 0.5, y: canvas.height * 0.75 }; }

function drawSun(cx, cy) {
  sunPulse += 0.02;
  [100, 70, 45].forEach((r) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,200,50,0.06)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath();
    ctx.arc(cx, cy, r + Math.sin(sunPulse) * 4, 0, Math.PI * 2); ctx.fill();
  });
  const sg = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 28);
  sg.addColorStop(0, '#fff7aa'); sg.addColorStop(0.4, '#fbbf24'); sg.addColorStop(1, '#b45309');
  ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fillStyle = sg; ctx.fill();
}

function drawOrbit(cx, cy, a, b) {
  ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.8; ctx.stroke();
}

function drawPlanet(cx, cy, p) {
  const px = cx + Math.cos(p.angle) * p.a;
  const py = cy + Math.sin(p.angle) * p.b;
  const glow = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.5);
  glow.addColorStop(0, p.glow + '55'); glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(px, py, p.r * 3.5, 0, Math.PI * 2); ctx.fill();
  if (p.hasRing) {
    ctx.beginPath(); ctx.ellipse(px, py, p.r * 3.2, p.r * 0.8, -0.3, 0, Math.PI * 2);
    ctx.strokeStyle = p.color + '66'; ctx.lineWidth = p.name === 'Saturn' ? 7 : 4; ctx.stroke();
  }
  const pg = ctx.createRadialGradient(px - p.r * 0.3, py - p.r * 0.3, p.r * 0.1, px, py, p.r);
  pg.addColorStop(0, '#ffffff55'); pg.addColorStop(0.4, p.color); pg.addColorStop(1, p.color + '99');
  ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2); ctx.fillStyle = pg; ctx.fill();
  if (p.hasMoon) {
    const mx = px + Math.cos(p.angle * 8) * (p.r + 14);
    const my = py + Math.sin(p.angle * 8) * (p.r + 14);
    ctx.beginPath(); ctx.arc(mx, my, 3, 0, Math.PI * 2); ctx.fillStyle = '#d1d5db'; ctx.fill();
  }
  p.angle += p.speed;
}

function drawShootingStars() {
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const s = shootingStars[i];
    ctx.beginPath(); ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - Math.cos(s.angle) * s.len, s.y - Math.sin(s.angle) * s.len);
    const grad = ctx.createLinearGradient(s.x, s.y, s.x - Math.cos(s.angle) * s.len, s.y - Math.sin(s.angle) * s.len);
    grad.addColorStop(0, `rgba(255,255,255,${s.opacity})`); grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = grad; ctx.lineWidth = 1.5; ctx.stroke();
    s.x += Math.cos(s.angle) * s.speed; s.y += Math.sin(s.angle) * s.speed;
    s.opacity -= 0.012;
    if (s.opacity <= 0) shootingStars.splice(i, 1);
  }
}

function animate(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    const o = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
    ctx.beginPath(); ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${o * s.o})`; ctx.fill();
  });
  drawShootingStars();
  const { x: cx, y: cy } = getSunCenter();
  planets.forEach(p => drawOrbit(cx, cy, p.a, p.b));
  drawSun(cx, cy);
  planets.forEach(p => drawPlanet(cx, cy, p));
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

// ── Transitions ───────────────────────────────────────────────

// Enter key support
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const splitVisible = !document.getElementById('split-view').classList.contains('hidden-split');
    if (splitVisible) {
      startReview2();
    } else {
      startReview();
    }
  }
});

function goToApp() {
  const landing = document.getElementById('landing');
  const app     = document.getElementById('app');
  landing.classList.add('hide');
  setTimeout(() => {
    landing.style.display = 'none';
    app.classList.remove('hidden-app');
    app.classList.add('show-app');
  }, 600);
}

function showSplitView(reviewText) {
  const centerView = document.getElementById('center-view');
  const splitView  = document.getElementById('split-view');
  const outputBody = document.getElementById('output-body');

  centerView.classList.add('hide');
  setTimeout(() => {
    centerView.style.display = 'none';
    outputBody.textContent = reviewText;
    splitView.classList.remove('hidden-split');
    splitView.classList.add('show-split');
    // Sync URL to second input
    const url = document.getElementById('pr-url').value;
    document.getElementById('pr-url-2').value = url;
  }, 500);
}

// ── Review Logic ──────────────────────────────────────────────
async function startReview() {
  const url        = document.getElementById('pr-url').value.trim();
  const btn        = document.getElementById('review-btn');
  const status     = document.getElementById('status');
  const statusText = document.getElementById('status-text');

  if (!url) { alert('Please enter a GitHub PR URL'); return; }

  btn.disabled = true; btn.textContent = 'Analyzing...';
  status.classList.remove('hidden');

  const msgs = ['Fetching PR details from GitHub...','Reading code changes...','Claude is analyzing the code...','Identifying bugs and improvements...','Generating review report...'];
  let i = 0; statusText.textContent = msgs[0];
  const interval = setInterval(() => { i = (i + 1) % msgs.length; statusText.textContent = msgs[i]; }, 2000);

  try {
    const res  = await fetch('http://127.0.0.1:8000/review', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pr_url: url }),
    });
    const data = await res.json();
    clearInterval(interval);
    if (!res.ok) throw new Error(data.detail || 'Something went wrong');
    showSplitView(data.review);
  } catch (err) {
    clearInterval(interval);
    statusText.textContent = `Error: ${err.message}`;
  } finally {
    btn.disabled = false; btn.textContent = 'Review PR →';
  }
}

async function startReview2() {
  const url        = document.getElementById('pr-url-2').value.trim();
  const btn        = document.getElementById('review-btn-2');
  const status     = document.getElementById('status-2');
  const statusText = document.getElementById('status-text-2');
  const outputBody = document.getElementById('output-body');

  if (!url) { alert('Please enter a GitHub PR URL'); return; }

  btn.disabled = true; btn.textContent = 'Analyzing...';
  status.classList.remove('hidden');
  outputBody.textContent = '';

  const msgs = ['Fetching PR...','Reading code...','Analyzing...','Generating review...'];
  let i = 0; statusText.textContent = msgs[0];
  const interval = setInterval(() => { i = (i + 1) % msgs.length; statusText.textContent = msgs[i]; }, 2000);

  try {
    const res  = await fetch('http://127.0.0.1:8000/review', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pr_url: url }),
    });
    const data = await res.json();
    clearInterval(interval);
    if (!res.ok) throw new Error(data.detail || 'Something went wrong');
    status.classList.add('hidden');
    outputBody.textContent = data.review;
  } catch (err) {
    clearInterval(interval);
    statusText.textContent = `Error: ${err.message}`;
  } finally {
    btn.disabled = false; btn.textContent = 'Review PR →';
  }
}

function copyReview() {
  const text = document.getElementById('output-body').textContent;
  navigator.clipboard.writeText(text);
  const btn = document.querySelector('.copy-btn');
  btn.textContent = 'Copied!';
  setTimeout(() => btn.textContent = 'Copy', 2000);
}

function resetToCenter() {
  const splitView  = document.getElementById('split-view');
  const centerView = document.getElementById('center-view');

  splitView.classList.remove('show-split');
  splitView.classList.add('hidden-split');

  centerView.style.display = 'flex';
  setTimeout(() => centerView.classList.remove('hide'), 50);

  document.getElementById('pr-url').value = '';
  document.getElementById('pr-url-2').value = '';
  document.getElementById('output-body').textContent = '';
  document.getElementById('status').classList.add('hidden');
}