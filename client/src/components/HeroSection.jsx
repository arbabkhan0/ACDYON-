/**
 * components/HeroSection.jsx
 *
 * Step-7 audit fixes:
 *  • h1 size: text-4xl (mobile) not text-5xl — was 48px on 390px, now 36px
 *  • Floating preview card: hidden on mobile (<lg) — prevents extra height / tap confusion
 *  • Orbs: contained, not cause horizontal overflow
 *  • Floating badges: clipped inside card wrapper, no -left-4/-right-4 overflow
 *  • prefers-reduced-motion: infinite float animations stopped
 *  • Stats: wrap gracefully, gap reduced on mobile
 *  • UX: subtitle shortened and clarified — answers "who it's for" and "what it does"
 *  • Scroll indicator: purely decorative, hidden on reduced motion
 */

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Target, MapPin } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

const stats = [
  { value: '4',    label: 'Career Tracks'  },
  { value: '20+',  label: 'Core Skills'    },
  { value: '100%', label: 'Free to Try'    },
];

/* Floating preview card — only rendered on lg+ screens */
const FloatingPreviewCard = () => {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0   }}
      transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
      className="relative w-full max-w-xs mx-auto"
      aria-hidden="true"
    >
      {/* Glow behind card */}
      <div
        className="absolute inset-0 rounded-2xl blur-2xl opacity-30 -z-10"
        style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
      />

      {/* Main card — float animation only when motion is ok */}
      <motion.div
        animate={reduced ? {} : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-card rounded-2xl p-5 shadow-card"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Your Career Track</p>
            <h3 className="text-white font-display font-bold text-base">Software Engineering</h3>
          </div>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}>
            <span className="text-white text-sm" role="img" aria-label="laptop">💻</span>
          </div>
        </div>

        {/* Skill bars */}
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
          Skill Progress
        </p>
        {[
          { skill: 'React',         pct: 65 },
          { skill: 'System Design', pct: 33 },
          { skill: 'Node.js',       pct: 58 },
        ].map(({ skill, pct }, i) => (
          <div key={skill} className="mb-2.5">
            <div className="flex justify-between mb-1">
              <span className="text-xs text-slate-300">{skill}</span>
              <span className="text-xs text-brand-400 font-semibold">{pct}%</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.8 + i * 0.15, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}

        {/* Next focus */}
        <div className="mt-3 p-2.5 rounded-xl"
             style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)' }}>
          <div className="flex items-center gap-2">
            <Target size={12} className="text-brand-400 flex-shrink-0" />
            <span className="text-xs text-slate-400">Next Focus</span>
          </div>
          <p className="text-sm font-semibold text-white mt-1">System Design</p>
        </div>

        {/* Badges — fully inside card, no negative overflow */}
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <motion.div
            animate={reduced ? {} : { y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="glass-card rounded-lg px-2.5 py-1.5 flex items-center gap-1.5"
          >
            <TrendingUp size={11} className="text-accent-400" />
            <span className="text-xs text-white font-medium">On Track</span>
          </motion.div>
          <motion.div
            animate={reduced ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="glass-card rounded-lg px-2.5 py-1.5 flex items-center gap-1.5"
          >
            <MapPin size={11} className="text-brand-400" />
            <span className="text-xs text-white font-medium">Phase 3 of 4</span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const HeroSection = () => {
  const reduced = useReducedMotion();

  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      className="relative min-h-screen flex items-center pt-16"
      style={{ overflow: 'hidden' }}
      aria-label="Hero — NaviQuest career navigation platform"
    >
      {/* ── Background effects ───────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(124,58,237,0.35) 0%, transparent 70%)' }}
      />

      {/* Orbs — contained, won't cause horizontal scroll */}
      <motion.div
        className="orb opacity-20"
        style={{ background: '#7c3aed', width: 480, height: 480, top: '5%', left: '-15%' }}
        animate={reduced ? {} : { x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="orb opacity-10"
        style={{ background: '#06b6d4', width: 320, height: 320, top: '45%', right: '-12%' }}
        animate={reduced ? {} : { x: [0, -18, 0], y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        aria-hidden="true"
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start mb-5">
              <span className="section-badge">
                <Sparkles size={13} />
                Career Navigation Platform
              </span>
            </motion.div>

            {/* Headline — who it's for, what it does, in 5 words */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-balance mb-4"
            >
              Navigate Your{' '}
              <span className="gradient-text">Career</span>{' '}
              with Confidence
            </motion.h1>

            {/* Subtitle — value prop in 2 lines */}
            <motion.p
              variants={fadeUp}
              className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
            >
              For developers, analysts, designers, and security professionals.
              Spot your skill gaps, follow a structured roadmap, and reach your next role faster.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollTo('#explorer')}
                className="btn-primary text-base py-3.5 px-8"
                aria-label="Build my career path — opens career selector"
              >
                Build My Career Path <ArrowRight size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollTo('#features')}
                className="btn-ghost text-base py-3.5 px-8"
                aria-label="Explore NaviQuest features"
              >
                Explore NaviQuest
              </motion.button>
            </motion.div>

            {/* Stats — flex-wrap safe on 390px */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-x-8 gap-y-4 justify-center lg:justify-start"
            >
              {stats.map(({ value, label }, i) => (
                <div key={i} className="text-center lg:text-left">
                  <p className="font-display font-black text-2xl sm:text-3xl gradient-text">{value}</p>
                  <p className="text-slate-400 text-xs mt-0.5 whitespace-nowrap">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Preview card (hidden on mobile to save viewport height) */}
          <div className="hidden lg:flex justify-center lg:justify-end">
            <FloatingPreviewCard />
          </div>
        </div>
      </div>

      {/* Scroll indicator — decorative only, hidden when motion reduced */}
      {!reduced && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <div className="w-px h-8 rounded-full"
               style={{ background: 'linear-gradient(to bottom, transparent, rgba(124,58,237,0.6))' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
        </motion.div>
      )}
    </section>
  );
};

export default HeroSection;
