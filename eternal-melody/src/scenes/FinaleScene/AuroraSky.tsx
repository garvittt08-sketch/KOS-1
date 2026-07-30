'use client';

import { useEffect, useRef } from 'react';

interface AuroraSkyProps {
  active: boolean;
}

export default function AuroraSky({ active }: AuroraSkyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const timeRef   = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Aurora curtain bands
    const bands = [
      { hue: 270, speed: 0.3,  phase: 0,    amplitude: 0.15, yBase: 0.25, thickness: 0.4  },
      { hue: 320, speed: 0.2,  phase: 1.2,  amplitude: 0.12, yBase: 0.35, thickness: 0.35 },
      { hue: 190, speed: 0.25, phase: 2.4,  amplitude: 0.18, yBase: 0.20, thickness: 0.45 },
      { hue: 150, speed: 0.18, phase: 3.6,  amplitude: 0.10, yBase: 0.40, thickness: 0.3  },
      { hue: 50,  speed: 0.22, phase: 0.8,  amplitude: 0.14, yBase: 0.15, thickness: 0.25 },
    ];

    const draw = (timestamp: number) => {
      timeRef.current = timestamp * 0.001;
      const t = timeRef.current;
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      if (!active) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      const alpha = Math.min(1, t * 0.1) * 0.7;

      bands.forEach((band) => {
        const steps = 60;
        for (let i = 0; i < steps; i++) {
          const x = (i / steps) * W;
          const nx = i / steps;

          // Undulating y position
          const yOffset =
            Math.sin(nx * 8 + t * band.speed + band.phase) * band.amplitude * H +
            Math.sin(nx * 3 - t * band.speed * 0.7) * band.amplitude * 0.5 * H;

          const yCenter = band.yBase * H + yOffset;
          const bandH   = band.thickness * H;

          const gradient = ctx.createLinearGradient(x, yCenter - bandH / 2, x, yCenter + bandH / 2);

          // Shimmer brightness
          const brightness =
            0.4 + 0.6 * Math.sin(nx * 12 + t * band.speed * 2 + band.phase * 1.5);

          const a = alpha * brightness;
          gradient.addColorStop(0,   `hsla(${band.hue}, 80%, 60%, 0)`);
          gradient.addColorStop(0.3, `hsla(${band.hue}, 80%, 60%, ${a * 0.5})`);
          gradient.addColorStop(0.5, `hsla(${band.hue}, 80%, 65%, ${a})`);
          gradient.addColorStop(0.7, `hsla(${band.hue}, 80%, 60%, ${a * 0.5})`);
          gradient.addColorStop(1,   `hsla(${band.hue}, 80%, 60%, 0)`);

          const sliceW = W / steps + 1;
          ctx.fillStyle = gradient;
          ctx.fillRect(x, yCenter - bandH / 2, sliceW, bandH);
        }
      });

      // Stars overlay
      if (active) {
        for (let i = 0; i < 150; i++) {
          const sx = ((i * 137.508 + 50) % 100) / 100 * W;
          const sy = ((i * 97.123 + 30)  % 100) / 100 * H * 0.7;
          const twinkle = Math.sin(t * (1 + (i % 5) * 0.3) + i) * 0.5 + 0.5;
          ctx.beginPath();
          ctx.arc(sx, sy, (i % 3 === 0 ? 1.5 : 0.8), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${twinkle * 0.8})`;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
