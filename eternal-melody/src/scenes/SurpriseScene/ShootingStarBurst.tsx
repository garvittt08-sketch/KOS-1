'use client';

import { motion } from 'framer-motion';

const BURST_RAYS = Array.from({ length: 16 }, (_, i) => ({
  angle: (i / 16) * 360,
  length: 80 + Math.random() * 120,
  delay: Math.random() * 0.3,
  color: ['#7c3aed', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#fff'][i % 6],
}));

export default function ShootingStarBurst() {
  return (
    <motion.div
      className="fixed inset-0 z-[9990] pointer-events-none flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Center flash */}
      <motion.div
        className="absolute rounded-full"
        style={{ width: 20, height: 20, background: 'white' }}
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: [0, 6, 0], opacity: [1, 0.8, 0] }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Rays */}
      {BURST_RAYS.map((ray, i) => (
        <motion.div
          key={i}
          className="absolute h-[2px] rounded-full origin-left"
          style={{
            width: ray.length,
            background: `linear-gradient(90deg, ${ray.color}, transparent)`,
            rotate: ray.angle,
            left: '50%',
            top: '50%',
            transformOrigin: '0 50%',
            boxShadow: `0 0 6px ${ray.color}`,
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: [0, 1, 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: 0.8, delay: ray.delay, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}

      {/* Particle burst */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const dist = 60 + Math.random() * 120;
        return (
          <motion.div
            key={`p-${i}`}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: BURST_RAYS[i % BURST_RAYS.length].color,
              boxShadow: `0 0 6px ${BURST_RAYS[i % BURST_RAYS.length].color}`,
            }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              scale: 0,
              opacity: 0,
            }}
            transition={{ duration: 0.8 + Math.random() * 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        );
      })}
    </motion.div>
  );
}
