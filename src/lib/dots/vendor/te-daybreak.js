// 11/11 Braun Daybreak (replaces prefers-color-scheme) · Teenage Engineering × Nothing HTML Kit
// Smooth obsidian night to dusk horizon to warm Dieter Rams Braun ceramic daylight flip with domed glass knob.
// Zero dependencies. From https://zerowing.in/dots/
//
// Use it:
//   <script type="module" src="te-daybreak.js"></script>
//
//   <te-daybreak style="display:block; width:420px; height:260px"></te-daybreak>
//
//   <script type="module">
//     const el = document.querySelector("te-daybreak");
//     el.addEventListener("change", (e) => console.log(e.detail));
//     // el.toggle();  // trigger programmatically
//   </script>
//
// API: .checked, .value, .toggle(), "change" CustomEvent. Set window.__TE_MUTE = true to mute built-in Web Audio SFX.

// ../reels/dotkit/physics.js
var clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, smooth = (x) => {
  let c = clamp(x);
  return c * c * (3 - 2 * c);
};
var easeInOutQuart = (x) => {
  let c = clamp(x);
  return c < 0.5 ? 8 * c ** 4 : 1 - (-2 * c + 2) ** 4 / 2;
};
var mixRGB = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var COL = {
  white: [244, 247, 252],
  dimW: [168, 178, 196],
  orange: [255, 77, 26],
  // TE Signal Orange
  amber: [255, 178, 34],
  // Warm Tungsten Amber
  gold: [255, 214, 88],
  crimson: [255, 42, 74],
  // Event Horizon Crimson
  cyan: [68, 226, 255],
  // Ice Cyan / Mercury
  deepC: [26, 148, 240],
  mint: [44, 232, 128],
  // Signal Mint
  violet: [174, 118, 255],
  ink: [26, 28, 34]
  // Anodized Charcoal on Ceramic
};
var DaybreakSim = class {
  constructor() {
    this.moon = this.makeMoon(), this.horizon = this.makeHorizon(), this.sun = this.makeSun();
    let ang = (p) => Math.atan2(p.y, p.x), sets = [this.moon, this.horizon, this.sun].map((a) => [...a].sort((u, v) => ang(u) - ang(v))), N = Math.max(...sets.map((a) => a.length)), R = prng(707);
    this.parts = Array.from({ length: N }, (_, i) => ({
      pts: sets.map((s) => s[Math.floor(i * s.length / N)]),
      amp: 26 + R() * 34,
      sw: 0.9 + R() * 0.8,
      delay: R() * 0.16,
      ph: R() * 6.28
    }));
  }
  makeMoon() {
    let out = [];
    for (let gy = -6; gy <= 6; gy++) for (let gx = -6; gx <= 6; gx++) {
      let inC = (gx + 0.6) ** 2 + (gy - 0.4) ** 2 <= 25, cut = (gx - 2.3) ** 2 + (gy + 1.6) ** 2 <= 4.3 ** 2;
      inC && !cut && out.push({ x: gx, y: gy, s: 1 });
    }
    return out.push({ x: 4, y: -4, s: 1 }, { x: 4, y: -5, s: 0.72 }, { x: 4, y: -3, s: 0.72 }, { x: 3, y: -4, s: 0.72 }, { x: 5, y: -4, s: 0.72 }), out;
  }
  makeHorizon() {
    let out = [];
    for (let gy = -5; gy <= 1; gy++) for (let gx = -5; gx <= 5; gx++)
      gx ** 2 + (gy - 1.5) ** 2 <= 4.3 ** 2 && out.push({ x: gx, y: gy, s: 1.08 });
    for (let gx = -6; gx <= 6; gx++) out.push({ x: gx, y: 2.4, s: 0.78 });
    for (let gx = -3; gx <= 3; gx++) out.push({ x: gx, y: 3.6, s: 0.65 });
    for (let gx = -2; gx <= 2; gx++) out.push({ x: gx, y: 4.7, s: 0.52 });
    return out;
  }
  makeSun() {
    let out = [];
    for (let gy = -1; gy <= 1; gy++) for (let gx = -1; gx <= 1; gx++) out.push({ x: gx, y: gy, s: 1.15 });
    for (let [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let d of [3, 4, 5]) out.push({ x: dx * d, y: dy * d, s: d === 5 ? 0.86 : 1.05 });
    for (let [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) for (let d of [3, 4]) out.push({ x: dx * d, y: dy * d, s: d === 4 ? 0.86 : 1.02 });
    return out;
  }
  // Returns { knobXOffset, ceramic, dusk, accent }
  evaluate(localT) {
    let p = 0;
    localT < 0.42 ? p = 0 : localT < 1.8 ? p = clamp((localT - 0.42) / 1.38) : localT < 3.65 ? p = 1 : p = 1 - smooth((localT - 3.65) / 0.72);
    let pos = p < 0.25 ? 0.48 * easeInOutQuart(p / 0.25) : p < 0.68 ? 0.48 + 0.04 * ((p - 0.25) / 0.43) : 0.52 + 0.48 * easeInOutQuart((p - 0.68) / 0.32), ceramic = smooth((p - 0.48) / 0.4), dusk = Math.pow(Math.sin(Math.PI * clamp((p - 0.04) / 0.9)), 1.35), accent = mixRGB(mixRGB(COL.cyan, COL.orange, dusk), COL.orange, ceramic);
    return { p, pos, ceramic, dusk, accent, knobXOffset: (pos - 0.5) * 440 };
  }
  renderDots(addDot, ox, oy, localT, state) {
    let { p } = state, kx = ox + state.knobXOffset, q1 = clamp((p - 0.04) / 0.34), q2 = clamp((p - 0.6) / 0.35), second = q2 > 0, gq = second ? q2 : q1, sp = 14 * 1.12;
    for (let part of this.parts) {
      let A = second ? part.pts[1] : part.pts[0], B = second ? part.pts[2] : part.pts[1], q = clamp((gq - part.delay) / (1 - 0.16)), e = easeInOutQuart(q), loose = Math.sin(Math.PI * q), rx = lerp(A.x, B.x, e) * sp, ry = lerp(A.y, B.y, e) * sp, th = part.sw * loose * (second ? -1.35 : 1.35), cs = Math.cos(th), sn = Math.sin(th);
      [rx, ry] = [rx * cs - ry * sn, rx * sn + ry * cs];
      let burst = part.amp * Math.pow(loose, 0.65), len = Math.hypot(A.x, A.y) || 1, x = kx + rx + A.x / len * burst, y = oy + ry + A.y / len * burst, ct = smooth((q - 0.32) / 0.34), col = second ? mixRGB(COL.amber, COL.ink, ct) : mixRGB(COL.white, COL.amber, ct), s = lerp(A.s, B.s, e) * lerp(1, 0.72, loose);
      addDot(x, y, col, 0.96, s);
    }
  }
};

// ../reels/dotkit/opt3-makeover/hardware.js
var P = 9, DOT = 5.4, DOT_R = 1.6, rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
function createMaterials(ctx) {
  let grainCv = document.createElement("canvas");
  grainCv.width = 180, grainCv.height = 180;
  let gctx = grainCv.getContext("2d"), img = gctx.createImageData(180, 180), R = prng(7777);
  for (let i = 0; i < img.data.length; i += 4) {
    let v = R() * 255 | 0;
    img.data[i] = v, img.data[i + 1] = v, img.data[i + 2] = v, img.data[i + 3] = 255;
  }
  gctx.putImageData(img, 0, 0);
  let brushCv = document.createElement("canvas");
  brushCv.width = 256, brushCv.height = 128;
  let bctx = brushCv.getContext("2d"), Rb = prng(8888);
  for (let y = 0; y < 128; y++) {
    let lum = 115 + Math.floor(Rb() * 40);
    bctx.fillStyle = `rgb(${lum},${lum},${lum})`, bctx.fillRect(0, y, 256, 1);
    for (let k = 0; k < 4; k++) {
      let x = Rb() * 256, w = 24 + Rb() * 90, d = Rb() > 0.5 ? 190 : 70;
      bctx.fillStyle = `rgba(${d},${d},${d},0.28)`, bctx.fillRect(x, y, w, 1);
    }
  }
  return {
    grain: ctx.createPattern(grainCv, "repeat"),
    brush: ctx.createPattern(brushCv, "repeat")
  };
}
function drawMicroLED(c, x, y, col, a, sc = 1, cer = 0) {
  if (a <= 0.015) return;
  let s = DOT * sc, r = DOT_R * sc;
  if (c.fillStyle = rgb(col, a), c.beginPath(), c.roundRect(x - s / 2, y - s / 2, s, s, r), c.fill(), cer < 0.72 && a > 0.32) {
    let cs = s * 0.48;
    c.fillStyle = rgb(mixRGB(col, [255, 255, 255], 0.76), a * 0.72 * (1 - cer)), c.beginPath(), c.roundRect(x - cs / 2, y - cs / 2, cs, cs, cs * 0.45), c.fill();
  }
}
function drawTorx(c, x, y, light) {
  c.save();
  let pit = c.createLinearGradient(x - 7, y - 7, x + 7, y + 7);
  pit.addColorStop(0, light ? "#9ca0a8" : "#050608"), pit.addColorStop(1, light ? "#ffffff" : "#383c48"), c.fillStyle = pit, c.beginPath(), c.arc(x, y, 7.2, 0, Math.PI * 2), c.fill(), c.fillStyle = light ? "#d5d7dc" : "#23262e", c.beginPath(), c.arc(x, y, 5.4, 0, Math.PI * 2), c.fill(), c.strokeStyle = light ? "#70747d" : "#0a0b0e", c.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    let a = i * Math.PI / 3;
    c.beginPath(), c.moveTo(x - Math.cos(a) * 2.8, y - Math.sin(a) * 2.8), c.lineTo(x + Math.cos(a) * 2.8, y + Math.sin(a) * 2.8), c.stroke();
  }
  c.restore();
}
function drawBraunGrille(c, cx, cy, light) {
  c.save();
  let rings = [[0, 1], [11.5, 6], [23, 12]];
  for (let [rad, cnt] of rings)
    for (let i = 0; i < cnt; i++) {
      let a = i / cnt * Math.PI * 2 + (rad > 15 ? Math.PI / 12 : 0), px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
      c.fillStyle = light ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.08)", c.beginPath(), c.arc(px, py + 0.9, 2.3, 0, Math.PI * 2), c.fill(), c.fillStyle = light ? "rgba(28,30,36,0.52)" : "rgba(0,0,0,0.82)", c.beginPath(), c.arc(px, py, 2.2, 0, Math.PI * 2), c.fill();
    }
  c.restore();
}
function drawPinholeLED(c, x, y, colRGB, on = 1, light = !1) {
  if (c.save(), c.fillStyle = light ? "rgba(0,0,0,0.22)" : "rgba(0,0,0,0.85)", c.beginPath(), c.arc(x, y, 5.2, 0, Math.PI * 2), c.fill(), on > 0.05) {
    let g = c.createRadialGradient(x, y, 1, x, y, 16);
    g.addColorStop(0, rgb(colRGB, 0.85 * on)), g.addColorStop(1, rgb(colRGB, 0)), c.fillStyle = g, c.beginPath(), c.arc(x, y, 16, 0, Math.PI * 2), c.fill(), c.fillStyle = rgb(mixRGB(colRGB, COL.white, 0.45), on), c.beginPath(), c.arc(x, y, 3.6, 0, Math.PI * 2), c.fill();
  } else
    c.fillStyle = light ? "#a5a7ad" : "#1b1d24", c.beginPath(), c.arc(x, y, 3.4, 0, Math.PI * 2), c.fill();
  c.restore();
}
function drawGlassDomeCap(c, cx, cy, w, h, r, {
  cer = 0,
  dusk = 0,
  accent = COL.cyan,
  press = 0,
  glowStrength = 1
} = {}) {
  let sc = 1 - press * 0.04;
  if (c.save(), c.translate(cx, cy + press * 4), c.scale(sc, sc), glowStrength > 0.02 && cer < 0.85) {
    let pg = c.createRadialGradient(-w * 0.08, h * 0.14, w * 0.15, 0, h * 0.08, w * 0.88);
    pg.addColorStop(0, rgb(accent, 0.62 * glowStrength * (1 - cer * 0.75))), pg.addColorStop(1, rgb(accent, 0)), c.fillStyle = pg, c.beginPath(), c.ellipse(0, h * 0.08, w * 0.88, h * 0.82, 0, 0, Math.PI * 2), c.fill();
  }
  c.save(), c.shadowColor = cer > 0.5 ? "rgba(35,38,52,0.24)" : "rgba(0,0,0,0.88)", c.shadowBlur = lerp(30, 12, press), c.shadowOffsetY = lerp(14, 4, press), c.fillStyle = cer > 0.5 ? "#e4e2dc" : "#121318", c.beginPath(), c.roundRect(-w / 2, -h / 2, w, h, r), c.fill(), c.restore();
  let topC = mixRGB([92, 95, 108], [254, 253, 250], cer), midC = mixRGB([52, 54, 63], [244, 242, 237], cer), botC = mixRGB([26, 28, 34], [224, 220, 213], cer);
  dusk > 0.01 && (topC = mixRGB(topC, [142, 122, 162], dusk * 0.68), midC = mixRGB(midC, [96, 82, 118], dusk * 0.68), botC = mixRGB(botC, [56, 46, 74], dusk * 0.68));
  let kg = c.createLinearGradient(-w * 0.35, -h * 0.45, w * 0.35, h * 0.5);
  if (kg.addColorStop(0, rgb(topC)), kg.addColorStop(0.46, rgb(midC)), kg.addColorStop(1, rgb(botC)), c.fillStyle = kg, c.beginPath(), c.roundRect(-w / 2, -h / 2, w, h, r), c.fill(), cer < 0.75) {
    let spec = c.createRadialGradient(-w * 0.18, -h * 0.36, 4, -w * 0.1, -h * 0.25, w * 0.72);
    spec.addColorStop(0, `rgba(255,255,255,${(0.2 * (1 - cer)).toFixed(3)})`), spec.addColorStop(0.55, "rgba(255,255,255,0)"), c.fillStyle = spec, c.beginPath(), c.roundRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4, r - 2), c.fill();
  }
  if (c.save(), cer < 0.55) {
    c.shadowColor = rgb(accent, 0.92 * glowStrength), c.shadowBlur = 18;
    let rg = c.createLinearGradient(w * 0.45, -h * 0.45, -w * 0.45, h * 0.45);
    rg.addColorStop(0, "rgba(255,255,255,0.22)"), rg.addColorStop(0.55, rgb(accent, 0.72 * glowStrength)), rg.addColorStop(1, rgb(mixRGB(accent, COL.white, 0.75), 0.96 * glowStrength)), c.strokeStyle = rg, c.lineWidth = 3, c.beginPath(), c.roundRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3, r - 1.5), c.stroke();
  } else {
    let rg = c.createLinearGradient(-w * 0.45, h * 0.45, w * 0.45, -h * 0.45);
    rg.addColorStop(0, "rgba(0,0,0,0.06)"), rg.addColorStop(0.65, rgb(accent, 0.35)), rg.addColorStop(1, rgb(mixRGB(accent, COL.white, 0.4), 0.75)), c.strokeStyle = rg, c.lineWidth = 2.6, c.beginPath(), c.roundRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3, r - 1.5), c.stroke();
  }
  c.restore(), c.restore();
}
function drawMachinedBody(ctx, mats, opts, drawInterior) {
  let {
    cx = 540,
    cy = 950,
    w,
    h,
    r,
    mat = "obsidian",
    acc = COL.orange,
    spill = 0.75,
    cer = 0,
    dusk = 0,
    press = 0,
    screws = !0,
    knurlAng = null,
    engraveLeft = "",
    engraveRight = "",
    pinhole = null,
    grilleAt = null,
    nothingTraces = !1,
    hazardStrip = !1
  } = opts, isLight = mat === "titanium" || mat === "chalk" || mat === "ceramic" && cer > 0.5, bx = cx - w / 2, by = cy - h / 2;
  if (ctx.save(), ctx.translate(cx, cy), ctx.scale(1 - press * 0.02, 1 - press * 0.02), ctx.translate(-cx, -cy), ctx.save(), ctx.shadowColor = isLight && cer > 0.5 ? "rgba(30,28,24,0.22)" : "rgba(0,0,0,0.85)", ctx.shadowBlur = 74, ctx.shadowOffsetY = 34, ctx.fillStyle = "#090a0d", ctx.beginPath(), ctx.roundRect(bx, by, w, h, r), ctx.fill(), ctx.shadowBlur = 18, ctx.shadowOffsetY = 8, ctx.shadowColor = isLight && cer > 0.5 ? "rgba(30,28,24,0.16)" : "rgba(0,0,0,0.75)", ctx.fill(), ctx.restore(), knurlAng !== null) {
    ctx.save(), ctx.translate(cx, cy);
    let N = 60, rad = w / 2 + 5;
    for (let i = 0; i < N; i++) {
      let a = i / N * Math.PI * 2 + knurlAng * 0.55, lit = Math.cos(a + 2.15) * 0.5 + 0.5;
      ctx.save(), ctx.rotate(a);
      let shade = Math.round(lerp(20, 88, lit));
      ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 7})`, ctx.beginPath(), ctx.roundRect(rad - 11, -3.4, 13, 6.8, 2.5), ctx.fill(), lit > 0.55 && (ctx.fillStyle = `rgba(255,255,255,${((lit - 0.55) * 0.55).toFixed(3)})`, ctx.fillRect(rad - 2, -2, 2.5, 4)), ctx.restore();
    }
    ctx.restore();
  }
  let bg = ctx.createLinearGradient(bx, by, bx, by + h);
  if (mat === "titanium")
    bg.addColorStop(0, "#EAECF0"), bg.addColorStop(0.42, "#D3D6DC"), bg.addColorStop(0.85, "#B8BCC5"), bg.addColorStop(1, "#A4A8B2");
  else if (mat === "chalk")
    bg.addColorStop(0, "#F7F5EF"), bg.addColorStop(0.5, "#ECE9E0"), bg.addColorStop(1, "#D8D4C9");
  else if (mat === "nothing")
    bg.addColorStop(0, "#2A2D36"), bg.addColorStop(0.5, "#1A1C23"), bg.addColorStop(1, "#101217");
  else if (mat === "ceramic") {
    let t0 = mixRGB([48, 51, 60], [250, 248, 243], cer), t1 = mixRGB([26, 28, 34], [238, 235, 228], cer), t2 = mixRGB([16, 17, 21], [218, 214, 206], cer);
    dusk > 0.01 && (t0 = mixRGB(t0, [104, 86, 118], dusk * 0.65), t1 = mixRGB(t1, [66, 54, 80], dusk * 0.65), t2 = mixRGB(t2, [40, 32, 52], dusk * 0.65)), bg.addColorStop(0, rgb(t0)), bg.addColorStop(0.55, rgb(t1)), bg.addColorStop(1, rgb(t2));
  } else
    bg.addColorStop(0, "#323540"), bg.addColorStop(0.45, "#1D1F26"), bg.addColorStop(1, "#111217");
  if (ctx.fillStyle = bg, ctx.beginPath(), ctx.roundRect(bx, by, w, h, r), ctx.fill(), ctx.save(), ctx.beginPath(), ctx.roundRect(bx, by, w, h, r), ctx.clip(), ctx.globalAlpha = mat === "titanium" ? 0.085 : isLight ? 0.028 : 0.055, ctx.fillStyle = mat === "titanium" || mat === "obsidian" ? mats.brush : mats.grain, ctx.fillRect(bx, by, w, h), (mat === "nothing" || nothingTraces) && (ctx.globalAlpha = 1, ctx.strokeStyle = "rgba(255,255,255,0.07)", ctx.lineWidth = 14, ctx.beginPath(), ctx.roundRect(bx + 7, by + 7, w - 14, h - 14, r - 6), ctx.stroke(), ctx.strokeStyle = "rgba(180,192,212,0.16)", ctx.lineWidth = 1.5, ctx.beginPath(), ctx.moveTo(bx + 26, by + 46), ctx.lineTo(bx + 76, by + 46), ctx.lineTo(bx + 94, by + 28), ctx.moveTo(bx + w - 26, by + h - 46), ctx.lineTo(bx + w - 82, by + h - 46), ctx.lineTo(bx + w - 100, by + h - 28), ctx.moveTo(bx + 32, by + h - 30), ctx.lineTo(bx + 112, by + h - 30), ctx.stroke(), ctx.fillStyle = "rgba(210,220,235,0.22)", ctx.fillRect(bx + 92, by + 25, 7, 5), ctx.fillRect(bx + w - 104, by + h - 31, 7, 5)), hazardStrip) {
    ctx.globalAlpha = 0.92, ctx.fillStyle = "#FF4F17";
    for (let sx = bx + 44; sx < bx + 132; sx += 15)
      ctx.beginPath(), ctx.moveTo(sx, by + 24), ctx.lineTo(sx + 7, by + 24), ctx.lineTo(sx + 13, by + 12), ctx.lineTo(sx + 6, by + 12), ctx.closePath(), ctx.fill();
  }
  !isLight && spill > 0.05 && (ctx.globalAlpha = 1, ctx.strokeStyle = rgb(acc, spill * 0.22), ctx.lineWidth = 5, ctx.beginPath(), ctx.roundRect(bx + 2.5, by + 2.5, w - 5, h - 5, r - 2), ctx.stroke()), ctx.restore();
  let chG = ctx.createLinearGradient(bx, by, bx, by + h);
  if (chG.addColorStop(0, isLight ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.32)"), chG.addColorStop(0.25, isLight ? "rgba(255,255,255,0.24)" : "rgba(255,255,255,0.05)"), chG.addColorStop(1, isLight ? "rgba(28,32,40,0.24)" : "rgba(0,0,0,0.72)"), ctx.strokeStyle = chG, ctx.lineWidth = 2.2, ctx.beginPath(), ctx.roundRect(bx + 1.1, by + 1.1, w - 2.2, h - 2.2, r - 1), ctx.stroke(), screws && r < Math.min(w, h) * 0.42) {
    let off = 0.293 * r + 15.5;
    drawTorx(ctx, bx + off, by + off, isLight), drawTorx(ctx, bx + w - off, by + off, isLight), drawTorx(ctx, bx + off, by + h - off, isLight), drawTorx(ctx, bx + w - off, by + h - off, isLight);
  }
  (engraveLeft || engraveRight) && (ctx.save(), ctx.font = '700 12.5px "SF Mono", Menlo, monospace', ctx.fillStyle = isLight ? "rgba(28,32,38,0.58)" : "rgba(232,238,248,0.46)", engraveLeft && (ctx.textAlign = "left", ctx.fillText(engraveLeft, bx + 44, by + 22)), engraveRight && (ctx.textAlign = "right", ctx.fillText(engraveRight, bx + w - 44, by + 22)), ctx.restore()), grilleAt && drawBraunGrille(ctx, cx + grilleAt.x, cy + grilleAt.y, isLight), pinhole && drawPinholeLED(ctx, cx + pinhole.x, cy + pinhole.y, pinhole.col, pinhole.on, isLight), knurlAng !== null && (ctx.save(), ctx.translate(cx, cy), ctx.rotate(knurlAng), ctx.fillStyle = "#FF4F17", ctx.shadowColor = "#FF4F17", ctx.shadowBlur = 12, ctx.beginPath(), ctx.roundRect(w / 2 - 26, -4, 18, 8, 4), ctx.fill(), ctx.restore()), drawInterior(bx, by, w, h), ctx.restore();
}
function drawOpticalWell(ctx, ledCv, lctx, bloomCv, bctx, {
  x,
  y,
  w,
  h,
  r,
  cer = 0,
  spill = 0.85,
  pitch = P
}, renderLEDs) {
  ctx.save(), ctx.beginPath(), ctx.roundRect(x, y, w, h, r);
  let wg = ctx.createLinearGradient(x, y, x, y + h);
  wg.addColorStop(0, cer > 0.5 ? "#dcd9d1" : "#040507"), wg.addColorStop(1, cer > 0.5 ? "#ece9e1" : "#0f1116"), ctx.fillStyle = wg, ctx.fill(), ctx.clip(), ctx.fillStyle = cer > 0.5 ? "rgba(24,26,32,0.068)" : "rgba(255,255,255,0.032)";
  let cx = x + w / 2, cy = y + h / 2, c0 = Math.floor((x - cx) / pitch), c1 = Math.ceil((x + w - cx) / pitch), r0 = Math.floor((y - cy) / pitch), r1 = Math.ceil((y + h - cy) / pitch);
  for (let rr = r0; rr <= r1; rr++) {
    let py = cy + rr * pitch;
    for (let cc = c0; cc <= c1; cc++)
      ctx.fillRect(cx + cc * pitch - 1.9, py - 1.9, 3.8, 3.8);
  }
  lctx.clearRect(0, 0, ledCv.width, ledCv.height), renderLEDs((lx, ly, col, a, sc = 1) => drawMicroLED(lctx, lx, ly, col, a, sc, cer), ctx);
  let bAmt = (1 - cer * 0.88) * spill;
  bAmt > 0.04 && (bctx.clearRect(0, 0, bloomCv.width, bloomCv.height), bctx.drawImage(ledCv, 0, 0, bloomCv.width, bloomCv.height), ctx.save(), ctx.globalCompositeOperation = "lighter", ctx.filter = "blur(11px) saturate(1.5)", ctx.globalAlpha = 0.62 * bAmt, ctx.drawImage(bloomCv, 0, 0, ledCv.width, ledCv.height), ctx.filter = "blur(3.5px) saturate(1.3)", ctx.globalAlpha = 0.42 * bAmt, ctx.drawImage(bloomCv, 0, 0, ledCv.width, ledCv.height), ctx.restore()), ctx.drawImage(ledCv, 0, 0);
  let sh = ctx.createLinearGradient(x, y, x + w * 0.65, y + h * 0.72);
  sh.addColorStop(0, cer > 0.5 ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.062)"), sh.addColorStop(0.38, "rgba(255,255,255,0)"), sh.addColorStop(1, "rgba(0,0,0,0.14)"), ctx.fillStyle = sh, ctx.fillRect(x, y, w, h), ctx.strokeStyle = cer > 0.5 ? "rgba(30,28,24,0.16)" : "rgba(0,0,0,0.92)", ctx.lineWidth = 12, ctx.shadowColor = cer > 0.5 ? "rgba(30,28,24,0.18)" : "rgba(0,0,0,0.96)", ctx.shadowBlur = 16, ctx.shadowOffsetY = 7, ctx.beginPath(), ctx.roundRect(x - 3, y - 3, w + 6, h + 6, r + 2), ctx.stroke(), ctx.shadowBlur = 0, ctx.shadowOffsetY = 0, ctx.strokeStyle = cer > 0.5 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.09)", ctx.lineWidth = 1.5, ctx.beginPath(), ctx.roundRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, r - 0.75), ctx.stroke(), ctx.restore();
}

// src/te-base.js
var audioCtx = null;
function ac() {
  if (typeof window > "u" || window.__TE_MUTE) return null;
  if (!audioCtx) {
    let C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    audioCtx = new C();
  }
  return audioCtx.state === "suspended" && audioCtx.resume().catch(() => {
  }), audioCtx;
}
var SFX = {
  thock(pitch = 1, vol = 0.24) {
    let c = ac();
    if (!c) return;
    let now = c.currentTime, osc = c.createOscillator(), g = c.createGain();
    osc.type = "sine", osc.frequency.setValueAtTime(195 * pitch, now), osc.frequency.exponentialRampToValueAtTime(58 * pitch, now + 0.055), g.gain.setValueAtTime(vol, now), g.gain.exponentialRampToValueAtTime(1e-3, now + 0.075), osc.connect(g).connect(c.destination), osc.start(now), osc.stop(now + 0.08);
    let buf = c.createBuffer(1, Math.floor(c.sampleRate * 0.018), c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 3e-3));
    let src = c.createBufferSource(), f = c.createBiquadFilter(), ng = c.createGain();
    src.buffer = buf, f.type = "bandpass", f.frequency.value = 2800 * pitch, f.Q.value = 1.2, ng.gain.value = vol * 0.65, src.connect(f).connect(ng).connect(c.destination), src.start(now);
  },
  detent(step = 0, vol = 0.14) {
    let c = ac();
    if (!c) return;
    let now = c.currentTime, p = 1 + step % 16 * 0.035, osc = c.createOscillator(), g = c.createGain();
    osc.type = "triangle", osc.frequency.setValueAtTime(1600 * p, now), osc.frequency.exponentialRampToValueAtTime(420 * p, now + 0.014), g.gain.setValueAtTime(vol, now), g.gain.exponentialRampToValueAtTime(1e-3, now + 0.018), osc.connect(g).connect(c.destination), osc.start(now), osc.stop(now + 0.02);
  },
  chime(freqs = [523.25, 659.25, 783.99], vol = 0.11) {
    let c = ac();
    if (!c) return;
    let now = c.currentTime;
    freqs.forEach((f, idx) => {
      let osc = c.createOscillator(), g = c.createGain();
      osc.type = "sine", osc.frequency.setValueAtTime(f, now + idx * 0.04), g.gain.setValueAtTime(1e-4, now + idx * 0.04), g.gain.linearRampToValueAtTime(vol / Math.sqrt(freqs.length), now + idx * 0.04 + 8e-3), g.gain.exponentialRampToValueAtTime(5e-4, now + idx * 0.04 + 0.42), osc.connect(g).connect(c.destination), osc.start(now + idx * 0.04), osc.stop(now + idx * 0.04 + 0.45);
    });
  },
  shred(dur = 0.72, vol = 0.16) {
    let c = ac();
    if (!c) return;
    let now = c.currentTime, len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      let t = i / c.sampleRate, env = Math.sin(Math.PI * t / dur) ** 0.7;
      d[i] = (Math.random() * 2 - 1) * (0.4 + 0.6 * Math.sin(2 * Math.PI * 46 * t) ** 2) * env;
    }
    let src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = buf, f.type = "bandpass", f.frequency.value = 2400, f.Q.value = 1.4, g.gain.value = vol, src.connect(f).connect(g).connect(c.destination), src.start(now);
  },
  bump(vol = 0.22) {
    this.thock(0.68, vol), setTimeout(() => this.thock(0.6, vol * 0.75), 90);
  },
  drum(pad = 0, vol = 0.22) {
    let c = ac();
    if (!c) return;
    let now = c.currentTime;
    if (pad === 0) {
      let o = c.createOscillator(), g = c.createGain();
      o.frequency.setValueAtTime(160, now), o.frequency.exponentialRampToValueAtTime(46, now + 0.12), g.gain.setValueAtTime(vol * 1.4, now), g.gain.exponentialRampToValueAtTime(1e-3, now + 0.24), o.connect(g).connect(c.destination), o.start(now), o.stop(now + 0.25);
    } else pad === 1 ? this.thock(1.45, vol) : pad === 2 ? this.chime([293.66, 349.23, 440, 523.25], vol * 0.9) : this.chime([659.25, 880], vol * 0.85);
  }
}, TEHardwareElement = class extends HTMLElement {
  constructor({ vw = 1e3, vh = 640, fill = 0.9, drag = !1 } = {}) {
    super(), this._vw = vw, this._vh = vh, this._defaultFill = fill, this._drag = drag, this._checked = !1, this._value = 0, this._raf = 0, this._vis = !0, this._lastTs = 0, this._clock = 0, this._awakeUntil = 0;
    let root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>:host{display:block;position:relative;overflow:hidden;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;outline:none}${drag ? ":host{touch-action:none}" : ""}canvas{display:block;width:100%;height:100%}</style><canvas></canvas>`, this._cv = root.querySelector("canvas"), this._ctx = this._cv.getContext("2d"), this._ledCv = document.createElement("canvas"), this._ledCv.width = vw, this._ledCv.height = vh, this._lctx = this._ledCv.getContext("2d"), this._bloomCv = document.createElement("canvas"), this._bloomCv.width = vw >> 2, this._bloomCv.height = vh >> 2, this._bctx = this._bloomCv.getContext("2d"), this._mats = createMaterials(this._ctx), this._stage = document.createElement("canvas"), this._stage.width = vw, this._stage.height = vh, this._sctx = this._stage.getContext("2d");
  }
  get checked() {
    return this._checked;
  }
  set checked(v) {
    let b = !!v;
    b !== this._checked && this._setChecked(b, !1);
  }
  get value() {
    return this._value;
  }
  set value(v) {
    this._value = v, this.wake(1.5);
  }
  _setChecked(b, emit = !0) {
    this._checked = b, this.toggleAttribute("checked", b), this.wake(2.5), emit && this.dispatchEvent(new CustomEvent("change", { detail: { checked: this._checked, value: this._value }, bubbles: !0, composed: !0 }));
  }
  toggle(user = !1) {
    this._onToggle(user);
  }
  _onToggle(_user) {
    this._setChecked(!this._checked, !0);
  }
  // Convert client pointer coords into virtual stage coords (0..vw, 0..vh)
  _toStage(e) {
    let r = this._cv.getBoundingClientRect(), fill = parseFloat(this.getAttribute("fill")) || this._defaultFill, sc = Math.min(r.width * fill / this._vw, r.height * fill / this._vh), x = (e.clientX - r.left - r.width / 2) / sc + this._vw / 2, y = (e.clientY - r.top - r.height / 2) / sc + this._vh / 2;
    return { x, y, cx: this._vw / 2, cy: this._vh / 2 };
  }
  connectedCallback() {
    this.hasAttribute("tabindex") || this.setAttribute("tabindex", "0"), this.hasAttribute("checked") && (this._checked = !0), this._ro = new ResizeObserver(() => {
      this._resize(), this._drawNow();
    }), this._ro.observe(this), this._io = new IntersectionObserver((ents) => {
      this._vis = ents[0]?.isIntersecting ?? !0, this._vis ? this._ensureLoop() : this._raf && (cancelAnimationFrame(this._raf), this._raf = 0);
    }, { threshold: 0.02 }), this._io.observe(this), this._bindInput(), this._resize(), this._onMount(), this.wake(0.8);
  }
  disconnectedCallback() {
    this._raf && (cancelAnimationFrame(this._raf), this._raf = 0), this._ro?.disconnect(), this._io?.disconnect();
  }
  _onMount() {
  }
  _bindInput() {
    this.addEventListener("keydown", (e) => {
      (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.toggle(!0));
    }), this._drag || this.addEventListener("click", (e) => {
      let pt = this._toStage(e);
      this._onClick ? this._onClick(pt) : this.toggle(!0);
    });
  }
  _resize() {
    let r = this.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
    (this._cv.width !== w || this._cv.height !== h) && (this._cv.width = w, this._cv.height = h);
  }
  wake(seconds = 2) {
    this._awakeUntil = Math.max(this._awakeUntil, performance.now() + seconds * 1e3), this._ensureLoop();
  }
  _isContinuous() {
    return !1;
  }
  _ensureLoop() {
    if (!this._vis || this._raf) return;
    this._lastTs = performance.now();
    let loop = (ts) => {
      if (this._raf = 0, !this._vis) return;
      let dt = Math.min(0.05, Math.max(1e-3, (ts - this._lastTs) / 1e3));
      this._lastTs = ts, this._clock += dt, this._step(dt, this._clock), this._drawNow(), (this._isContinuous() || ts < this._awakeUntil) && (this._raf = requestAnimationFrame(loop));
    };
    this._raf = requestAnimationFrame(loop);
  }
  _step(_dt, _t) {
  }
  _paintBg(ctx, w, h, { cer = 0, dusk = 0, acc = COL.orange, spill = 0.68 } = {}) {
    let bg0 = mixRGB([24, 26, 33], [238, 235, 229], cer), bg1 = mixRGB([8, 9, 12], [214, 210, 202], cer);
    dusk > 0.01 && (bg0 = mixRGB(bg0, [74, 52, 78], dusk * 0.72), bg1 = mixRGB(bg1, [22, 16, 28], dusk * 0.72));
    let g = ctx.createRadialGradient(w / 2, h * 0.42, 20, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, rgb(bg0)), g.addColorStop(1, rgb(bg1)), ctx.fillStyle = g, ctx.fillRect(0, 0, w, h), ctx.save(), ctx.strokeStyle = cer > 0.5 ? "rgba(20,22,28,0.045)" : "rgba(255,255,255,0.026)", ctx.lineWidth = 1;
    let step = Math.max(24, Math.round(Math.min(w, h) / 12));
    ctx.beginPath();
    for (let x = w / 2 % step; x < w; x += step)
      ctx.moveTo(x, 0), ctx.lineTo(x, h);
    for (let y = h / 2 % step; y < h; y += step)
      ctx.moveTo(0, y), ctx.lineTo(w, y);
    if (ctx.stroke(), ctx.restore(), spill > 0.02 && cer < 0.85) {
      let sp = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.min(w, h) * 0.62);
      sp.addColorStop(0, rgb(acc, spill * 0.42 * (1 - cer * 0.72))), sp.addColorStop(1, rgb(acc, 0)), ctx.fillStyle = sp, ctx.fillRect(0, 0, w, h);
    }
  }
  _drawNow() {
    let w = this._cv.width, h = this._cv.height;
    if (!w || !h) return;
    let ctx = this._ctx, sctx = this._sctx;
    sctx.clearRect(0, 0, this._vw, this._vh);
    let bgState = this._renderHardware(sctx, this._vw / 2, this._vh / 2, this._clock) || {};
    this._paintBg(ctx, w, h, bgState);
    let fill = parseFloat(this.getAttribute("fill")) || this._defaultFill, sc = Math.min(w * fill / this._vw, h * fill / this._vh), dw = this._vw * sc, dh = this._vh * sc;
    ctx.drawImage(this._stage, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }
};
function defineOnce(tag, cls) {
  typeof customElements < "u" && !customElements.get(tag) && customElements.define(tag, cls);
}

// src/te-daybreak.js
var TEDaybreak = class extends TEHardwareElement {
  constructor() {
    super({ vw: 960, vh: 500, fill: 0.92 }), this._sim = new DaybreakSim(), this._pos = 0, this._target = 0;
  }
  _onMount() {
    this.hasAttribute("checked") && (this._checked = !0, this._pos = this._target = 1);
  }
  _isContinuous() {
    return Math.abs(this._target - this._pos) > 2e-3;
  }
  _onToggle(user) {
    let next = !this._checked;
    this._target = next ? 1 : 0, user && (SFX.thock(next ? 1.15 : 0.82), next && setTimeout(() => SFX.chime([311.13, 392, 466.16, 587.33, 783.99], 0.11), 160)), this._setChecked(next, !0);
  }
  _step(dt) {
    let spd = this._target > this._pos ? 0.95 : 1.15;
    this._pos < this._target ? this._pos = Math.min(this._target, this._pos + dt * spd) : this._pos > this._target && (this._pos = Math.max(this._target, this._pos - dt * spd));
  }
  _renderHardware(ctx, cx, cy, t) {
    let lt = 0.25 + this._pos * 2.15, ds = this._sim.evaluate(lt);
    return drawMachinedBody(ctx, this._mats, {
      cx,
      cy,
      w: 852,
      h: 384,
      r: 192,
      mat: "ceramic",
      acc: ds.accent,
      spill: 0.92,
      cer: ds.ceramic,
      dusk: ds.dusk,
      screws: !1
    }, (bx, by, w, h) => {
      drawOpticalWell(ctx, this._ledCv, this._lctx, this._bloomCv, this._bctx, {
        x: bx + 34,
        y: by + 34,
        w: w - 34 * 2,
        h: h - 34 * 2,
        r: (h - 34 * 2) / 2,
        cer: ds.ceramic,
        spill: 0.95,
        pitch: P
      }, (add) => {
        let kx = cx + ds.knobXOffset * 0.96;
        drawGlassDomeCap(ctx, kx, cy, 276, 276, 138, { cer: ds.ceramic, dusk: ds.dusk, accent: ds.accent, glowStrength: 1.05 }), this._sim.renderDots((x, y, col, a, s) => {
          let rx = kx + (x - (cx + ds.knobXOffset)) * 0.85, ry = cy + (y - cy) * 0.85;
          add(rx, ry, col, a, s * 1.25);
        }, cx, cy, t, ds);
      });
    }), { cer: ds.ceramic, dusk: ds.dusk, acc: ds.accent, spill: 0.88 };
  }
};
defineOnce("te-daybreak", TEDaybreak);
export {
  TEDaybreak
};
