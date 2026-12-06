"use client";

import React, { useEffect, useRef, useState } from "react";

const STAR_COUNT = 260;
const CYCLE = 16;
const IMPACT_AT = 8 + 1.5 / 2.75;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const bounce = (t) => {
  const n = 7.5625;
  const d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) {
    t -= 1.5 / d;
    return n * t * t + 0.75;
  }
  if (t < 2.5 / d) {
    t -= 2.25 / d;
    return n * t * t + 0.9375;
  }
  t -= 2.625 / d;
  return n * t * t + 0.984375;
};

const samplePoly = (poly, count) => {
  const lens = [];
  let total = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    lens.push(l);
    total += l;
  }
  const out = [];
  for (let k = 0; k < count; k++) {
    let d = (k / count) * total;
    let i = 0;
    while (d > lens[i]) {
      d -= lens[i];
      i++;
    }
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const f = d / lens[i];
    out.push({ x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f });
  }
  return out;
};

const buildLaptop = (w) => {
  const W = Math.min(w * 0.5, 520);
  const sh = W * 0.6;
  const oy = -sh * 0.5 - W * 0.03;
  const ins = W * 0.04;
  const shift = (p) => p.map(([x, y]) => [x, y + oy]);
  const screen = shift([
    [-W / 2, -sh],
    [W / 2, -sh],
    [W / 2, 0],
    [-W / 2, 0],
  ]);
  const inner = shift([
    [-W / 2 + ins, -sh + ins],
    [W / 2 - ins, -sh + ins],
    [W / 2 - ins, -ins],
    [-W / 2 + ins, -ins],
  ]);
  const base = shift([
    [-W / 2, 0],
    [W / 2, 0],
    [W * 0.58, W * 0.05],
    [-W * 0.58, W * 0.05],
  ]);
  const pts = [
    ...samplePoly(screen, 100),
    ...samplePoly(inner, 70),
    ...samplePoly(base, 60),
  ];
  return {
    W,
    sh,
    pts,
    polys: [screen, inner, base],
    mid: oy - sh / 2,
    baseY: oy + W * 0.05,
    screenTop: oy - sh,
  };
};

const COLORS = ["#22d3ee", "#818cf8", "#e0f2fe", "#06b6d4"];

const BgAnimations = () => {
  const [isMobile, setIsMobile] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let lp = buildLaptop(window.innerWidth);
    let nebula = null;
    let scrollY = window.scrollY;
    let raf = 0;
    let last = performance.now();
    let t = 0;
    let fired = false;
    let emitAcc = 0;
    const sparks = [];

    const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
      x: (Math.random() * 2 - 1) * 1,
      y: (Math.random() * 2 - 1) * 1,
      z: Math.random() * 0.97 + 0.03,
      d: Math.random() * 0.4,
      color: COLORS[i % COLORS.length],
      tx: 0,
      ty: 0,
    }));

    const buildNebula = () => {
      const n = document.createElement("canvas");
      n.width = Math.floor(w * dpr);
      n.height = Math.floor(h * dpr);
      const g = n.getContext("2d");
      g.fillStyle = "#020617";
      g.fillRect(0, 0, n.width, n.height);
      const blobs = [
        [0.2, 0.25, 0.45, "6,182,212", 0.2],
        [0.82, 0.75, 0.5, "99,102,241", 0.18],
        [0.68, 0.18, 0.35, "8,145,178", 0.14],
      ];
      blobs.forEach(([bx, by, br, rgb, a]) => {
        const r = Math.max(n.width, n.height) * br;
        const gr = g.createRadialGradient(
          n.width * bx,
          n.height * by,
          0,
          n.width * bx,
          n.height * by,
          r
        );
        gr.addColorStop(0, `rgba(${rgb},${a})`);
        gr.addColorStop(1, `rgba(${rgb},0)`);
        g.fillStyle = gr;
        g.fillRect(0, 0, n.width, n.height);
      });
      nebula = n;
    };

    const assignTargets = () => {
      stars.forEach((s, i) => {
        const p = lp.pts[i % lp.pts.length];
        s.tx = p.x;
        s.ty = p.y;
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lp = buildLaptop(w);
      assignTargets();
      buildNebula();
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onVisibility = () => {
      last = performance.now();
    };

    const spawn = (x, y, vx, vy, life) => {
      if (sparks.length > 160) return;
      sparks.push({ x, y, vx, vy, life, max: life });
    };

    const draw = (dt, now) => {
      t = (t + dt) % CYCLE;
      if (t < 1) fired = false;

      const cx = w / 2;
      const cy = h / 2 - clamp(scrollY * 0.05, 0, 80);
      const highY = -h * 0.28;

      let c = 0;
      let offY = highY;
      if (t < 5) {
        c = 0;
        offY = highY;
      } else if (t < 8) {
        c = easeInOut((t - 5) / 3);
        offY = highY;
      } else if (t < 9.5) {
        c = 1;
        offY = highY * (1 - bounce((t - 8) / 1.5));
      } else if (t < 12) {
        c = 1;
        offY = 0;
      } else if (t < 14.5) {
        c = 1 - easeInOut((t - 12) / 2.5);
        offY = 0;
      } else {
        c = 0;
        offY = 0;
      }

      if (t >= IMPACT_AT && !fired && t < 9.5) {
        fired = true;
        for (let i = 0; i < 36; i++) {
          spawn(
            cx + (Math.random() - 0.5) * lp.W * 1.1,
            cy + offY + lp.baseY,
            (Math.random() - 0.5) * 260,
            -Math.random() * 150,
            0.8 + Math.random() * 0.6
          );
        }
      }

      const age = t - IMPACT_AT;

      if (t >= 9.5 && t < 12) {
        emitAcc += dt * 40;
        while (emitAcc >= 1) {
          emitAcc -= 1;
          spawn(
            cx + (Math.random() - 0.5) * lp.W * 0.8,
            cy + offY + lp.mid + (Math.random() - 0.5) * lp.sh * 0.5,
            (Math.random() - 0.5) * 60,
            -(40 + Math.random() * 120),
            1.2 + Math.random()
          );
        }
      }

      ctx.drawImage(nebula, 0, 0, w, h);

      const k = Math.max(w, h) * 0.35;
      const speed = 0.22 * (1 - c * 0.9);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z -= dt * speed;
        let sx = cx + (s.x / s.z) * k;
        let sy = cy + (s.y / s.z) * k;
        if (s.z < 0.03 || sx < -50 || sx > w + 50 || sy < -50 || sy > h + 50) {
          s.x = Math.random() * 2 - 1;
          s.y = Math.random() * 2 - 1;
          s.z = 1;
          sx = cx + (s.x / s.z) * k;
          sy = cy + (s.y / s.z) * k;
        }

        const cc = easeInOut(clamp(c * 1.4 - s.d, 0, 1));
        let px = sx;
        let py = sy;
        let size = (1 - s.z) * 2 + 0.4;
        let alpha = clamp(1 - s.z + 0.25, 0, 1);

        if (cc > 0) {
          const tx = cx + s.tx;
          const ty = cy + offY + s.ty;
          const jit = (1 - cc) * 6 + 0.6;
          px = sx + (tx - sx) * cc + Math.sin(now * 2 + i) * jit * 0.3;
          py = sy + (ty - sy) * cc + Math.cos(now * 2.3 + i) * jit * 0.3;
          size = size + cc * 0.9;
          alpha = alpha + (1 - alpha) * cc;
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, 6.2832);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (c > 0.7) {
        const ly = cy + offY;
        const halo = clamp((c - 0.7) / 0.3, 0, 1);
        const hg = ctx.createRadialGradient(
          cx,
          ly + lp.mid,
          0,
          cx,
          ly + lp.mid,
          lp.W * 0.9
        );
        hg.addColorStop(0, "rgba(34,211,238,0.22)");
        hg.addColorStop(1, "rgba(34,211,238,0)");
        ctx.globalAlpha = halo;
        ctx.fillStyle = hg;
        ctx.fillRect(cx - lp.W, ly + lp.mid - lp.W, lp.W * 2, lp.W * 2);

        const flash = age >= 0 && age < 0.35 ? (1 - age / 0.35) * 0.25 : 0;
        const pulse = 0.07 + 0.04 * Math.sin(now * 2);
        ctx.globalAlpha = 1;
        ctx.fillStyle = `rgba(6,182,212,${halo * pulse + flash})`;
        ctx.fillRect(cx - lp.W / 2, ly + lp.screenTop, lp.W, lp.sh);

        const ea = clamp((c - 0.75) / 0.25, 0, 1) * 0.45;
        ctx.strokeStyle = `rgba(34,211,238,${ea})`;
        ctx.lineWidth = 1;
        lp.polys.forEach((poly) => {
          ctx.beginPath();
          poly.forEach(([x, y], idx) => {
            if (idx === 0) ctx.moveTo(cx + x, ly + y);
            else ctx.lineTo(cx + x, ly + y);
          });
          ctx.closePath();
          ctx.stroke();
        });
      }

      if (age >= 0 && age < 1.4) {
        const p = age / 1.4;
        const r = lp.W * 0.2 + p * lp.W * 1.1;
        ctx.strokeStyle = `rgba(103,232,249,${(1 - p) * 0.7})`;
        ctx.lineWidth = 2 * (1 - p) + 0.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy + lp.baseY, r, r * 0.22, 0, 0, 6.2832);
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life -= dt;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        p.vy += 60 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        ctx.fillStyle = `rgba(165,243,252,${clamp(p.life / p.max, 0, 1)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4, 0, 6.2832);
        ctx.fill();
      }
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(dt, now / 1000);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
        background: "#020617",
        transform: "translateZ(0)",
        willChange: "transform",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
};

export default BgAnimations;