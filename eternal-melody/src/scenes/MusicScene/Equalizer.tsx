'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

const BAR_COUNT = 12;

// Each bar gets a fixed random height range for visual variety
const BAR_CONFIGS = Array.from({ length: BAR_COUNT }, (_, i) => ({
  minH: 6 + Math.random() * 10,
  maxH: 20 + Math.random() * 28,
  delay: i * 0.06,
  duration: 0.6 + Math.random() * 0.8,
  color: i < 4
    ? 'from-violet-500 to-violet-400'
    : i < 8
    ? 'from-pink-500 to-violet-400'
    : 'from-cyan-400 to-blue-500',
}));

export default function Equalizer() {
  const { audioPlaying } = useAppStore();

  return (
    <div className="flex flex-col gap-3">
      <span className="text-white/30 text-xs font-mono tracking-widest uppercase">
        Equalizer
      </span>

      <div className="flex items-end gap-1 h-12">
        {BAR_CONFIGS.map((bar, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
            <motion.div
              className={`w-full rounded-full bg-gradient-to-t ${bar.color} origin-bottom`}
              animate={
                audioPlaying
                  ? {
                      height: [bar.minH, bar.maxH, bar.minH * 1.5, bar.maxH * 0.7, bar.minH],
                      opacity: [0.7, 1, 0.85, 1, 0.7],
                    }
                  : {
                      height: bar.minH * 0.4,
                      opacity: 0.25,
                    }
              }
              transition={
                audioPlaying
                  ? {
                      duration: bar.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: bar.delay,
                    }
                  : { duration: 0.5 }
              }
              style={{
                height: bar.minH,
                minHeight: 3,
                boxShadow: audioPlaying ? '0 0 6px currentColor' : 'none',
              }}
            />
          </div>
        ))}
      </div>

      {/* Frequency labels */}
      <div className="flex justify-between text-white/20 text-[10px] font-mono">
        <span>60Hz</span>
        <span>250Hz</span>
        <span>1kHz</span>
        <span>4kHz</span>
        <span>16kHz</span>
      </div>
    </div>
  );
}
