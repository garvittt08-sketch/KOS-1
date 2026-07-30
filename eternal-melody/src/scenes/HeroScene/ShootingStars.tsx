'use client';

import { useEffect, useRef } from 'react';
import { random } from '@/lib/utils';

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  trail: number;
  active: boolean;
  progress: number;
}

export default function ShootingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<ShootingStar[]>([]);
  const rafRef = useRef<number>(0);
  const nextSpawn = useRef(0);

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

    // Pre-create pool
    starsRef.current = Array.from({ length: 8 }, () => createStar(canvas));

    function createStar(cv: HTMLCanvasElement): ShootingStar {
      const angle = random(10, 35) * (Math.PI / 180); // diagonal downward
      return {
        x: random(-100, cv.width * 0.7),
        y: random(-50, cv.height * 0.3),
        length: random(150, 400),
        speed: random(8, 16),
        angle,
        opacity: 0,
        trail: random(0.3, 0.7),
        active: false,
        progress: 0,
      };
    }

    function spawnStar() {
      const inactive = starsRef.current.find((s) => !s.active);
      if (!inactive) return;
      const s = createStar(canvas!);
      s.active = true;
      s.progress = 0;
      Object.assign(inactive, s);
    }

    const draw = (timestamp: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn timing
      if (timestamp > nextSpawn.current) {
        spawnStar();
        nextSpawn.current = timestamp + random(800, 3000);
      }

      starsRef.current.forEach((star) => {
        if (!star.active) return;

        star.progress += star.speed * 0.01;

        // Fade in/out based on progress
        if (star.progress < 0.1) {
          star.opacity = star.progress / 0.1;
        } else if (star.progress > 0.7) {
          star.opacity = 1 - (star.progress - 0.7) / 0.3;
        } else {
          star.opacity = 1;
        }

        if (star.progress >= 1) {
          star.active = false;
          return;
        }

        const totalDist = star.length * star.progress * 3;
        const headX = star.x + Math.cos(star.angle) * totalDist;
        const headY = star.y + Math.sin(star.angle) * totalDist;
        const tailX = headX - Math.cos(star.angle) * star.length * star.trail;
        const tailY = headY - Math.sin(star.angle) * star.length * star.trail;

        const gradient = ctx.createLinearGradient(tailX, tailY, headX, headY);
        gradient.addColorStop(0, `rgba(255,255,255,0)`);
        gradient.addColorStop(0.6, `rgba(200,180,255,${star.opacity * 0.4})`);
        gradient.addColorStop(1, `rgba(255,255,255,${star.opacity})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Head glow
        const glow = ctx.createRadialGradient(headX, headY, 0, headX, headY, 6);
        glow.addColorStop(0, `rgba(255,255,255,${star.opacity})`);
        glow.addColorStop(1, `rgba(200,180,255,0)`);
        ctx.beginPath();
        ctx.arc(headX, headY, 6, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
