'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

const SCENES = [
  { id: 0, label: 'Home',    icon: '✦', href: '#hero' },
  { id: 1, label: 'Music',   icon: '♪', href: '#music' },
  { id: 2, label: 'Photo',   icon: '✿', href: '#photo' },
  { id: 3, label: 'Video',   icon: '◈', href: '#video' },
  { id: 4, label: 'Story',   icon: '❧', href: '#story' },
  { id: 5, label: 'Secrets', icon: '✧', href: '#surprise' },
  { id: 6, label: 'Finale',  icon: '♡', href: '#finale' },
];

export default function Navigation() {
  const { activeScene, scrollProgress, journeyStarted } = useAppStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll-based opacity
  const rawProgress = useMotionValue(scrollProgress);
  useEffect(() => rawProgress.set(scrollProgress), [scrollProgress, rawProgress]);
  const navOpacity = useTransform(rawProgress, [0, 0.03], [0, 1]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  if (!journeyStarted) return null;

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[9999] origin-left"
        style={{
          background: 'linear-gradient(90deg, #7c3aed, #ec4899, #06b6d4)',
          scaleX: scrollProgress,
        }}
      />

      {/* Main nav bar */}
      <motion.nav
        className={cn(
          'fixed top-0 left-0 right-0 z-[9998] flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-500',
          scrolled ? 'glass-dark shadow-lg' : 'bg-transparent'
        )}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      >
        {/* Logo */}
        <motion.button
          onClick={() => handleNavClick('#hero')}
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-lg group-hover:animate-pulse">🎵</span>
          <div>
            <span
              className="font-display text-xl font-light tracking-widest text-white"
              style={{ letterSpacing: '0.3em' }}
            >
              ETERNAL
            </span>
            <span
              className="font-accent text-sm ml-2"
              style={{
                background: 'linear-gradient(135deg, #ec4899, #7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Melody
            </span>
          </div>
        </motion.button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {SCENES.map((scene) => (
            <motion.button
              key={scene.id}
              onClick={() => handleNavClick(scene.href)}
              className={cn(
                'relative font-body text-xs tracking-widest uppercase transition-colors duration-300 group',
                activeScene === scene.id ? 'text-white' : 'text-white/40 hover:text-white/80'
              )}
              whileHover={{ y: -1 }}
            >
              <span className="mr-1 text-[10px] opacity-60 group-hover:opacity-100 transition-opacity">
                {scene.icon}
              </span>
              {scene.label}
              {/* Active underline */}
              <motion.span
                className="absolute -bottom-1 left-0 h-px rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #7c3aed, #ec4899)',
                }}
                initial={{ width: 0 }}
                animate={{ width: activeScene === scene.id ? '100%' : '0%' }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.button>
          ))}
        </div>

        {/* Hamburger (mobile) */}
        <motion.button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <motion.span
            className="block w-6 h-px bg-white/80"
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 5 : 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-4 h-px bg-white/80"
            animate={{ opacity: menuOpen ? 0 : 1, x: menuOpen ? 10 : 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-px bg-white/80"
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -5 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[9990] glass-dark flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {SCENES.map((scene, i) => (
              <motion.button
                key={scene.id}
                onClick={() => handleNavClick(scene.href)}
                className={cn(
                  'font-display text-3xl font-light tracking-widest text-white/70 hover:text-white transition-colors duration-300 flex items-center gap-4',
                  activeScene === scene.id && 'text-white'
                )}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 8 }}
              >
                <span className="text-base opacity-50">{scene.icon}</span>
                {scene.label}
              </motion.button>
            ))}

            {/* Decorative line */}
            <motion.div
              className="w-px h-20 mt-4"
              style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.2), transparent)' }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side scene indicator (desktop) */}
      <motion.div
        className="fixed right-6 top-1/2 -translate-y-1/2 z-[9995] hidden xl:flex flex-col gap-3"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {SCENES.map((scene) => (
          <motion.button
            key={scene.id}
            onClick={() => handleNavClick(scene.href)}
            className="group relative flex items-center gap-3"
            whileHover={{ x: -4 }}
            aria-label={scene.label}
          >
            {/* Tooltip */}
            <motion.span
              className="absolute right-full mr-3 text-xs text-white/60 whitespace-nowrap font-body tracking-widest uppercase pointer-events-none"
              initial={{ opacity: 0, x: 10 }}
              whileHover={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              {scene.label}
            </motion.span>

            {/* Dot */}
            <motion.div
              className="rounded-full transition-all duration-300"
              style={{
                width: activeScene === scene.id ? 10 : 5,
                height: activeScene === scene.id ? 10 : 5,
                background:
                  activeScene === scene.id
                    ? 'linear-gradient(135deg, #7c3aed, #ec4899)'
                    : 'rgba(255,255,255,0.3)',
                boxShadow:
                  activeScene === scene.id
                    ? '0 0 10px rgba(124,58,237,0.8)'
                    : 'none',
              }}
            />
          </motion.button>
        ))}
      </motion.div>
    </>
  );
}
