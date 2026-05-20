/* ══════════════════════════════════════════════════════
   BAGIAN 1 — DATA
   ══════════════════════════════════════════════════════ */

/* ── Akun login dummy ────────────────────────────── */
const VALID_ACCOUNTS = [{ username: "siswa", password: "123456" }];

/* ── Biodata anggota ─────────────────────────────── */
const BIODATA = {
  ketua: {
    avatar: "👨",
    badge: "Ketua",
    name: "Rayhan Maulana Putra",
    role: "Ketua Kelompok 3",
    details: [
      "🏫 SMK Teknik PAL Surabaya",
      "📅 PIL (Pembelajaran Pilihan)",
      "📍 Kelas : XI TKJ A",
      "💡 Hobi: Membaca dan Programming",
    ],
  },
  anggota1: {
    avatar: "👧",
    badge: "Anggota",
    name: "Devi Alvira Cahyaningrum",
    role: "Anggota Kelompok 3",
    details: [
      "🏫 SMK Teknik PAL Surabaya",
      "📅 PIL (Pembelajaran Pilihan)",
      "📍 Kelas : XI TKJ A",
      "💡 Hobi: Review Skincare",
    ],
  },
  anggota2: {
    avatar: "👦",
    badge: "Anggota",
    name: "Muhammad Alif Mandala Putra",
    role: "Anggota Kelompok 3",
    details: [
      "🏫 SMK Teknik PAL Surabaya",
      "📅 PIL (Pembelajaran Pilihan)",
      "📍 Kelas : XI TKJ A",
      "💡 Hobi: Editing",
    ],
  },
  anggota3: {
    avatar: "👦",
    badge: "Anggota",
    name: "Nabil Dava M.Y",
    role: "Anggota Kelompok 3",
    details: [
      "🏫 SMK Teknik PAL Surabaya",
      "📅 PIL (Pembelajaran Pilihan)",
      "📍 Kelas : XI TKJ A",
      "💡 Hobi: Main Game",
    ],
  },
};

/* ── Elemen per halaman (auto-switch) ────────────── */
const PAGE_ELEMENT = {
  landing: "water", // Halaman utama  → Air
  main: "earth", // Biodata        → Bumi
  login: "air", // Login          → Angin
  saran: "fire", // Saran          → Api
  thanks: "all", // Terima kasih   → Semua
};

/* ══════════════════════════════════════════════════════
   BAGIAN 2 — ENGINE ANIMASI AVATAR ELEMENTS
   ══════════════════════════════════════════════════════ */

const canvas = document.getElementById("element-canvas");
const ctx = canvas.getContext("2d");
let W,
  H,
  particles = [],
  currentElement = "water",
  frame = 0;

/* ── Resize canvas ───────────────────────────────── */
function resizeCanvas() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", () => {
  resizeCanvas();
  spawnBurst(20);
});

/* ════════════════════════════════════════════════════
   KONFIGURASI TIAP ELEMEN
   ════════════════════════════════════════════════════ */
const ELEM_CFG = {
  /* ── AIR (Water) ─────────────────────────────── */
  water: {
    name: "AIR",
    color: "#4dd0ff",
    bgClass: "",
    hudColor: "#4dd0ff",
    make() {
      return {
        type: "water",
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 5 + 2,
        phase: Math.random() * Math.PI * 2,
        life: 1,
        decay: 0,
      };
    },
    update(p) {
      p.phase += 0.022;
      p.x += p.vx + Math.sin(p.phase) * 0.8;
      p.y += p.vy + Math.cos(p.phase * 0.7) * 0.4;
      // wrap layar
      if (p.x < -20) p.x = W + 20;
      if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20;
      if (p.y > H + 20) p.y = -20;
      return true;
    },
    draw(p) {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.4);
      g.addColorStop(0, "rgba(200,248,255,0.95)");
      g.addColorStop(0.4, "rgba(60,180,255,0.55)");
      g.addColorStop(1, "rgba(10,80,200,0)");
      ctx.globalAlpha = 0.82;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
      ctx.fill();
      // inti terang
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = "rgba(230,252,255,1)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    },
  },

  /* ── API (Fire) ──────────────────────────────── */
  fire: {
    name: "API",
    color: "#ff7c3a",
    bgClass: "bg-fire",
    hudColor: "#ff7c3a",
    make() {
      return {
        type: "fire",
        x: W * 0.2 + Math.random() * W * 0.6,
        y: H + 12,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(Math.random() * 4.5 + 2.5),
        r: Math.random() * 10 + 4,
        hue: Math.random() * 40, // oranye-kuning
        phase: Math.random() * Math.PI * 2,
        life: 1,
        decay: Math.random() * 0.013 + 0.007,
      };
    },
    update(p) {
      p.phase += 0.07;
      p.x += p.vx + Math.sin(p.phase) * 1.8;
      p.y += p.vy;
      p.vy *= 0.984;
      p.r *= 0.992;
      p.life -= p.decay;
      return p.life > 0 && p.r > 0.5;
    },
    draw(p) {
      const h = 15 + p.hue - (1 - p.life) * 25;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `hsla(${h + 25},100%,78%,1)`);
      g.addColorStop(0.35, `hsla(${h + 10},100%,55%,0.9)`);
      g.addColorStop(0.7, `hsla(${h - 5},100%,38%,0.6)`);
      g.addColorStop(1, `hsla(${h - 20},100%,18%,0)`);
      ctx.globalAlpha = p.life * 0.92;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    },
  },

  /* ── ANGIN (Air) ─────────────────────────────── */
  air: {
    name: "ANGIN",
    color: "#a8cbff",
    bgClass: "bg-air",
    hudColor: "#a8cbff",
    make() {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * Math.min(W, H) * 0.4 + 70;
      return {
        type: "air",
        angle,
        dist,
        r: Math.random() * 3 + 1,
        speed: (Math.random() * 0.028 + 0.012) * (Math.random() < 0.5 ? 1 : -1),
        phase: Math.random() * Math.PI * 2,
        wobble: Math.random() * 0.006 + 0.003,
        life: 1,
        decay: Math.random() * 0.005 + 0.003,
        x: 0,
        y: 0,
      };
    },
    update(p) {
      p.angle += p.speed;
      p.phase += p.wobble * 45;
      p.dist += Math.sin(p.phase) * 1.0;
      p.x = W / 2 + Math.cos(p.angle) * p.dist;
      p.y = H / 2 + Math.sin(p.angle) * p.dist;
      p.life -= p.decay;
      return p.life > 0;
    },
    draw(p) {
      // garis ekor mengikuti sudut orbit
      const len = p.r * 22;
      const tx = Math.cos(p.angle + Math.PI / 2);
      const ty = Math.sin(p.angle + Math.PI / 2);
      const g = ctx.createLinearGradient(
        p.x - (tx * len) / 2,
        p.y - (ty * len) / 2,
        p.x + (tx * len) / 2,
        p.y + (ty * len) / 2,
      );
      g.addColorStop(0, "rgba(140,200,255,0)");
      g.addColorStop(0.5, `rgba(190,225,255,${p.life * 0.65})`);
      g.addColorStop(1, "rgba(140,200,255,0)");
      ctx.globalAlpha = p.life;
      ctx.strokeStyle = g;
      ctx.lineWidth = p.r * 0.9;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(p.x - (tx * len) / 2, p.y - (ty * len) / 2);
      ctx.lineTo(p.x + (tx * len) / 2, p.y + (ty * len) / 2);
      ctx.stroke();
      // inti
      ctx.fillStyle = `rgba(220,240,255,${p.life * 0.85})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    },
  },

  /* ── BUMI (Earth) ────────────────────────────── */
  earth: {
    name: "BUMI",
    color: "#7dcc58",
    bgClass: "bg-earth",
    hudColor: "#7dcc58",
    make() {
      return {
        type: "earth",
        x: Math.random() * W,
        y: -16,
        vx: (Math.random() - 0.5) * 0.7,
        vy: Math.random() * 1.8 + 0.7,
        r: Math.random() * 8 + 3,
        rot: Math.random() * Math.PI * 2,
        rotV: (Math.random() - 0.5) * 0.04,
        shape: Math.floor(Math.random() * 3), // 0=daun 1=batu 2=kristal
        green: Math.floor(Math.random() * 60 + 130),
        life: 1,
        decay: 0,
      };
    },
    update(p) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotV;
      return p.y < H + 24;
    },
    draw(p) {
      ctx.globalAlpha = 0.88;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.shape === 0) {
        // Daun
        ctx.fillStyle = `rgb(35,${p.green},28)`;
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.6);
        ctx.quadraticCurveTo(p.r * 1.3, 0, 0, p.r * 1.6);
        ctx.quadraticCurveTo(-p.r * 1.3, 0, 0, -p.r * 1.6);
        ctx.fill();
        // tulang daun
        ctx.strokeStyle = `rgba(80,${Math.min(p.green + 70, 255)},50,0.55)`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.3);
        ctx.lineTo(0, p.r * 1.3);
        ctx.stroke();
        // urat daun kiri-kanan
        for (let i = -1; i <= 1; i += 2) {
          ctx.beginPath();
          ctx.moveTo(0, -p.r * 0.6);
          ctx.quadraticCurveTo(
            i * p.r * 0.7,
            p.r * 0.2,
            i * p.r * 0.5,
            p.r * 0.6,
          );
          ctx.stroke();
        }
      } else if (p.shape === 1) {
        // Batu
        ctx.fillStyle = `rgb(${75 + p.r * 3},${85 + p.r * 2},65)`;
        ctx.beginPath();
        const pts = 6;
        for (let i = 0; i < pts; i++) {
          const a = (i / pts) * Math.PI * 2;
          const rr = p.r * (0.75 + Math.sin(a * 2.5 + 1) * 0.28);
          i === 0
            ? ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr)
            : ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath();
        ctx.fill();
        // highlight
        ctx.fillStyle = `rgba(200,210,160,0.18)`;
        ctx.beginPath();
        ctx.ellipse(
          -p.r * 0.2,
          -p.r * 0.3,
          p.r * 0.4,
          p.r * 0.25,
          -0.5,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      } else {
        // Kristal / gem
        ctx.fillStyle = `rgba(80,${p.green + 30},50,0.9)`;
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.7);
        ctx.lineTo(p.r * 0.9, 0);
        ctx.lineTo(0, p.r * 1.7);
        ctx.lineTo(-p.r * 0.9, 0);
        ctx.closePath();
        ctx.fill();
        // facet
        ctx.fillStyle = `rgba(180,255,120,0.2)`;
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.7);
        ctx.lineTo(p.r * 0.9, 0);
        ctx.lineTo(0, -p.r * 0.2);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    },
  },
};

/* ════════════════════════════════════════════════════
   SPAWN & POOL MANAGEMENT
   ════════════════════════════════════════════════════ */

/** Buat satu partikel dari elemen tertentu */
function spawnOne(type) {
  const cfg = ELEM_CFG[type];
  if (cfg) particles.push(cfg.make());
}

/** Spawn ledakan partikel di titik tertentu (efek klik) */
function spawnBurst(count, mx, my) {
  const types =
    currentElement === "all"
      ? ["water", "fire", "air", "earth"]
      : [currentElement];

  for (let i = 0; i < count; i++) {
    const t = types[i % types.length];
    const cfg = ELEM_CFG[t];
    if (!cfg) continue;
    const p = cfg.make();
    if (mx !== undefined) {
      p.x = mx + (Math.random() - 0.5) * 40;
      p.y = my + (Math.random() - 0.5) * 40;
      // api ke atas saat burst
      if (t === "fire") {
        p.y = my;
        p.vy = -(Math.random() * 5 + 3);
      }
    }
    particles.push(p);
  }
}

/** Isi ulang partikel ke jumlah target */
function refill() {
  const target = currentElement === "all" ? 70 : 130;
  const deficit = target - particles.length;
  if (deficit <= 0) return;
  const types =
    currentElement === "all"
      ? ["water", "fire", "air", "earth"]
      : [currentElement];
  const batch = Math.min(deficit, 5);
  for (let i = 0; i < batch; i++) {
    spawnOne(types[(frame + i) % types.length]);
  }
}

/** Reset semua partikel dan isi ulang */
function resetParticles() {
  particles = [];
  const target = currentElement === "all" ? 70 : 130;
  const types =
    currentElement === "all"
      ? ["water", "fire", "air", "earth"]
      : [currentElement];
  for (let i = 0; i < target; i++) {
    spawnOne(types[i % types.length]);
  }
}

/* ════════════════════════════════════════════════════
   BACKGROUND DRAWING PER ELEMEN
   ════════════════════════════════════════════════════ */

const BG_COLORS = {
  water: ["#020c18", "#041228"],
  fire: ["#0c0200", "#1a0400"],
  air: ["#03050e", "#05080f"],
  earth: ["#010a02", "#020e04"],
  all: ["#020c18", "#040e22"],
};

function drawBackground() {
  const [c1, c2] = BG_COLORS[currentElement] || BG_COLORS.all;
  const g = ctx.createRadialGradient(
    W / 2,
    H / 2,
    0,
    W / 2,
    H / 2,
    Math.max(W, H) * 0.72,
  );
  g.addColorStop(0, c2);
  g.addColorStop(1, c1);
  ctx.globalAlpha = 1;
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // tengah-glow warna elemen
  const GLOWS = {
    water: "rgba(0,110,200,0.09)",
    fire: "rgba(210,55,0,0.13)",
    air: "rgba(70,110,200,0.08)",
    earth: "rgba(40,130,20,0.09)",
    all: "rgba(50,90,160,0.07)",
  };
  const gg = ctx.createRadialGradient(
    W / 2,
    H / 2,
    0,
    W / 2,
    H / 2,
    Math.min(W, H) * 0.5,
  );
  gg.addColorStop(0, GLOWS[currentElement] || GLOWS.all);
  gg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gg;
  ctx.fillRect(0, 0, W, H);
}

/* ── Efek tambahan per elemen ──────────────────── */

/** Gelombang air di bagian bawah layar */
function drawWaterWaves() {
  const t = frame * 0.014;
  for (let w = 0; w < 4; w++) {
    ctx.beginPath();
    ctx.moveTo(0, H * 0.6 + w * 28);
    for (let x = 0; x <= W; x += 5) {
      const y =
        H * 0.6 +
        w * 28 +
        Math.sin(x * 0.007 + t + w * 0.9) * 14 +
        Math.sin(x * 0.013 + t * 1.4 + w * 0.5) * 7;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(50,160,230,${0.09 - w * 0.018})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

/** Bara beterbangan untuk api */
function drawFireEmbers() {
  const count = 3;
  for (let i = 0; i < count; i++) {
    const ex = W * 0.2 + Math.random() * W * 0.6;
    const ey = H - Math.random() * H * 0.4;
    ctx.globalAlpha = Math.random() * 0.5;
    ctx.fillStyle = `rgba(255,${80 + Math.random() * 100},0,1)`;
    ctx.beginPath();
    ctx.arc(ex, ey, Math.random() * 1.5 + 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Lingkaran vortex untuk angin */
function drawAirVortex() {
  const t = frame * 0.007;
  for (let ring = 0; ring < 4; ring++) {
    const r = 80 + ring * 60 + Math.sin(t + ring * 1.1) * 14;
    ctx.globalAlpha = 0.055 - ring * 0.01;
    ctx.strokeStyle = "#90c8ff";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // garis spiral
  ctx.globalAlpha = 0.04;
  ctx.strokeStyle = "#b0d8ff";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 8; a += 0.05) {
    const sr = (a / (Math.PI * 8)) * 260 + 50;
    const sx = W / 2 + Math.cos(a + t * 2) * sr;
    const sy = H / 2 + Math.sin(a + t * 2) * sr;
    a < 0.05 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
  }
  ctx.stroke();
}

/** Grid tanah / retakan untuk bumi */
function drawEarthGround() {
  const t = frame * 0.003;
  // garis-garis tanah di bawah
  for (let i = 0; i < 5; i++) {
    const yy = H * 0.72 + i * 22 + Math.sin(t + i) * 4;
    ctx.globalAlpha = 0.055 - i * 0.008;
    ctx.strokeStyle = "#5aaa40";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, yy);
    for (let x = 0; x <= W; x += 6) {
      ctx.lineTo(x, yy + Math.sin(x * 0.012 + t + i) * 5);
    }
    ctx.stroke();
  }
}

/** Efek khusus ALL — semua efek campur */
function drawAllEffects() {
  drawWaterWaves();
  drawAirVortex();
}

/* ════════════════════════════════════════════════════
   MAIN RENDER LOOP
   ════════════════════════════════════════════════════ */
function renderLoop() {
  frame++;
  ctx.globalAlpha = 1;

  drawBackground();

  // efek tambahan sesuai elemen
  switch (currentElement) {
    case "water":
      drawWaterWaves();
      break;
    case "fire":
      drawFireEmbers();
      break;
    case "air":
      drawAirVortex();
      break;
    case "earth":
      drawEarthGround();
      break;
    case "all":
      drawAllEffects();
      break;
  }

  // update & draw partikel
  const alive = [];
  for (const p of particles) {
    const cfg = ELEM_CFG[p.type];
    if (!cfg) continue;
    ctx.globalAlpha = 1;
    if (cfg.update(p) !== false) {
      cfg.draw(p);
      alive.push(p);
    }
  }
  particles = alive;

  refill();
  requestAnimationFrame(renderLoop);
}
renderLoop();

/* ════════════════════════════════════════════════════
   SET ELEMEN (dipanggil dari tombol / page switch)
   ════════════════════════════════════════════════════ */
function setElement(type) {
  if (currentElement === type) return;
  currentElement = type;

  // Reset partikel dengan elemen baru
  resetParticles();

  // Update background class pada #video-bg
  const vbg = document.getElementById("video-bg");
  vbg.className = "";
  const cfg = ELEM_CFG[type] || {};
  if (cfg.bgClass) vbg.classList.add(cfg.bgClass);

  // Update HUD
  const hudName = document.getElementById("elem-hud-name");
  if (hudName) {
    hudName.textContent = cfg.name || type.toUpperCase();
    hudName.style.color = cfg.hudColor || "#ffffff";
  }

  // Update tombol di element-bar (hanya landing)
  document.querySelectorAll(".el-btn").forEach((b) => {
    b.classList.remove("active");
    if (
      b.classList.contains("el-" + type) ||
      (type === "all" && b.classList.contains("el-all"))
    ) {
      b.classList.add("active");
    }
  });
}

/* ════════════════════════════════════════════════════
   INTERAKSI MOUSE / TOUCH — efek klik di canvas
   ════════════════════════════════════════════════════ */
canvas.addEventListener("mousemove", (e) => {
  // spawn partikel tipis mengikuti kursor (peluang 30%)
  if (Math.random() > 0.3) return;
  const types =
    currentElement === "all"
      ? ["water", "fire", "air", "earth"]
      : [currentElement];
  const t = types[frame % types.length];
  const cfg = ELEM_CFG[t];
  if (!cfg) return;
  const p = cfg.make();
  p.x = e.clientX;
  p.y = e.clientY;
  if (t === "fire") {
    p.y = e.clientY;
    p.vy = -(Math.random() * 3 + 2);
  }
  particles.push(p);
});

canvas.addEventListener("click", (e) => {
  spawnBurst(22, e.clientX, e.clientY);
});

// Touch support
canvas.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    if (Math.random() > 0.4) return;
    const types =
      currentElement === "all"
        ? ["water", "fire", "air", "earth"]
        : [currentElement];
    const t = types[frame % types.length];
    const cfg = ELEM_CFG[t];
    if (!cfg) return;
    const p = cfg.make();
    p.x = touch.clientX;
    p.y = touch.clientY;
    particles.push(p);
  },
  { passive: false },
);

canvas.addEventListener("touchstart", (e) => {
  const touch = e.touches[0];
  spawnBurst(18, touch.clientX, touch.clientY);
});

/* ══════════════════════════════════════════════════════
   BAGIAN 3 — NAVIGASI HALAMAN
   ══════════════════════════════════════════════════════ */

/** Pindah halaman + ganti elemen otomatis */
function goTo(pageId) {
  // cek proteksi login
  if (pageId === "saran" && sessionStorage.getItem("loggedIn") !== "true") {
    _goTo("login");
    return;
  }
  _goTo(pageId);
}

function _goTo(pageId) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));

  const target = document.getElementById("page-" + pageId);
  if (target) {
    requestAnimationFrame(() => {
      target.scrollTop = 0;
      target.classList.add("active");
    });
  }

  // ✅ TAMBAHKAN INI — switch background canvas vs video
  const useVideo = pageId === "main" || pageId === "login";
  const videoBg = document.getElementById("video-bg");
  const videoBgMp4 = document.getElementById("video-bg-mp4");

  videoBg.classList.toggle("hidden-bg", useVideo);
  videoBgMp4.classList.toggle("show-bg", useVideo);

  // Auto-switch elemen sesuai halaman
  const elem = PAGE_ELEMENT[pageId] || "water";
  setElement(elem);

  const hud = document.getElementById("elem-hud");
  if (hud) hud.style.display = pageId === "landing" ? "block" : "none";

  updateNavDots(pageId);
}

function updateNavDots(pageId) {
  document.querySelectorAll(".dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.page === pageId);
  });
}

/* ══════════════════════════════════════════════════════
   BAGIAN 4 — BIODATA ANGGOTA
   ══════════════════════════════════════════════════════ */
function showBio(id) {
  const data = BIODATA[id];
  if (!data) return;

  document.getElementById("bio-avatar").textContent = data.avatar;
  document.getElementById("bio-badge").textContent = data.badge;
  document.getElementById("bio-name").textContent = data.name;
  document.getElementById("bio-role").textContent = data.role;

  const ul = document.getElementById("bio-details");
  ul.innerHTML = "";
  data.details.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });

  const panel = document.getElementById("bio-panel");
  panel.classList.remove("hidden");
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });

  document.querySelectorAll(".member-card").forEach((c) => {
    c.classList.toggle("selected", c.dataset.id === id);
  });
}

function closeBio() {
  document.getElementById("bio-panel").classList.add("hidden");
  document
    .querySelectorAll(".member-card")
    .forEach((c) => c.classList.remove("selected"));
}

/* ══════════════════════════════════════════════════════
   BAGIAN 5 — LOGIN
   ══════════════════════════════════════════════════════ */
function doLogin() {
  const username = document.getElementById("login-user").value.trim();
  const password = document.getElementById("login-pass").value;
  const errorEl = document.getElementById("login-error");

  if (!username || !password) {
    showError(errorEl, "⚠ Username dan password tidak boleh kosong!");
    return;
  }

  const isValid = VALID_ACCOUNTS.some(
    (a) => a.username === username && a.password === password,
  );

  if (isValid) {
    sessionStorage.setItem("loggedIn", "true");
    sessionStorage.setItem("username", username);

    const btn = document.querySelector("#page-login .btn-primary");
    btn.innerHTML = "<span>✅ Berhasil!</span>";
    btn.style.background = "linear-gradient(135deg,#00ff88,#00cc6a)";

    // Efek burst api saat login berhasil
    spawnBurst(30, W / 2, H / 2);

    setTimeout(() => {
      btn.innerHTML =
        '<span>Masuk Sekarang</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      btn.style.background = "";
      document.getElementById("login-user").value = "";
      document.getElementById("login-pass").value = "";
      errorEl.classList.add("hidden");
      goTo("saran");
    }, 900);
  } else {
    showError(errorEl, "⚠ Username atau password salah!");
    ["login-user", "login-pass"].forEach((id) => {
      const el = document.getElementById(id);
      el.style.animation = "none";
      requestAnimationFrame(() => {
        el.style.animation = "shake 0.4s ease";
      });
    });
  }
}

function showError(el, msg) {
  el.textContent = msg;
  el.classList.remove("hidden");
  el.style.animation = "none";
  requestAnimationFrame(() => {
    el.style.animation = "shake 0.4s ease";
  });
}

function togglePass() {
  const input = document.getElementById("login-pass");
  const btn = document.querySelector(".toggle-pass");
  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "🙈";
  } else {
    input.type = "password";
    btn.textContent = "👁";
  }
}

document.addEventListener("keydown", (e) => {
  if (
    e.key === "Enter" &&
    document.getElementById("page-login").classList.contains("active")
  )
    doLogin();
});

/* ══════════════════════════════════════════════════════
   BAGIAN 6 — SARAN
   ══════════════════════════════════════════════════════ */
function kirimSaran() {
  const nama = document.getElementById("saran-nama").value.trim() || "Anonim";
  const teks = document.getElementById("saran-text").value.trim();
  const sucEl = document.getElementById("saran-success");
  const btnLanjut = document.getElementById("btn-lanjut");

  if (!teks) {
    const ta = document.getElementById("saran-text");
    ta.style.animation = "none";
    requestAnimationFrame(() => {
      ta.style.animation = "shake 0.4s ease";
      ta.focus();
    });
    return;
  }

  const saran = {
    id: Date.now(),
    nama,
    isi: teks,
    timestamp: new Date().toLocaleString("id-ID"),
    username: sessionStorage.getItem("username") || "Anonim",
  };

  const existing = JSON.parse(localStorage.getItem("kelompok3_saran") || "[]");
  existing.push(saran);
  localStorage.setItem("kelompok3_saran", JSON.stringify(existing));

  sucEl.classList.remove("hidden");
  btnLanjut.classList.remove("hidden");

  // Efek burst api saat saran terkirim
  spawnBurst(25, W / 2, H * 0.5);

  document.getElementById("saran-nama").value = "";
  document.getElementById("saran-text").value = "";

  setTimeout(() => sucEl.classList.add("hidden"), 5000);
}

function doLogout() {
  sessionStorage.removeItem("loggedIn");
  sessionStorage.removeItem("username");
  document.getElementById("saran-success").classList.add("hidden");
  document.getElementById("btn-lanjut").classList.add("hidden");
  document.getElementById("saran-nama").value = "";
  document.getElementById("saran-text").value = "";
  goTo("login");
}

/* ══════════════════════════════════════════════════════
   BAGIAN 7 — LOADING SCREEN & INIT
   ══════════════════════════════════════════════════════ */
window.addEventListener("load", () => {
  const MIN_LOAD = 2400;
  const start = performance.now();

  setTimeout(() => {
    const elapsed = performance.now() - start;
    const wait = Math.max(0, MIN_LOAD - elapsed);
    setTimeout(() => {
      const screen = document.getElementById("loading-screen");
      if (!screen) return;
      screen.classList.add("fade-out");
      screen.addEventListener("transitionend", () => screen.remove(), {
        once: true,
      });
    }, wait);
  }, 0);
});

document.addEventListener("DOMContentLoaded", () => {
  // Mulai dari landing dengan elemen Air
  _goTo("landing");
  setElement("water");
});
