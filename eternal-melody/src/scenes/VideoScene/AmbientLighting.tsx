'use client';

import { useEffect, useRef, RefObject } from 'react';
import { motion } from 'framer-motion';

interface AmbientLightingProps {
  videoRef: RefObject<HTMLVideoElement>;
  isPlaying: boolean;
}

export default function AmbientLighting({ videoRef, isPlaying }: AmbientLightingProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width  = 16;
    sampleCanvas.height = 9;
    const sCtx = sampleCanvas.getContext('2d');

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const extractColors = (): { top: string; bottom: string; left: string; right: string } => {
      const v = videoRef.current;
      if (!v || !sCtx || v.readyState < 2) {
        return {
          top:    'rgba(6,182,212,0.3)',
          bottom: 'rgba(99,102,241,0.3)',
          left:   'rgba(124,58,237,0.3)',
          right:  'rgba(236,72,153,0.3)',
        };
      }

      try {
        sCtx.drawImage(v, 0, 0, 16, 9);
        const topData    = sCtx.getImageData(0, 0, 16, 2).data;
        const bottomData = sCtx.getImageData(0, 7, 16, 2).data;
        const leftData   = sCtx.getImageData(0, 0, 2, 9).data;
        const rightData  = sCtx.getImageData(14, 0, 2, 9).data;

        const avg = (data: Uint8ClampedArray) => {
          let r = 0, g = 0, b = 0, count = 0;
          for (let i = 0; i < data.length; i += 4) {
            r += data[i]; g += data[i+1]; b += data[i+2]; count++;
          }
          return { r: r/count, g: g/count, b: b/count };
        };

        const c = (d: Uint8ClampedArray, a: number) => {
          const { r, g, b } = avg(d);
          return `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a})`;
        };

        return {
          top:    c(topData, 0.5),
          bottom: c(bottomData, 0.5),
          left:   c(leftData, 0.4),
          right:  c(rightData, 0.4),
        };
      } catch {
        return {
          top:    'rgba(6,182,212,0.3)',
          bottom: 'rgba(99,102,241,0.3)',
          left:   'rgba(124,58,237,0.3)',
          right:  'rgba(236,72,153,0.3)',
        };
      }
    };

    let frameCount = 0;
    let colors = {
      top:    'rgba(6,182,212,0.3)',
      bottom: 'rgba(99,102,241,0.3)',
      left:   'rgba(124,58,237,0.3)',
      right:  'rgba(236,72,153,0.3)',
    };

    const draw = () => {
      frameCount++;
      // Only sample video color every 15 frames (performance)
      if (frameCount % 15 === 0) colors = extractColors();

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (!isPlaying) {
        // Soft static glow when paused
        const g = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.max(w, h) / 2);
        g.addColorStop(0, 'rgba(99,102,241,0.15)');
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      // Top bloom
      const gTop = ctx.createRadialGradient(w/2, 0, 0, w/2, 0, h * 0.6);
      gTop.addColorStop(0, colors.top);
      gTop.addColorStop(1, 'transparent');
      ctx.fillStyle = gTop;
      ctx.fillRect(0, 0, w, h);

      // Bottom bloom
      const gBot = ctx.createRadialGradient(w/2, h, 0, w/2, h, h * 0.6);
      gBot.addColorStop(0, colors.bottom);
      gBot.addColorStop(1, 'transparent');
      ctx.fillStyle = gBot;
      ctx.fillRect(0, 0, w, h);

      // Left bloom
      const gLeft = ctx.createRadialGradient(0, h/2, 0, 0, h/2, w * 0.4);
      gLeft.addColorStop(0, colors.left);
      gLeft.addColorStop(1, 'transparent');
      ctx.fillStyle = gLeft;
      ctx.fillRect(0, 0, w, h);

      // Right bloom
      const gRight = ctx.createRadialGradient(w, h/2, 0, w, h/2, w * 0.4);
      gRight.addColorStop(0, colors.right);
      gRight.addColorStop(1, 'transparent');
      ctx.fillStyle = gRight;
      ctx.fillRect(0, 0, w, h);

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [videoRef, isPlaying]);

  return (
    <>
      {/* Canvas ambient light */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none rounded-3xl"
        style={{ filter: 'blur(30px)', opacity: 0.7 }}
        aria-hidden="true"
      />

      {/* Static fallback glow rings */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          boxShadow: isPlaying
            ? '0 0 60px rgba(6,182,212,0.2), 0 0 120px rgba(99,102,241,0.1)'
            : '0 0 40px rgba(99,102,241,0.15)',
        }}
        animate={
          isPlaying
            ? { opacity: [0.6, 1, 0.6] }
            : { opacity: 0.4 }
        }
        transition={{ duration: 3, repeat: Infinity }}
      />
    </>
  );
}
