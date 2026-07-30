'use client';

import { motion } from 'framer-motion';

const ORBS = [
  {
    color: 'rgba(124,58,237,0.18)',
    size: 600,
    x: '10%',  y: '15%',
    animate: { x: ['0%', '3%', '-2%', '0%'], y: ['0%', '4%', '-3%', '0%'] },
    duration: 14,
  },
  {
    color: 'rgba(236,72,153,0.14)',
    size: 480,
    x: '65%',  y: '10%',
    animate: { x: ['0%', '-4%', '2%', '0%'], y: ['0%', '3%', '-2%', '0%'] },
    duration: 18,
    delay: 2,
  },
  {
    color: 'rgba(6,182,212,0.12)',
    size: 400,
    x: '75%',  y: '60%',
    animate: { x: ['0%', '2%', '-3%', '0%'], y: ['0%', '-4%', '2%', '0%'] },
    duration: 22,
    delay: 4,
  },
  {
    color: 'rgba(245,158,11,0.08)',
    size: 350,
    x: '20%',  y: '65%',
    animate: { x: ['0%', '-3%', '4%', '0%'], y: ['0%', '2%', '-4%', '0%'] },
    duration: 16,
    delay: 1,
  },
  {
    color: 'rgba(16,185,129,0.1)',
    size: 300,
    x: '45%',  y: '75%',
    animate: { x: ['0%', '4%', '-2%', '0%'], y: ['0%', '-3%', '1%', '0%'] },
    duration: 20,
    delay: 3,
  },
];

export default function FloatingOrbs() {
  return (
    <>
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width:  orb.size,
            height: orb.size,
            left:   orb.x,
            top:    orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: 'blur(60px)',
            transform: 'translate(-50%, -50%)',
          }}
          animate={orb.animate}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: orb.delay ?? 0,
          }}
        />
      ))}
    </>
  );
}
