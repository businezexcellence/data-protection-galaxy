"use client";

// components/home/AiCore.tsx
// Animated "AI core" for the home page hero: a rotating 3D network globe with
// travelling signals, orbit rings with satellites, a pulsing glow and a few
// floating icons. Drawn on a <canvas> with no extra libraries, so it stays
// light. It pauses when it is off screen or the tab is hidden, and shows a
// still frame for visitors who ask for reduced motion.

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Shield, Lock, Brain, Fingerprint } from "lucide-react";

const POINTS = 360; // points on the globe
const LINKS_PER_POINT = 3; // each point links to its nearest neighbours
const PULSES = 26; // signals travelling along the links

interface Ring {
  radius: number; // relative to the globe radius
  tiltX: number;
  tiltZ: number;
  speed: number; // spin speed of the ring
  satSpeed: number; // speed of the satellite on the ring
  dashed: boolean;
}

const RINGS: Ring[] = [
  { radius: 1.32, tiltX: 1.15, tiltZ: 0.35, speed: 0.18, satSpeed: 0.9, dashed: false },
  { radius: 1.55, tiltX: 1.35, tiltZ: -0.55, speed: -0.12, satSpeed: -0.6, dashed: true },
  { radius: 1.8, tiltX: 0.95, tiltZ: 1.1, speed: 0.08, satSpeed: 0.45, dashed: false },
];

/** Evenly spread points on a unit sphere (Fibonacci sphere) */
function spherePoints(n: number) {
  const pts: [number, number, number][] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = golden * i;
    pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  return pts;
}

/** Links between each point and its nearest neighbours (no duplicates) */
function nearestLinks(pts: [number, number, number][], k: number) {
  const seen = new Set<string>();
  const links: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const d: [number, number][] = [];
    for (let j = 0; j < pts.length; j++) {
      if (i === j) continue;
      const dx = pts[i][0] - pts[j][0];
      const dy = pts[i][1] - pts[j][1];
      const dz = pts[i][2] - pts[j][2];
      d.push([dx * dx + dy * dy + dz * dz, j]);
    }
    d.sort((a, b) => a[0] - b[0]);
    for (let m = 0; m < k; m++) {
      const j = d[m][1];
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        links.push([i, j]);
      }
    }
  }
  return links;
}

export default function AiCore({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = spherePoints(POINTS);
    const links = nearestLinks(pts, LINKS_PER_POINT);
    const pulses = Array.from({ length: PULSES }, () => ({
      link: Math.floor(Math.random() * links.length),
      t: Math.random(),
      speed: 0.35 + Math.random() * 0.6,
    }));

    // projected positions, reused every frame
    const sx = new Float32Array(POINTS);
    const sy = new Float32Array(POINTS);
    const sz = new Float32Array(POINTS);

    let width = 0;
    let height = 0;
    let dpr = 1;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);

    let raf = 0;
    let last = performance.now();
    let time = 0;

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const R = Math.min(width, height) * 0.3;
      const fov = 5;
      const project = (x: number, y: number, z: number): [number, number, number] => {
        const s = fov / (fov - z);
        return [cx + x * R * s, cy + y * R * s, z];
      };

      // --- glow behind the globe
      const pulse = 1 + Math.sin(time * 1.6) * 0.06;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9 * pulse);
      glow.addColorStop(0, "rgba(45, 212, 191, 0.32)");
      glow.addColorStop(0.35, "rgba(34, 211, 238, 0.12)");
      glow.addColorStop(1, "rgba(3, 16, 13, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // --- rotate the globe
      const ay = time * 0.22;
      const ax = 0.38 + Math.sin(time * 0.17) * 0.12;
      const cosY = Math.cos(ay), sinY = Math.sin(ay);
      const cosX = Math.cos(ax), sinX = Math.sin(ax);
      for (let i = 0; i < POINTS; i++) {
        const [x0, y0, z0] = pts[i];
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;
        const [px, py] = project(x1, y2, z2);
        sx[i] = px;
        sy[i] = py;
        sz[i] = z2;
      }

      // --- one orbit ring, split into back (behind globe) or front
      const ringPass = (front: boolean) => {
        RINGS.forEach((ring, ri) => {
          const spin = time * ring.speed;
          const ctX = Math.cos(ring.tiltX), stX = Math.sin(ring.tiltX);
          const ctZ = Math.cos(ring.tiltZ), stZ = Math.sin(ring.tiltZ);
          const at = (theta: number): [number, number, number] => {
            const a = theta + spin;
            let x = Math.cos(a) * ring.radius;
            let y = 0;
            let z = Math.sin(a) * ring.radius;
            // tilt around X
            const y1 = y * ctX - z * stX;
            const z1 = y * stX + z * ctX;
            y = y1;
            z = z1;
            // tilt around Z
            const x2 = x * ctZ - y * stZ;
            const y2 = x * stZ + y * ctZ;
            x = x2;
            y = y2;
            const pr = project(x, y, z);
            pr[2] = z / ring.radius; // depth -1 (back) .. 1 (front)
            return pr;
          };
          const steps = 140;
          ctx.lineWidth = ri === 1 ? 1 : 1.2;
          let prev = at(0);
          for (let s = 1; s <= steps; s++) {
            const cur = at((s / steps) * Math.PI * 2);
            const z = (prev[2] + cur[2]) / 2;
            if ((z >= 0) === front && (!ring.dashed || s % 4 < 2)) {
              const a = front ? 0.22 + z * 0.4 : 0.07 + (z + 1) * 0.07;
              ctx.strokeStyle = `rgba(94, 234, 212, ${a.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(prev[0], prev[1]);
              ctx.lineTo(cur[0], cur[1]);
              ctx.stroke();
            }
            prev = cur;
          }
          // satellite
          const sat = at(time * ring.satSpeed - spin);
          if ((sat[2] >= 0) === front) {
            const size = 2.2 + (sat[2] + 1) * 1.3;
            const g = ctx.createRadialGradient(sat[0], sat[1], 0, sat[0], sat[1], size * 4);
            g.addColorStop(0, "rgba(224, 255, 250, 0.9)");
            g.addColorStop(1, "rgba(45, 212, 191, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(sat[0], sat[1], size * 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#e6fffb";
            ctx.beginPath();
            ctx.arc(sat[0], sat[1], size * 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      };

      ringPass(false);

      // --- links and points, grouped by depth so each group is one draw call
      const BUCKETS = 6;
      const linkPaths = Array.from({ length: BUCKETS }, () => new Path2D());
      for (let l = 0; l < links.length; l++) {
        const [i, j] = links[l];
        const d = ((sz[i] + sz[j]) / 2 + 1) / 2;
        const path = linkPaths[Math.min(BUCKETS - 1, Math.floor(d * BUCKETS))];
        path.moveTo(sx[i], sy[i]);
        path.lineTo(sx[j], sy[j]);
      }
      ctx.lineWidth = 0.8;
      linkPaths.forEach((path, b) => {
        const d = (b + 0.5) / BUCKETS;
        ctx.strokeStyle = `rgba(45, 212, 191, ${(0.04 + d * 0.32).toFixed(3)})`;
        ctx.stroke(path);
      });

      const dotPaths = Array.from({ length: BUCKETS }, () => new Path2D());
      for (let i = 0; i < POINTS; i++) {
        const d = (sz[i] + 1) / 2; // 0 back .. 1 front
        const r = 0.6 + d * 1.6;
        const path = dotPaths[Math.min(BUCKETS - 1, Math.floor(d * BUCKETS))];
        path.moveTo(sx[i] + r, sy[i]);
        path.arc(sx[i], sy[i], r, 0, Math.PI * 2);
      }
      dotPaths.forEach((path, b) => {
        const d = (b + 0.5) / BUCKETS;
        ctx.fillStyle = d > 0.55 ? `rgba(165, 243, 252, ${(0.35 + d * 0.6).toFixed(3)})` : `rgba(45, 212, 191, ${(0.15 + d * 0.5).toFixed(3)})`;
        ctx.fill(path);
      });

      // --- signals travelling along links
      for (const p of pulses) {
        const [i, j] = links[p.link];
        const x = sx[i] + (sx[j] - sx[i]) * p.t;
        const y = sy[i] + (sy[j] - sy[i]) * p.t;
        const z = sz[i] + (sz[j] - sz[i]) * p.t;
        if (z < -0.2) continue;
        const d = (z + 1) / 2;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 7 * d + 2);
        g.addColorStop(0, `rgba(255, 255, 255, ${(0.5 + d * 0.5).toFixed(3)})`);
        g.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 7 * d + 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ringPass(true);

      // --- rotating scan arcs around everything
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      const scanR = R * 2.05;
      for (let k = 0; k < 3; k++) {
        const start = time * 0.5 + (k * Math.PI * 2) / 3;
        ctx.strokeStyle = `rgba(94, 234, 212, ${k === 0 ? 0.55 : 0.25})`;
        ctx.beginPath();
        ctx.arc(cx, cy, scanR, start, start + 0.55);
        ctx.stroke();
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(94, 234, 212, 0.08)";
      ctx.beginPath();
      ctx.arc(cx, cy, scanR, 0, Math.PI * 2);
      ctx.stroke();
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      for (const p of pulses) {
        p.t += dt * p.speed;
        if (p.t >= 1) {
          // hop to a link that starts where this one ended, so signals flow
          const end = links[p.link][1];
          const next = links.findIndex((l, idx) => idx !== p.link && (l[0] === end || l[1] === end) && Math.random() < 0.5);
          p.link = next >= 0 ? next : Math.floor(Math.random() * links.length);
          p.t = 0;
        }
      }
      draw();
      if (visible && !document.hidden) {
        raf = requestAnimationFrame(step);
      } else {
        raf = 0;
      }
    };

    function start() {
      if (reduceMotion || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    }

    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reduceMotion) {
      time = 2;
      draw();
    } else {
      start();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const icons = [
    { Icon: Shield, pos: "left-[6%] top-[18%]", delay: 0 },
    { Icon: Brain, pos: "right-[4%] top-[12%]", delay: 1.2 },
    { Icon: Lock, pos: "right-[8%] bottom-[16%]", delay: 0.6 },
    { Icon: Fingerprint, pos: "left-[10%] bottom-[12%]", delay: 1.8 },
  ];

  return (
    <div ref={wrapRef} className={`relative ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {icons.map(({ Icon, pos, delay }, i) => (
        <motion.div
          key={i}
          className={`absolute ${pos} flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#04201b]/70 shadow-[0_0_24px_rgba(45,212,191,0.25)] backdrop-blur-md`}
          animate={{ y: [0, -12, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
        >
          <Icon className="h-5 w-5 text-cyan-300" />
        </motion.div>
      ))}
    </div>
  );
}
