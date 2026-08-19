/**
 * components/CareerExplorer.jsx
 *
 * "Explore your career direction"
 * The primary product interaction on the NaviQuest home page.
 *
 * Features:
 *  • 4 selectable career cards — keyboard navigable (ArrowLeft/Right, Enter/Space)
 *  • Animated selected state (colored border, glow, checkmark)
 *  • Detail panel updates on selection:
 *      title · description · skills · skill-gap bars · next focus · roadmap flow
 *  • All data from the live API — no hardcoded career content
 *  • Loading skeletons prevent layout shift
 *  • Full error + retry handling
 *  • Mobile: 2×2 card grid, stacked detail columns
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Code2, BarChart2, Palette, Shield, Briefcase,
  Target, CheckCircle2, RefreshCw, AlertTriangle,
  Database, Activity, Compass,
} from 'lucide-react';
import useCareers from '../hooks/useCareers.js';
import useCareer  from '../hooks/useCareer.js';

// ─── Visual tokens per career ─────────────────────────────────────────────
const STYLES = {
  'software-engineering': {
    Icon:      Code2,
    iconBg:    'linear-gradient(135deg, #7c3aed, #4f46e5)',
    border:    'rgba(124,58,237,0.7)',
    activeBg:  'rgba(124,58,237,0.10)',
    glow:      '0 0 32px rgba(124,58,237,0.35)',
    textColor: '#a78bfa',
    barColor:  'linear-gradient(90deg, #7c3aed, #06b6d4)',
  },
  'data-analytics': {
    Icon:      BarChart2,
    iconBg:    'linear-gradient(135deg, #06b6d4, #2563eb)',
    border:    'rgba(6,182,212,0.7)',
    activeBg:  'rgba(6,182,212,0.08)',
    glow:      '0 0 32px rgba(6,182,212,0.3)',
    textColor: '#22d3ee',
    barColor:  'linear-gradient(90deg, #06b6d4, #2563eb)',
  },
  'product-design': {
    Icon:      Palette,
    iconBg:    'linear-gradient(135deg, #ec4899, #e11d48)',
    border:    'rgba(236,72,153,0.7)',
    activeBg:  'rgba(236,72,153,0.08)',
    glow:      '0 0 32px rgba(236,72,153,0.3)',
    textColor: '#f472b6',
    barColor:  'linear-gradient(90deg, #ec4899, #f97316)',
  },
  'cybersecurity': {
    Icon:      Shield,
    iconBg:    'linear-gradient(135deg, #10b981, #0d9488)',
    border:    'rgba(16,185,129,0.7)',
    activeBg:  'rgba(16,185,129,0.08)',
    glow:      '0 0 32px rgba(16,185,129,0.3)',
    textColor: '#34d399',
    barColor:  'linear-gradient(90deg, #10b981, #06b6d4)',
  },
};
const FALLBACK = {
  Icon: Briefcase,
  iconBg:   'linear-gradient(135deg, #64748b, #475569)',
  border:   'rgba(100,116,139,0.6)',
  activeBg: 'rgba(100,116,139,0.08)',
  glow:     'none',
  textColor:'#94a3b8',
  barColor: 'linear-gradient(90deg, #64748b, #94a3b8)',
};

// ─── Severity colour for skill-gap bars ──────────────────────────────────
const gapColour = (pct) => {
  if (pct >= 60) return { bar: 'linear-gradient(90deg,#ef4444,#f97316)', text: '#f87171' };
  if (pct >= 40) return { bar: 'linear-gradient(90deg,#f59e0b,#d97706)', text: '#fbbf24' };
  return             { bar: 'linear-gradient(90deg,#10b981,#06b6d4)',  text: '#34d399' };
};

// ─── Skeleton: selector cards ────────────────────────────────────────────
const SkeletonCards = () => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {[1,2,3,4].map((k) => (
      <div key={k} className="h-28 rounded-2xl animate-pulse"
           style={{ background: 'rgba(255,255,255,0.06)' }} />
    ))}
  </div>
);

// ─── Skeleton: detail panel ───────────────────────────────────────────────
const SkeletonDetail = () => (
  <div className="grid lg:grid-cols-2 gap-10 animate-pulse" aria-hidden="true">
    <div className="space-y-5">
      <div className="h-9 w-3/4 rounded-xl bg-white/10" />
      <div className="space-y-2">
        {[1,0.85,0.7].map((w,i) => (
          <div key={i} className="h-4 rounded-lg bg-white/[0.06]" style={{ width: `${w*100}%` }} />
        ))}
      </div>
      <div className="flex gap-2 flex-wrap">
        {[72,88,56,68].map((w,k) => (
          <div key={k} className="h-8 rounded-full bg-white/[0.07]" style={{ width: w }} />
        ))}
      </div>
      <div className="h-16 rounded-xl bg-white/[0.05]" />
    </div>
    <div className="space-y-4">
      <div className="h-5 w-36 rounded-lg bg-white/10" />
      {[1,2,3,4,5].map((k) => (
        <div key={k}>
          <div className="flex justify-between mb-1.5">
            <div className="h-3.5 w-24 rounded bg-white/[0.07]" />
            <div className="h-3.5 w-14 rounded bg-white/[0.07]" />
          </div>
          <div className="h-2.5 rounded-full bg-white/[0.06]" />
        </div>
      ))}
      <div className="mt-6 space-y-2">
        {[1,2,3,4,5].map((k) => (
          <div key={k} className="h-10 rounded-xl bg-white/[0.04]" />
        ))}
      </div>
    </div>
  </div>
);

// ─── Error states ─────────────────────────────────────────────────────────
const ListError = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-5 text-center" role="alert">
    <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
         style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.25)' }}>
      <AlertTriangle size={24} className="text-red-400" />
    </div>
    <div>
      <p className="text-white font-semibold mb-1">Could not load career tracks</p>
      <p className="text-slate-400 text-sm max-w-sm">{message}</p>
      <p className="text-slate-500 text-xs mt-2">
        Start the server:{' '}
        <code className="bg-white/[0.07] px-1.5 py-0.5 rounded text-slate-300">npm run dev</code>
        {' '}in <code className="bg-white/[0.07] px-1.5 py-0.5 rounded text-slate-300">naviquest/server</code>
      </p>
    </div>
    <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
      onClick={onRetry}
      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
      style={{ background:'rgba(239,68,68,0.15)', border:'1px solid rgba(239,68,68,0.35)' }}>
      <RefreshCw size={14} /> Retry
    </motion.button>
  </div>
);

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
    <Database size={28} className="text-brand-400" />
    <div>
      <p className="text-white font-semibold mb-1">No career tracks in database</p>
      <code className="text-xs text-slate-300 px-3 py-2 rounded-lg mt-2 inline-block"
            style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)' }}>
        cd naviquest/server &amp;&amp; npm run seed
      </code>
    </div>
  </div>
);

// ─── Roadmap flow (5 steps: 4 from API + "Career Ready") ─────────────────
const RoadmapFlow = ({ roadmap, st }) => {
  const reduced = useReducedMotion();
  const steps = [
    ...(roadmap || []).map((p) => p.title),
    'Career Ready',
  ].slice(0, 5);

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Compass size={13} style={{ color: st.textColor }} />
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          Your Roadmap
        </p>
      </div>
      {/* Vertical flow — clean, no distracting effects */}
      <div className="space-y-1.5">
        {steps.map((step, i) => {
          const isFinal = i === steps.length - 1;
          return (
            <motion.div
              key={step}
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: reduced ? 0 : i * 0.05, duration: reduced ? 0 : 0.2 }}
              className="flex items-stretch gap-3"
            >
              {/* Timeline */}
              <div className="flex flex-col items-center" style={{ width: 20 }}>
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white flex-shrink-0"
                  style={{ background: isFinal ? st.iconBg : 'rgba(255,255,255,0.12)', minWidth: 20 }}
                >
                  {isFinal ? <CheckCircle2 size={11} className="text-white" /> : i + 1}
                </div>
                {!isFinal && (
                  <div className="w-px flex-1 mt-1"
                       style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.12), transparent)', minHeight: 10 }} />
                )}
              </div>

              {/* Step content */}
              <div
                className={`flex-1 px-3 py-2 rounded-lg mb-1 text-sm ${
                  isFinal ? 'font-semibold' : 'font-medium text-slate-400'
                }`}
                style={{
                  background: isFinal ? st.activeBg : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isFinal ? st.border : 'rgba(255,255,255,0.06)'}`,
                  color: isFinal ? st.textColor : undefined,
                }}
              >
                {step}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Career detail panel ──────────────────────────────────────────────────
const DetailPanel = ({ career, st }) => {
  const reduced = useReducedMotion();

  return (
    <motion.div
      key={career.slug}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
      transition={{ duration: reduced ? 0.05 : 0.22 }}
      className="grid lg:grid-cols-2 gap-8 lg:gap-10"
    >
      {/* Left — overview */}
      <div className="space-y-5">
        <div>
          <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl mb-2 leading-tight"
              style={{ color: st.textColor }}>
            {career.title}
          </h3>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{career.description}</p>
        </div>

        {/* Skills */}
        <div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">
            Core Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {career.skills.map((s) => (
              <span key={s} className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium"
                    style={{ background: st.activeBg, border: `1px solid ${st.border}`, color: st.textColor }}>
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Next Focus */}
        <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl"
             style={{ background:'rgba(124,58,237,0.1)', border:'1px solid rgba(124,58,237,0.25)' }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
               style={{ background: st.iconBg }}>
            <Target size={16} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">
              Next Focus
            </p>
            <p className="text-white font-bold text-sm sm:text-base">{career.nextFocus}</p>
          </div>
        </div>

        {/* Roadmap */}
        {career.roadmap?.length > 0 && <RoadmapFlow roadmap={career.roadmap} st={st} />}
      </div>

      {/* Right — skill gap */}
      <div>
        {career.skillGap?.length > 0 && (
          <div className="glass-card rounded-2xl p-5 sm:p-6 h-full"
               style={{ border:`1px solid ${st.border}`, boxShadow: st.glow }}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Activity size={13} style={{ color: st.textColor }} />
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  Skill Gap Analysis
                </p>
              </div>
              <span className="text-[10px] px-2 py-1 rounded-full font-medium"
                    style={{ background:'rgba(255,255,255,0.06)', color:'#64748b' }}>
                Demo data
              </span>
            </div>

            <div className="space-y-4" role="list" aria-label="Skill gap percentages">
              {career.skillGap.map(({ skill, gapPercent }, i) => {
                const gc = gapColour(gapPercent);
                return (
                  <div key={skill} role="listitem">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-xs sm:text-sm font-medium text-white">{skill}</span>
                      <span className="text-xs font-bold tabular-nums" style={{ color: gc.text }}>
                        {gapPercent}%
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full overflow-hidden"
                         style={{ background:'rgba(255,255,255,0.07)' }}
                         role="progressbar" aria-valuenow={gapPercent}
                         aria-valuemin={0} aria-valuemax={100}
                         aria-label={`${skill}: ${gapPercent}% gap`}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: gc.bar }}
                        initial={{ width: 0 }}
                        animate={{ width: `${gapPercent}%` }}
                        transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : i * 0.06, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-4">
              {[['#f87171','High (≥60%)'],['#fbbf24','Med (40-59%)'],['#34d399','Low (<40%)']].map(([c,l]) => (
                <div key={l} className="flex items-center gap-1.5 text-xs text-slate-500">
                  <div className="w-2 h-2 rounded-full" style={{ background: c }} />
                  {l}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────
const CareerExplorer = () => {
  const { careers, isLoading: listLoading, error: listError, isEmpty, retry } = useCareers();
  const [selectedSlug, setSelectedSlug] = useState(null);
  const { career, isLoading: detailLoading, error: detailError } = useCareer(selectedSlug);
  const cardRefs = useRef([]);

  // Auto-select first career once list loads
  useEffect(() => {
    if (careers.length > 0 && !selectedSlug) {
      setSelectedSlug(careers[0].slug);
    }
  }, [careers, selectedSlug]);

  // Keyboard navigation between cards
  const handleKeyDown = (e, slug, idx) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedSlug(slug);
      return;
    }
    const move = (e.key === 'ArrowRight' || e.key === 'ArrowDown')
      ? 1
      : (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
      ? -1
      : 0;
    if (!move) return;
    e.preventDefault();
    const next = (idx + move + careers.length) % careers.length;
    setSelectedSlug(careers[next].slug);
    cardRefs.current[next]?.focus();
  };

  const showDetailSkeleton = !selectedSlug || detailLoading;

  return (
    <section id="explorer" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
           style={{ background:'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)' }} />

      <div className="section-wrapper relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="section-badge mb-5 mx-auto">
            <Compass size={13} />
            Product Showcase
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-4 tracking-tight">
            Explore your{' '}
            <span className="gradient-text">career direction</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            Select a career track. See the skill gaps, next focus, and full learning roadmap — all from the live API.
          </p>
        </motion.div>

        {/* ── Loading ── */}
        {listLoading && (
          <div className="space-y-6">
            <SkeletonCards />
            <div className="glass-card rounded-2xl p-8"><SkeletonDetail /></div>
          </div>
        )}

        {/* ── Error ── */}
        {!listLoading && listError && (
          <div className="glass-card rounded-2xl"><ListError message={listError} onRetry={retry} /></div>
        )}

        {/* ── Empty ── */}
        {!listLoading && !listError && isEmpty && (
          <div className="glass-card rounded-2xl"><EmptyState /></div>
        )}

        {/* ── Loaded ── */}
        {!listLoading && !listError && !isEmpty && (
          <div className="space-y-5">
            {/* Career selector cards */}
            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
              role="radiogroup"
              aria-label="Select a career track"
            >
              {careers.map((c, idx) => {
                const st = STYLES[c.slug] || FALLBACK;
                const { Icon } = st;
                const isActive = selectedSlug === c.slug;

                return (
                  <motion.button
                    key={c.slug}
                    ref={(el) => { cardRefs.current[idx] = el; }}
                    role="radio"
                    aria-checked={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setSelectedSlug(c.slug)}
                    onKeyDown={(e) => handleKeyDown(e, c.slug, idx)}
                    whileHover={{ y: isActive ? 0 : -3 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    className="relative p-3.5 sm:p-4 rounded-2xl text-left flex flex-col gap-2.5 sm:gap-3 outline-none min-h-[110px]
                               focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                    style={{
                      background:  isActive ? st.activeBg          : 'rgba(255,255,255,0.04)',
                      border:      `1px solid ${isActive ? st.border : 'rgba(255,255,255,0.08)'}`,
                      boxShadow:   isActive ? st.glow               : 'none',
                      transition:  'background 0.2s, border-color 0.2s, box-shadow 0.2s',
                      '--tw-ring-color': st.border,
                    }}
                    aria-label={c.title}
                  >
                    {/* Selected checkmark */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1    }}
                          exit={{    opacity: 0, scale: 0.6  }}
                          transition={{ duration: 0.18 }}
                          className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ background: st.iconBg }}
                        >
                          <CheckCircle2 size={11} className="text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Icon */}
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                         style={{ background: isActive ? st.iconBg : 'rgba(255,255,255,0.09)' }}>
                      <Icon size={18} className="text-white" />
                    </div>

                    {/* Name */}
                    <div>
                      <p className="text-sm font-semibold leading-tight"
                         style={{ color: isActive ? st.textColor : '#e2e8f0' }}>
                        {c.title}
                      </p>
                      {/* Short tagline from API description */}
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug line-clamp-2">
                        {c.description?.split('.')[0] || ''}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div
              className="glass-card rounded-2xl p-6 sm:p-8"
              role="region"
              aria-label="Career detail"
              aria-live="polite"
            >
              {showDetailSkeleton && <SkeletonDetail />}

              {!showDetailSkeleton && detailError && (
                <div className="flex flex-col items-center py-12 gap-3" role="alert">
                  <AlertTriangle size={22} className="text-red-400" />
                  <p className="text-slate-400 text-sm">{detailError}</p>
                </div>
              )}

              {!showDetailSkeleton && !detailError && career && (
                <AnimatePresence mode="wait">
                  <DetailPanel
                    key={career.slug}
                    career={career}
                    st={STYLES[career.slug] || FALLBACK}
                  />
                </AnimatePresence>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CareerExplorer;
