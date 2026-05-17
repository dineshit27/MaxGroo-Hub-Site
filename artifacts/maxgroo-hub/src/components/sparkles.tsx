import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type SparklesProps = {
  className?: string;
  density?: number;
  speed?: number;
  size?: number;
  direction?: "top" | "bottom" | "left" | "right";
  opacitySpeed?: number;
  color?: string;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  twinkle: number;
};

const hexToRgb = (hex: string) => {
  const normalized = hex.replace("#", "");
  const value = normalized.length === 3
    ? normalized.split("").map((ch) => ch + ch).join("")
    : normalized;
  const num = Number.parseInt(value, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
};

export function Sparkles({
  className,
  density = 800,
  speed = 1.2,
  size = 1.2,
  direction = "top",
  opacitySpeed = 2,
  color = "#32A7FF",
}: SparklesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rgb = hexToRgb(color);
    let raf = 0;
    let particles: Particle[] = [];

    const getVector = () => {
      const v = speed * 0.3;
      if (direction === "top") return { x: 0, y: -v };
      if (direction === "bottom") return { x: 0, y: v };
      if (direction === "left") return { x: -v, y: 0 };
      return { x: v, y: 0 };
    };

    const spawn = (w: number, h: number): Particle => {
      const base = getVector();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: base.x + (Math.random() - 0.5) * 0.15,
        vy: base.y + (Math.random() - 0.5) * 0.15,
        r: Math.random() * size + 0.2,
        alpha: Math.random() * 0.8 + 0.2,
        twinkle: (Math.random() * 2 - 1) * 0.01 * opacitySpeed,
      };
    };

    const resetParticle = (p: Particle, w: number, h: number) => {
      const np = spawn(w, h);
      p.x = np.x;
      p.y = np.y;
      p.vx = np.vx;
      p.vy = np.vy;
      p.r = np.r;
      p.alpha = np.alpha;
      p.twinkle = np.twinkle;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(80, Math.min(1200, Math.floor((w * h) / density * 14)));
      particles = Array.from({ length: count }, () => spawn(w, h));
    };

    const animate = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.twinkle;

        if (p.alpha < 0.15 || p.alpha > 1) {
          p.twinkle *= -1;
          p.alpha = Math.max(0.15, Math.min(1, p.alpha));
        }

        if (p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) {
          resetParticle(p, w, h);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${p.alpha})`;
        ctx.fill();
      }

      raf = window.requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(raf);
    };
  }, [color, density, direction, opacitySpeed, size, speed]);

  return <canvas ref={canvasRef} className={cn("block", className)} aria-hidden="true" />;
}
