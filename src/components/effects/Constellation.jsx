import { useEffect, useRef } from "react";

const LINK = 140;
const REACH = 190;

/* Drifting network of nodes. Lines connect near neighbours, the cursor joins
   the network, and small pulses travel along the links like requests. */
const Constellation = ({ className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let nodes = [];
    let pulses = [];
    let frame = 0;
    let visible = false;
    let last = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      const widthChanged = nextWidth !== width;

      width = nextWidth;
      height = nextHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Mobile URL bars change the height constantly; keep the nodes then.
      if (widthChanged || !nodes.length) {
        const count = Math.min(95, Math.round((width * height) / 13000));
        pulses = [];
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.4 + 0.7,
        }));
      }
      if (still) draw(0);
    };

    const line = (a, b, alpha) => {
      ctx.strokeStyle = `rgba(154, 178, 230, ${alpha * 1.3})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = (step) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (const n of nodes) {
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const d = Math.hypot(dx, dy);

        if (d < REACH && d > 60) {
          n.x += (dx / d) * 0.5 * step;
          n.y += (dy / d) * 0.5 * step;
        }
        if (d < REACH) line(n, mouse, (1 - d / REACH) * 0.55);

        n.x += n.vx * step;
        n.y += n.vy * step;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > LINK) continue;

          line(a, b, (1 - d / LINK) * 0.22);
          if (step && pulses.length < 14 && Math.random() < 0.0009) {
            pulses.push({ a, b, t: 0 });
          }
        }
      }

      ctx.fillStyle = "rgba(244, 245, 247, 0.55)";
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      pulses = pulses.filter((p) => p.t < 1);
      for (const p of pulses) {
        p.t += 0.018 * step;
        const x = p.a.x + (p.b.x - p.a.x) * p.t;
        const y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = "rgba(154, 178, 230, 0.3)";
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f4f5f7";
        ctx.beginPath();
        ctx.arc(x, y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now) => {
      const step = Math.min((now - last) / 16.7, 3);
      last = now;
      draw(step);
      if (visible) frame = requestAnimationFrame(loop);
    };

    const move = (e) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };
    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const sizeWatcher = new ResizeObserver(resize);
    sizeWatcher.observe(canvas);

    // Only animate while on screen.
    const viewWatcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !still) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    viewWatcher.observe(canvas);

    if (!still) {
      window.addEventListener("pointermove", move);
      document.documentElement.addEventListener("pointerleave", leave);
    }

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};

export default Constellation;
