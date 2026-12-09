import { useEffect, useRef } from 'react';

/**
 * Fixed full-viewport 3D background. A wireframe particle globe built on a
 * Fibonacci sphere, projected by hand on a 2D canvas (no WebGL dependency).
 * It reacts to the mouse, spins with scroll and glides across the page.
 */
const POINTS = 240;
const LINK_DIST_SQ = 0.2;

type V3 = [number, number, number];

const buildSphere = (): V3[] => {
  const pts: V3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < POINTS; i++) {
    const y = 1 - (i / (POINTS - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return pts;
};

const buildLinks = (pts: V3[]) => {
  const links: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i][0] - pts[j][0];
      const dy = pts[i][1] - pts[j][1];
      const dz = pts[i][2] - pts[j][2];
      if (dx * dx + dy * dy + dz * dz < LINK_DIST_SQ) links.push([i, j]);
    }
  }
  return links;
};

const Scene3D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pts = buildSphere();
    const links = buildLinks(pts);
    const dust = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
      s: 0.15 + Math.random() * 0.35,
    }));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = 0;
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / w - 0.5) * 2;
      mouse.ty = (e.clientY / h - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const frame = (time: number) => {
      const light = document.documentElement.classList.contains('light');
      const rgb = light ? '79,70,229' : '34,211,238';
      const rgb2 = light ? '219,39,119' : '236,72,153';

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const docH = Math.max(document.documentElement.scrollHeight - h, 1);
      const progress = Math.min(scrollY / docH, 1);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const desktop = w >= 900;
      const radius = Math.min(w, h) * (desktop ? 0.34 : 0.3);
      const cx = w * (desktop ? 0.74 - progress * 0.5 + Math.sin(progress * 9) * 0.06 : 0.5) + mouse.x * 18;
      const cy = h * (0.5 + Math.sin(progress * 6) * 0.08) + mouse.y * 14;
      const fade = Math.max(0.35, 1 - progress * 0.55) * (desktop ? 1 : 0.45);

      const rotY = time * 0.00007 + progress * 7 + mouse.x * 0.5;
      const rotX = 0.35 + progress * 2 + mouse.y * 0.35;
      const cY = Math.cos(rotY), sY = Math.sin(rotY);
      const cX = Math.cos(rotX), sX = Math.sin(rotX);
      const focal = 3.2;

      const proj = pts.map(([x, y, z]) => {
        const x1 = x * cY + z * sY;
        const z1 = -x * sY + z * cY;
        const y2 = y * cX - z1 * sX;
        const z2 = y * sX + z1 * cX;
        const p = focal / (focal + z2);
        return { x: cx + x1 * radius * p, y: cy + y2 * radius * p, z: z2, p };
      });

      ctx.lineWidth = 1;
      for (const [a, b] of links) {
        const pa = proj[a], pb = proj[b];
        const depth = (pa.z + pb.z) / 2;
        const alpha = (0.05 + (1 - (depth + 1) / 2) * 0.22) * fade;
        ctx.strokeStyle = `rgba(${rgb},${alpha})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }
      proj.forEach((p, i) => {
        const near = 1 - (p.z + 1) / 2;
        const accent = i % 17 === 0;
        ctx.fillStyle = `rgba(${accent ? rgb2 : rgb},${(0.25 + near * 0.7) * fade})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (accent ? 2.6 : 1.4) * p.p * (0.7 + near), 0, Math.PI * 2);
        ctx.fill();
      });

      for (const d of dust) {
        const yy = ((d.y - progress * d.s * 1.4 + 2) % 1) * h;
        const xx = d.x * w + mouse.x * 20 * d.z;
        ctx.fillStyle = `rgba(${rgb},${0.08 + d.z * 0.22})`;
        ctx.beginPath();
        ctx.arc(xx, yy, 0.6 + d.z * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(frame);
    };

    resize();
    onScroll();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="fixed inset-0 z-0 pointer-events-none" />;
};

export default Scene3D;
