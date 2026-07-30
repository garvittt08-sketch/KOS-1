'use client';

import { useEffect, useRef } from 'react';
import { random } from '@/lib/utils';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  layer: number;
}

interface StarFieldProps {
  count?: number;
  className?: string;
  interactive?: boolean;
}

export default function StarField({ count = 200, className = '', interactive = true }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initStars();
    };

    const initStars = () => {
      starsRef.current = Array.from({ length: count }, () => ({
        x: random(0, canvas.width),
        y: random(0, canvas.height),
        size: random(0.3, 2.5),
        opacity: random(0.2, 1),
        twinkleSpeed: random(0.5, 2),
        twinkleOffset: random(0, Math.PI * 2),
        layer: Math.floor(random(0, 3)),
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    if (interactive) window.addEventListener('mousemove', onMouseMove, { passive: true });

    const LAYER_SPEEDS = [0.2, 0.5, 1.0];
    const LAYER_PARALLAX = [3, 6, 12];

    const draw = (timestamp: number) => {
      timeRef.current = timestamp * 0.001;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(timeRef.current * star.twinkleSpeed + star.twinkleOffset);
        const alpha = star.opacity * (0.7 + twinkle * 0.3);

        const parallaxX = mouse.current.x * LAYER_PARALLAX[star.layer];
        const parallaxY = mouse.current.y * LAYER_PARALLAX[star.layer];

        const x = star.x + parallaxX;
        const y = star.y + parallaxY;

        // Draw star
        if (star.size > 1.5) {
          // Larger stars with glow
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, star.size * 4);
          gradient.addColorStop(0, `rgba(255,255,255,${alpha})`);
          gradient.addColorStop(0.3, `rgba(200,180,255,${alpha * 0.5})`);
          gradient.addColorStop(1, `rgba(150,100,255,0)`);
          ctx.beginPath();
          ctx.arc(x, y, star.size * 4, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();

          // Cross flare for large stars
          ctx.save();
          ctx.globalAlpha = alpha * 0.6;
          ctx.strokeStyle = 'rgba(255,255,255,0.8)';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(x - star.size * 6, y);
          ctx.lineTo(x + star.size * 6, y);
          ctx.moveTo(x, y - star.size * 6);
          ctx.lineTo(x, y + star.size * 6);
          ctx.stroke();
          ctx.restore();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      if (interactive) window.removeEventListener('mousemove', onMouseMove);
    };
  }, [count, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
