'use client';

import { useEffect, useRef } from 'react';

interface AuroraBackgroundProps {
  className?: string;
  intensity?: number;
  colors?: [string, string, string, string];
}

export default function AuroraBackground({
  className = '',
  intensity = 0.6,
  colors = ['#7c3aed', '#ec4899', '#06b6d4', '#10b981'],
}: AuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
    };
    resize();
    window.addEventListener('resize', resize);

    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result
        ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
        : { r: 0, g: 0, b: 0 };
    };

    const rgbColors = colors.map(hexToRgb);

    const draw = (timestamp: number) => {
      timeRef.current = timestamp * 0.0003;
      const t = timeRef.current;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Draw multiple aurora waves
      const waves = [
        { color: rgbColors[0], x: 0.2 + Math.sin(t * 0.7) * 0.15, y: 0.3 + Math.cos(t * 0.5) * 0.2, r: w * 0.8 },
        { color: rgbColors[1], x: 0.7 + Math.cos(t * 0.6) * 0.2,  y: 0.2 + Math.sin(t * 0.8) * 0.15, r: w * 0.7 },
        { color: rgbColors[2], x: 0.5 + Math.sin(t * 0.4) * 0.25, y: 0.7 + Math.cos(t * 0.6) * 0.2,  r: w * 0.6 },
        { color: rgbColors[3], x: 0.8 + Math.cos(t * 0.9) * 0.1,  y: 0.5 + Math.sin(t * 0.3) * 0.3,  r: w * 0.5 },
      ];

      waves.forEach((wave) => {
        const cx = wave.x * w;
        const cy = wave.y * h;
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, wave.r);
        gradient.addColorStop(0, `rgba(${wave.color.r},${wave.color.g},${wave.color.b},${intensity * 0.5})`);
        gradient.addColorStop(0.4, `rgba(${wave.color.r},${wave.color.g},${wave.color.b},${intensity * 0.2})`);
        gradient.addColorStop(1, `rgba(${wave.color.r},${wave.color.g},${wave.color.b},0)`);

        ctx.beginPath();
        ctx.ellipse(cx, cy, wave.r, wave.r * 0.5, t * 0.1, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [colors, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ mixBlendMode: 'screen' }}
      aria-hidden="true"
    />
  );
}
