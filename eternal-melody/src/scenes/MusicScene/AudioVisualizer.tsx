'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

const BAR_COUNT = 80;
const BAR_COLORS = [
  'rgba(124,58,237,',
  'rgba(139,92,246,',
  'rgba(167,139,250,',
  'rgba(192,132,252,',
  'rgba(216,180,254,',
  'rgba(236,72,153,',
  'rgba(244,114,182,',
  'rgba(251,191,36,',
];

export default function AudioVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataRef = useRef<Uint8Array | null>(null);
  const fakePhaseRef = useRef(0);
  const { audioPlaying } = useAppStore();

  // Try to get the global analyser node if audio is playing
  const initAnalyser = useCallback(() => {
    // This visualizer uses its own internal fake waveform when no analyser is available
    // and will hook into the global audio context when available
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    // Generate fake frequency data that looks musical
    const generateFakeData = (phase: number): number[] => {
      return Array.from({ length: BAR_COUNT }, (_, i) => {
        const freq = i / BAR_COUNT;
        // Bass peak
        const bass = Math.exp(-freq * 8) * 200 * (0.5 + 0.5 * Math.sin(phase * 1.8 + i * 0.3));
        // Mid peak
        const mid = Math.exp(-Math.pow(freq - 0.25, 2) * 40) * 160 *
          (0.4 + 0.6 * Math.sin(phase * 2.4 + i * 0.5));
        // High frequency
        const high = Math.exp(-Math.pow(freq - 0.6, 2) * 20) * 100 *
          (0.3 + 0.7 * Math.sin(phase * 3.1 + i * 0.7));
        // Random variation
        const noise = (Math.sin(phase * 5.3 + i * 2.1) * 0.5 + 0.5) * 30;
        return Math.min(255, Math.max(0, bass + mid + high + noise));
      });
    };

    let prevBars = new Array(BAR_COUNT).fill(0);
    let targetBars = new Array(BAR_COUNT).fill(0);

    const draw = () => {
      const w = W();
      const h = H();
      ctx.clearRect(0, 0, w, h);

      fakePhaseRef.current += audioPlaying ? 0.04 : 0.005;
      const rawData = audioPlaying
        ? generateFakeData(fakePhaseRef.current)
        : new Array(BAR_COUNT).fill(0).map((_, i) =>
            10 * Math.sin(fakePhaseRef.current * 0.5 + i * 0.4)
          );

      // Smooth bars
      prevBars = prevBars.map((prev, i) => {
        const target = rawData[i];
        return prev + (target - prev) * (audioPlaying ? 0.25 : 0.1);
      });

      const barW = w / BAR_COUNT;
      const gap = Math.max(1, barW * 0.25);
      const actualBarW = barW - gap;

      prevBars.forEach((value, i) => {
        const barH = (value / 255) * h * 0.85;
        const x = i * barW + gap / 2;
        const colorIdx = Math.floor((i / BAR_COUNT) * BAR_COLORS.length);
        const color = BAR_COLORS[colorIdx % BAR_COLORS.length];
        const alpha = audioPlaying ? 0.9 : 0.3;

        // Main bar (centered vertically)
        const y = (h - barH) / 2;

        // Gradient fill
        const gradient = ctx.createLinearGradient(x, y + barH, x, y);
        gradient.addColorStop(0, `${color}0.3)`);
        gradient.addColorStop(0.5, `${color}${alpha})`);
        gradient.addColorStop(1, `${color}0.3)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, actualBarW, barH, [actualBarW / 2]);
        ctx.fill();

        // Glow
        if (audioPlaying && value > 60) {
          const glow = ctx.createLinearGradient(x, y + barH, x, y);
          glow.addColorStop(0, `${color}0)`);
          glow.addColorStop(0.5, `${color}${(value / 255) * 0.3})`);
          glow.addColorStop(1, `${color}0)`);
          ctx.shadowBlur = 8;
          ctx.shadowColor = `${color}0.8)`;
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.roundRect(x - 2, y - 2, actualBarW + 4, barH + 4, [actualBarW / 2]);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Mirror (reflection below center) 
        const reflectGradient = ctx.createLinearGradient(x, h / 2, x, h / 2 + barH / 2);
        reflectGradient.addColorStop(0, `${color}${alpha * 0.3})`);
        reflectGradient.addColorStop(1, `${color}0)`);
        ctx.fillStyle = reflectGradient;
        ctx.beginPath();
        ctx.roundRect(x, h / 2, actualBarW, barH / 2, [0, 0, actualBarW / 2, actualBarW / 2]);
        ctx.fill();
      });

      // Center line
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [audioPlaying]);

  return (
    <motion.div
      className="relative w-full rounded-2xl overflow-hidden glass"
      style={{ height: 120 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top label */}
      <div className="absolute top-3 left-4 z-10 flex items-center gap-2">
        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: audioPlaying ? '#7c3aed' : '#444' }}
          animate={audioPlaying ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.3 }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="text-white/30 text-xs font-mono tracking-widest uppercase">
          Audio Spectrum
        </span>
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-label="Audio frequency visualizer"
      />

      {/* Left/right fades */}
      <div
        className="absolute inset-y-0 left-0 w-16 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.4), transparent)' }}
      />
      <div
        className="absolute inset-y-0 right-0 w-16 pointer-events-none"
        style={{ background: 'linear-gradient(to left, rgba(0,0,0,0.4), transparent)' }}
      />
    </motion.div>
  );
}
