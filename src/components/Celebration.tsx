"use client";
import { useEffect, useRef } from "react";
import styles from "./Celebration.module.css";

const colors = [
  "#ffcf60",
  "#ff5066",
  "#62cdff",
  "#ffab36",
  "#b498ff",
  "#56ebcc",
];
const random = Math.random;
const circle = Math.PI * 2;

function burst(side: number, age = 0) {
  return {
    x: 0.16 + random() * 0.085 + side * 0.595,
    y: 0.36 + random() * 0.27,
    age,
    color: colors[Math.floor(random() * colors.length)],
    rays: Array.from({ length: 76 }, (_, i) => ({
      angle: (circle * i) / 76 + random() * 0.04,
      length: 0.35 + random() * 0.8,
    })),
  };
}

export default function Celebration() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const flakes = Array.from({ length: 360 }, (_, i) => ({
      x: random(),
      y: random(),
      speed: 25 + random() * 58,
      size: 3 + random() * 6,
      color:
        i % 4
          ? ["#bb7808", "#ffce48", "#eaa426"][i % 3]
          : colors[(i / 4) % colors.length],
      phase: random() * circle,
    }));
    let width = 0,
      height = 0,
      band = 0,
      time = 0,
      next = 0.45,
      side = 0,
      frame = 0,
      last = 0,
      visible = false;
    let bursts = [burst(0, 0.6), burst(1, 0.42)];
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, band);
      ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      for (const b of bursts) {
        const radius = Math.min(width * 0.115, band * 0.65);
        const progress = 1 - Math.exp(-3 * b.age);
        const x = b.x * width,
          y = b.y * band;
        ctx.lineWidth = width < 650 ? 1.2 : 1.8;
        b.rays.forEach(({ angle, length }, i) => {
          const dx = Math.cos(angle) * radius * length,
            dy = Math.sin(angle) * radius * length;
          const endX = x + dx * progress,
            endY = y + dy * progress + 15 * b.age * b.age;
          ctx.strokeStyle = i % 4 ? b.color : "#ffdc85";
          ctx.globalAlpha =
            Math.max(0, 1 - (b.age / 1.65) ** 2) *
            (0.75 + 0.25 * Math.sin(i + time * 17));
          ctx.beginPath();
          ctx.moveTo(endX - dx * 0.31, endY - dy * 0.31 - 4 * b.age);
          ctx.lineTo(endX, endY);
          ctx.stroke();
          ctx.fillStyle = "#fff4cf";
          ctx.fillRect(endX, endY, 2.2, 2.2);
        });
      }
      ctx.restore();
      flakes
        .slice(0, Math.min(360, Math.round((width * height) / 3500)))
        .forEach(({ x, y, speed, size, color, phase }, i) => {
          const spin = time * speed * 0.045 + phase;
          const px = x * (width + 60) - 30 + 26 * Math.sin(time + phase);
          const py = (height * y + time * speed) % height;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(spin);
          ctx.globalAlpha =
            py < band ? 0.86 : 0.36 + 0.36 * Math.abs(Math.cos(spin));
          ctx.fillStyle = color;
          ctx.strokeStyle = color;
          if (i % 8 === 0) {
            ctx.beginPath();
            for (let j = 0; j < 8; j++) {
              const r = j % 2 ? size * 0.14 : size * 0.61;
              ctx.lineTo(
                r * Math.cos((j * circle) / 8),
                r * Math.sin((j * circle) / 8),
              );
            }
            ctx.fill();
          } else if (i % 7 === 0) {
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-size, 0);
            ctx.bezierCurveTo(size, -size, -size, size, size, 0);
            ctx.stroke();
          } else ctx.fillRect(0, 0, size, 0.8 + Math.abs(Math.sin(spin)) * 2.4);
          ctx.restore();
        });
    }
    function animate(now: number) {
      frame = requestAnimationFrame(animate);
      if (now - last < 30) return;
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      time += dt;
      bursts = bursts.filter((b) => (b.age += dt) < 1.65);
      if (time > next) {
        bursts.push(burst(side));
        side = 1 - side;
        next = time + 0.5 + random() * 0.48;
      }
      draw();
    }
    function restart() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (motion.matches) {
        bursts = [burst(0, 0.5), burst(1, 0.5)];
        draw();
      } else frame = requestAnimationFrame(animate);
    }
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      band = canvas.parentElement!.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    resize.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(canvas);
    motion.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", restart);
    };
  }, []);
  return (
    <div className={styles.band}>
      <canvas aria-hidden ref={ref} />
      <svg
        aria-hidden
        className={styles.lights}
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`translate(${i * 200} 0)`}>
            <path d="M0 0 Q100 44 200 0" stroke="#b48b50" fill="none" />
            {Array.from({ length: 10 }, (_, j) => (
              <circle
                key={j}
                cx={20 * j}
                cy={((88 * j) / 10) * (1 - j / 10) + 3}
                r="3"
                fill={j % 3 ? "#ffe3a0" : j % 2 ? "#ff6060" : "#83dbff"}
              />
            ))}
          </g>
        ))}
      </svg>
      {[0, 1].map((i) => (
        <div aria-hidden key={i} className={styles.bouquet}>
          <i />
          <i />
          <i />
        </div>
      ))}
      <p>
        <span>Happy New Year</span> <strong>2027</strong>
      </p>
    </div>
  );
}
