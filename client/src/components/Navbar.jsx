/**
 * components/Navbar.jsx
 * Sticky navigation — transparent at top, glass on scroll.
 *
 * Step-6 audit:
 *  • Product   → #explorer  (career interaction section)
 *  • How It Works → #how-it-works
 *  • Career Tracks → #careers
 *  • Get Started → #explorer
 *  • Mobile menu: auto-closes on link selection, open/close toggle
 *  • No Sign In button — authentication is not part of this demo
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { label: 'Product',       href: '#explorer'    },
  { label: 'Career Tracks', href: '#careers'      },
  { label: 'How It Works',  href: '#how-it-works' },
];

const Navbar = () => {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState('');

  // Glass effect on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNav = (href) => {
    setMenuOpen(false);   // always auto-close mobile menu
    setActiveLink(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#06060f]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo — scrolls back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="NaviQuest — scroll to top"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
              <Compass size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              <span className="gradient-text">Navi</span>
              <span className="text-white">Quest</span>
            </span>
          </motion.button>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeLink === link.href
                    ? 'text-white bg-white/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Get Started CTA + hamburger */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleNav('#explorer')}
              className="hidden md:flex btn-primary text-sm py-2 px-5"
            >
              Get Started <ArrowRight size={14} />
            </motion.button>

            <button
              className="md:hidden p-2 text-slate-400 hover:text-white transition-colors rounded-lg"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu — auto-closes on any link press */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1,  y: 0  }}
            exit={{    opacity: 0,  y: -8  }}
            transition={{ duration: 0.18 }}
            className="fixed top-16 left-0 right-0 z-40 border-b border-white/[0.06]"
            style={{ background: 'rgba(6,6,15,0.97)', backdropFilter: 'blur(20px)' }}
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-300
                             hover:text-white hover:bg-white/[0.07] transition-all"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNav('#explorer')}
                className="mt-2 btn-primary text-sm justify-center"
              >
                Get Started <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
