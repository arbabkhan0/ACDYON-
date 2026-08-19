/**
 * components/CareerDashboard.jsx
 *
 * Interactive career selector + full detail dashboard.
 *
 * API Flow:
 *   1. GET /api/careers        — list of 4 career tabs (no roadmap)
 *   2. GET /api/careers/:slug  — full detail on tab selection
 *
 * States handled:
 *   • List loading    → skeleton tabs + skeleton detail
 *   • List error      → full-section error banner + Retry button
 *   • List empty      → seed-script instructions
 *   • Detail loading  → skeleton detail (tabs remain visible)
 *   • Detail error    → inline error inside panel (tabs remain visible)
 *   • Fully loaded    → interactive dashboard
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2, BarChart2, Palette, Shield, Briefcase,
  Target, Map, RefreshCw, AlertTriangle, Database, Activity,
  Layers,
} from 'lucide-react';
import useCareers from '../hooks/useCareers.js';
import useCareer  from '../hooks/useCareer.js';

// ─── Per-career visual tokens ──────────────────────────────────────────────
const CAREER_STYLES = {
  'software-engineering': {
    Icon:      Code2,
    iconBg:    'linear-gradient(135deg, #7c3aed, #4f46e5)',
    border:    'rgba(124,58,237,0.55)',
    glow:      'rgba(124,58,237,0.18)',
    textColor: '#a78bfa',
    barGlow:   '0 0 20px rgba(124,58,237,0.3)',
  },
  'data-analytics': {
    Icon:      BarChart2,
    iconBg:    'linear-gradient(135deg, #06b6d4, #2563eb)',
    border:    'rgba(6,182,212,0.55)',
    glow:      'rgba(6,182,212,0.15)',
    textColor: '#22d3ee',
    barGlow:   '0 0 20px rgba(6,182,212,0.25)',
  },
  'product-design': {
    Icon:      Palette,
    iconBg:    'linear-gradient(135deg, #ec4899, #e11d48)',
    border:    'rgba(236,72,153,0.55)',
    glow:      'rgba(236,72,153,0.15)',
    textColor: '#f472b6',
    barGlow:   '0 0 20px rgba(236,72,153,0.25)',
  },
  'cybersecurity': {
    Icon:      Shield,
    iconBg:    'linear-gradient(135deg, #10b981, #0d9488)',
    border:    'rgba(16,185,129,0.55)',
    glow:      'rgba(16,185,129,0.15)',
    textColor: '#34d399',
    barGlow:   '0 0 20px rgba(16,185,129,0.25)',
  },
};

const FALLBACK_STYLE = {
  Icon:      Briefcase,
  iconBg:    'linear-gradient(135deg, #64748b, #475569)',
  border:    'rgba(100,116,139,0.5)',
  glow:      'rgba(100,116,139,0.12)',
  textColor: '#94a3b8',
  barGlow:   'none',
};

// ─── Skill-gap bar colour by severity ─────────────────────────────────────
const getGapStyle = (pct) => {
  if (pct >= 60) return { bar: 'linear-gradient(90deg, #ef4444, #f97316)', color: '#f87171' };
  if (pct >= 40) return { bar: 'linear-gradient(90deg, #f59e0b, #d97706)', color: '#fbbf24' };
  return             { bar: 'linear-gradient(90deg, #10b981, #06b6d4)',  color: '#34d399' };
};

// ─── Skeleton: 4 tab buttons ───────────────────────────────────────────────
const SkeletonTabs = () => (
  <div className="flex gap-3 flex-wrap" aria-hidden="true">
    {[140, 155, 130, 125].map((w, k) => (
      <div
        key={k}
        className="h-12 rounded-xl animate-pulse"
        style={{ width: w, background: 'rgba(255,255,255,0.07)' }}
      />
    ))}
  </div>
);

// ─── Skeleton: detail panel (matches loaded layout exactly) ───────────────
const SkeletonDetail = () => (
  <div className="grid lg:grid-cols-2 gap-10 animate-pulse" aria-hidden="true">
    {/* Left col */}
    <div className="space-y-5">
      <div className="h-9 w-3/4 rounded-xl bg-white/10" />
      <div className="space-y-2">
        <div className="h-4 w-full rounded-lg bg-white/[0.06]" />
        <div className="h-4 w-5/6 rounded-lg bg-white/[0.06]" />
        <div className="h-4 w-4/6 rounded-lg bg-white/[0.06]" />
      </div>
      <div className="flex flex-wrap gap-2">
        {[72, 88, 56, 68].map((w, k) => (
          <div key={k} className="h-8 rounded-full bg-white/[0.07]" style={{ width: w }} />
        ))}
      </div>
      <div className="h-16 rounded-xl bg-white/[0.05]" />
      <div className="space-y-2">
        {[1, 2, 3, 4].map((k) => (
          <div key={k} className="h-14 rounded-xl bg-white/[0.04]" />
        ))}
      </div>
    </div>
    {/* Right col */}
    <div className="space-y-4">
      <div className="h-5 w-36 rounded-lg bg-white/10 mb-5" />
      {[1, 2, 3, 4, 5].map((k) => (
        <div key={k}>
          <div className="flex justify-between mb-1.5">
            <div className="h-3.5 w-24 rounded bg-white/[0.07]" />
            <div className="h-3.5 w-14 rounded bg-white/[0.07]" />
          </div>
          <div className="h-2.5 rounded-full bg-white/[0.06]" />
        </div>
      ))}
    </div>
  </div>
);

// ─── Full-section error (list failed) ─────────────────────────────────────
const ListErrorState = ({ message, onRetry }) => (
  <div
    className="glass-card rounded-2xl flex flex-col items-center justify-center py-20 gap-5 text-center px-6"
    role="alert"
  >
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center"
      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}
    >
      <AlertTriangle size={28} className="text-red-400" />
    </div>
    <div>
      <h3 className="text-white font-semibold text-lg mb-2">Could not load careers</h3>
      <p className="text-slate-400 text-sm mb-1 max-w-sm">{message}</p>
      <p className="text-slate-500 text-xs">
        Make sure the server is running:{' '}
        <code className="bg-white/[0.07] px-1.5 py-0.5 rounded text-slate-300">npm run dev</code>
        {' '}inside{' '}
        <code className="bg-white/[0.07] px-1.5 py-0.5 rounded text-slate-300">naviquest/server</code>
      </p>
    </div>
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onRetry}
      className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white"
      style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.35)' }}
    >
      <RefreshCw size={14} /> Retry
    </motion.button>
  </div>
);

// ─── Empty database state ──────────────────────────────────────────────────
const EmptyState = () => (
  <div className="glass-card rounded-2xl flex flex-col items-center justify-center py-20 gap-5 text-center px-6">
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center"
      style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)' }}
    >
      <Database size={28} className="text-brand-400" />
    </div>
    <div>
      <h3 className="text-white font-semibold text-lg mb-2">No career tracks found</h3>
      <p className="text-slate-400 text-sm mb-3">Run the seed script to populate the database.</p>
      <code
        className="text-xs text-slate-300 px-3 py-2 rounded-lg"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        cd naviquest/server &amp;&amp; npm run seed
      </code>
    </div>
  </div>
);

// ─── Inline detail error (tab stays active) ────────────────────────────────
const DetailErrorState = ({ message, slug }) => {
  const is404 = message?.includes('404') || message?.toLowerCase().includes('not found');
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4" role="alert">
      <AlertTriangle size={26} className="text-red-400" />
      <div className="text-center max-w-sm">
        <p className="text-white font-semibold mb-1">
          {is404 ? `Career "${slug}" not found` : 'Failed to load career details'}
        </p>
        <p className="text-slate-400 text-sm">{message}</p>
      </div>
    </div>
  );
};

// ─── Career detail panel ───────────────────────────────────────────────────
const CareerDetail = ({ career, st }) => (
  <motion.div
    key={career.slug}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={   { opacity: 0, y: -8 }}
    transition={{ duration: 0.28 }}
    className="grid lg:grid-cols-2 gap-10"
  >
    {/* ── Left: overview ─────────────────────────────────────────────── */}
    <div className="space-y-6">

      {/* Title + description */}
      <div>
        <h3
          className="font-display font-black text-3xl sm:text-4xl mb-3 leading-tight"
          style={{ color: st.textColor }}
        >
          {career.title}
        </h3>
        <p className="text-slate-400 text-base leading-relaxed">{career.description}</p>
      </div>

      {/* Core skills */}
      <div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
          Core Skills
        </p>
        <div className="flex flex-wrap gap-2">
          {career.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
              style={{
                background: st.glow,
                border:     `1px solid ${st.border}`,
                color:      st.textColor,
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Next focus */}
      <div
        className="flex items-center gap-4 p-4 rounded-xl"
        style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)' }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: st.iconBg }}
        >
          <Target size={18} className="text-white" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">
            Next Focus
          </p>
          <p className="text-white font-bold text-lg">{career.nextFocus}</p>
        </div>
      </div>

      {/* Roadmap */}
      {career.roadmap?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Map size={13} style={{ color: st.textColor }} />
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Learning Roadmap
            </p>
          </div>
          <div className="space-y-2">
            {career.roadmap.map((phase, i) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
                className="flex items-start gap-3 p-3.5 rounded-xl"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border:     '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black text-white flex-shrink-0 mt-0.5"
                  style={{ background: st.iconBg }}
                >
                  {phase.phase}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold mb-1">{phase.title}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {phase.topics.join(' · ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>

    {/* ── Right: skill gap ─────────────────────────────────────────────── */}
    <div>
      {career.skillGap?.length > 0 && (
        <div
          className="glass-card rounded-2xl p-6 h-full"
          style={{
            border: `1px solid ${st.border}`,
            boxShadow: st.barGlow,
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity size={14} style={{ color: st.textColor }} />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Skill Gap Analysis
              </p>
            </div>
            <span
              className="text-[10px] px-2.5 py-1 rounded-full font-semibold"
              style={{ background: 'rgba(255,255,255,0.06)', color: '#64748b' }}
            >
              Demo data
            </span>
          </div>

          {/* Bars */}
          <div className="space-y-4 mb-6">
            {career.skillGap.map(({ skill, gapPercent }, i) => {
              const gs = getGapStyle(gapPercent);
              return (
                <div key={skill}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-white">{skill}</span>
                    <span className="text-xs font-bold tabular-nums" style={{ color: gs.color }}>
                      {gapPercent}% gap
                    </span>
                  </div>
                  <div
                    className="h-2.5 rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.07)' }}
                    role="progressbar"
                    aria-valuenow={gapPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill} skill gap: ${gapPercent}%`}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: gs.bar }}
                      initial={{ width: 0 }}
                      animate={{ width: `${gapPercent}%` }}
                      transition={{ duration: 0.85, delay: i * 0.09, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div
            className="pt-4 border-t border-white/[0.06] flex items-center flex-wrap gap-5"
          >
            {[
              { label: 'High (≥60%)',   color: '#f87171' },
              { label: 'Med (40–59%)', color: '#fbbf24' },
              { label: 'Low (<40%)',    color: '#34d399' },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs text-slate-500">
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                {label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </motion.div>
);

// ─── Main Dashboard ────────────────────────────────────────────────────────
const CareerDashboard = () => {
  const {
    careers,
    isLoading: listLoading,
    error:     listError,
    isEmpty,
    retry,
  } = useCareers();

  const [selectedSlug, setSelectedSlug] = useState(null);

  const {
    career,
    isLoading: detailLoading,
    error:     detailError,
  } = useCareer(selectedSlug);

  // Auto-select first career once list arrives
  useEffect(() => {
    if (careers.length > 0 && !selectedSlug) {
      setSelectedSlug(careers[0].slug);
    }
  }, [careers, selectedSlug]);

  // Show detail skeleton when slug not yet chosen OR detail is fetching
  const showDetailSkeleton = !selectedSlug || detailLoading;

  return (
    <section id="dashboard" className="relative overflow-hidden">
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="section-wrapper relative z-10">
        {/* ── Section header ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-badge mb-5 mx-auto">
            <Layers size={13} />
            Career Dashboard
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-5 tracking-tight">
            Explore Any{' '}
            <span className="gradient-text">Career Track</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Select a career below. Skills, gaps, and roadmap all update live from the API — no page reload required.
          </p>
        </motion.div>

        {/* ── List loading ───────────────────────────────────────────── */}
        {listLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <SkeletonTabs />
            <div className="glass-card rounded-2xl p-8">
              <SkeletonDetail />
            </div>
          </motion.div>
        )}

        {/* ── List error ─────────────────────────────────────────────── */}
        {!listLoading && listError && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <ListErrorState message={listError} onRetry={retry} />
          </motion.div>
        )}

        {/* ── Empty DB ───────────────────────────────────────────────── */}
        {!listLoading && !listError && isEmpty && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <EmptyState />
          </motion.div>
        )}

        {/* ── Loaded ─────────────────────────────────────────────────── */}
        {!listLoading && !listError && !isEmpty && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Career Tabs */}
            <div
              className="flex gap-3 flex-wrap"
              role="tablist"
              aria-label="Career tracks"
            >
              {careers.map((c) => {
                const st      = CAREER_STYLES[c.slug] || FALLBACK_STYLE;
                const { Icon } = st;
                const isActive = selectedSlug === c.slug;

                return (
                  <motion.button
                    key={c.slug}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="career-panel"
                    onClick={() => setSelectedSlug(c.slug)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                    style={{
                      background:  isActive ? st.glow               : 'rgba(255,255,255,0.05)',
                      border:      `1px solid ${isActive ? st.border : 'rgba(255,255,255,0.09)'}`,
                      color:       isActive ? st.textColor           : '#64748b',
                      boxShadow:   isActive ? `0 0 24px ${st.glow}`  : 'none',
                    }}
                  >
                    {/* Icon badge */}
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center"
                      style={{ background: isActive ? st.iconBg : 'rgba(255,255,255,0.1)' }}
                    >
                      <Icon size={13} className="text-white" />
                    </div>

                    {c.title}

                    {/* Active indicator line */}
                    {isActive && (
                      <motion.span
                        layoutId="tab-indicator"
                        className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${st.textColor}, transparent)`,
                        }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Detail Panel */}
            <div
              id="career-panel"
              role="tabpanel"
              className="glass-card rounded-2xl p-8"
            >
              {/* Detail loading skeleton */}
              {showDetailSkeleton && <SkeletonDetail />}

              {/* Detail error */}
              {!showDetailSkeleton && detailError && (
                <DetailErrorState message={detailError} slug={selectedSlug} />
              )}

              {/* Detail content — keyed so AnimatePresence detects career change */}
              {!showDetailSkeleton && !detailError && career && (
                <AnimatePresence mode="wait">
                  <CareerDetail
                    key={career.slug}
                    career={career}
                    st={CAREER_STYLES[career.slug] || FALLBACK_STYLE}
                  />
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CareerDashboard;
