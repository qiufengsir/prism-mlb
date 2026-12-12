import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
type Pulse = Point & { born: number; impact: boolean };
type Spark = Point & { born: number; vx: number; vy: number; size: number };

const radius = 19;
const rowHeight = Math.sqrt(3) * radius;
const tau = Math.PI * 2;

function attachField(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const hex = new Path2D();
  for (let i = 0; i < 6; i++) {
    const angle = i * tau / 6;
    hex.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
  }
  hex.closePath();

  let width = 0, height = 0, frame = 0;
  let target: Point | undefined;
  let focus: Point = { x: 0, y: 0 };
  let lastMove = 0, lastPulse = -Infinity, lastFrame = 0;
  let pulses: Pulse[] = [];
  let sparks: Spark[] = [];

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    target = undefined;
    pulses = [];
    sparks = [];
    ctx.clearRect(0, 0, width, height);
  }

  function resize() {
    reset();
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.scale(scale, scale);
  }

  function emit(point: Point, born: number, impact: boolean) {
    pulses.push({ ...point, born, impact });
    if (pulses.length > 8) pulses.shift();
    lastPulse = born;
  }

  function scatter(point: Point, born: number, impact: boolean) {
    const angle = Math.random() * tau;
    const speed = (impact ? 165 : 55) * (.3 + Math.random());
    sparks.push({
      x: point.x + Math.cos(angle) * 5, y: point.y + Math.sin(angle) * 5,
      born, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      size: .6 + Math.random() * 1.2,
    });
    if (sparks.length > 85) sparks.shift();
  }

  function track(e: PointerEvent) {
    const impact = e.type === "pointerdown";
    if (reduced.matches || !e.isPrimary || (e.pointerType === "touch" && !impact)) return;
    const now = performance.now();
    const point = { x: e.clientX, y: e.clientY };
    if (!target || now - lastMove > 500 || impact) focus = point;
    target = point;
    lastMove = now;
    if (impact || now - lastPulse > 165) emit(point, now, impact);
    if (impact) for (let i = 0; i < 26; i++) scatter(point, now, true);
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function glow(point: Point, size: number, color: string, strength: number) {
    const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, size);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "transparent");
    ctx.globalAlpha = strength;
    ctx.fillStyle = gradient;
    ctx.fillRect(point.x - size, point.y - size, size * 2, size * 2);
  }

  function ripple(pulse: Pulse, now: number) {
    const age = Math.max(0, now - pulse.born) / (pulse.impact ? 1150 : 830);
    const range = pulse.impact ? 310 : 180;
    const front = range * (1 - (1 - age) ** 2);
    const extent = front + 48;
    const strength = (1 - age) ** 1.5 * (pulse.impact ? .68 : .31);
    const step = radius * 1.5;
    // Anchor the lattice to the viewport. Only the wave travels across it.
    for (let col = Math.floor((pulse.x - extent) / step); col * step < pulse.x + extent; col++) {
      const x = col * step;
      const offset = (col % 2) * rowHeight / 2;
      const first = Math.floor((pulse.y - extent - offset) / rowHeight);
      for (let y = first * rowHeight + offset; y < pulse.y + extent; y += rowHeight) {
        const delta = Math.hypot(x - pulse.x, y - pulse.y) - front;
        const light = 1 - Math.abs(delta) / 46;
        if (light <= 0) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = strength * light;
        ctx.strokeStyle = delta > 0 ? "#83dcff" : "#ab86ff";
        ctx.lineWidth = .85;
        ctx.stroke(hex);
        ctx.globalAlpha *= .24;
        ctx.fillStyle = "#7656fa";
        ctx.fill(hex);
        ctx.restore();
      }
    }
    glow(pulse, front + 60, "#7042ec", strength * .26);
  }

  function draw(now: number) {
    frame = 0;
    ctx.clearRect(0, 0, width, height);
    if (!target) return;
    const elapsed = Math.min(64, Math.max(0, now - lastFrame));
    lastFrame = now;
    const follow = 1 - Math.exp(-elapsed / 65);
    const dx = (target.x - focus.x) * follow;
    const dy = (target.y - focus.y) * follow;
    const distance = Math.hypot(dx, dy);
    const count = Math.min(8, Math.ceil(distance / 5));
    if (distance > .4) {
      for (let i = 0; i < count; i++) {
        scatter({ x: focus.x + dx * i / count, y: focus.y + dy * i / count }, now, false);
      }
    }
    focus = { x: focus.x + dx, y: focus.y + dy };
    const fade = Math.min(1, Math.max(0, (1050 - (now - lastMove)) / 740));
    pulses = pulses.filter(p => now - p.born < (p.impact ? 1150 : 830));
    sparks = sparks.filter(s => now - s.born < 720);
    if (!fade && !pulses.length && !sparks.length) return;

    ctx.globalCompositeOperation = "lighter";
    for (const pulse of pulses) ripple(pulse, now);
    glow(focus, 215, "#5830d9", .22 * fade);
    glow(focus, 78, "#6a83fd", .2 * fade);
    glow(focus, 16, "#b7eaff", .44 * fade);
    for (const spark of sparks) {
      const age = Math.max(0, now - spark.born) / 720;
      const travel = age * (1 - .45 * age);
      const point = { x: spark.x + spark.vx * travel, y: spark.y + spark.vy * travel };
      glow(point, spark.size * 5, "#937bff", .44 * (1 - age));
      ctx.globalAlpha = (1 - age) ** 1.5;
      ctx.fillStyle = "#cff6ff";
      ctx.beginPath();
      ctx.arc(point.x, point.y, spark.size * (1 - age), 0, tau);
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", track, { passive: true });
  window.addEventListener("pointerdown", track, { passive: true });
  document.addEventListener("visibilitychange", reset);
  reduced.addEventListener("change", reset);
  return () => {
    reset();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", track);
    window.removeEventListener("pointerdown", track);
    document.removeEventListener("visibilitychange", reset);
    reduced.removeEventListener("change", reset);
  };
}

export function PrismField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) return attachField(canvas, ctx);
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-20 w-full h-full pointer-events-none mix-blend-screen motion-reduce:hidden"
    />
  );
}
