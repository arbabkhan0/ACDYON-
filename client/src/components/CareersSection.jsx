/**
 * components/CareersSection.jsx
 * Fetches career tracks from the real API and renders them in a grid.
 * Shows proper loading skeletons, error state, and empty state.
 */

import { motion } from 'framer-motion';
import { RefreshCw, Database, AlertTriangle, Layers } from 'lucide-react';
import useCareers from '../hooks/useCareers.js';
import CareerCard from './CareerCard.jsx';

/* ── Loading Skeleton ──────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="glass-card rounded-2xl overflow-hidden animate-pulse">
    <div className="h-1.5 w-full bg-white/10" />
    <div className="p-6">
      <div className="flex gap-4 mb-5">
        <div className="w-12 h-12 rounded-xl bg-white/10 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-5 rounded-lg bg-white/10 w-3/4" />
          <div className="h-3 rounded-lg bg-white/[0.06] w-full" />
          <div className="h-3 rounded-lg bg-white/[0.06] w-2/3" />
        </div>
      </div>
      <div className="flex gap-2 mb-5">
        {[1, 2, 3, 4].map((k) => (
          <div key={k} className="h-6 w-16 rounded-full bg-white/[0.07]" />
        ))}
      </div>
      <div className="h-14 rounded-xl bg-white/[0.05] mb-5" />
      <div className="flex justify-between">
        <div className="h-3 w-24 rounded-lg bg-white/[0.06]" />
        <div className="h-3 w-32 rounded-lg bg-white/[0.06]" />
      </div>
    </div>
  </div>
);

/* ── Error State ───────────────────────────────────────────── */
const ErrorState = ({ message, onRetry }) => (
  <div className="col-span-full flex flex-col items-center justify-center py-20 gap-5">
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center"
      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}
    >
      <AlertTriangle size={28} className="text-red-400" />
    </div>
    <div className="text-center">
      <h3 className="text-white font-semibold text-lg mb-2">Could not load career tracks</h3>
      <p className="text-slate-400 text-sm max-w-sm">{message}</p>
      <p className="text-slate-500 text-xs mt-2">
        Make sure the server is running:{' '}
        <code className="bg-white/[0.07] px-1.5 py-0.5 rounded text-slate-300">npm run dev</code>
        {' '}in <code className="bg-white/[0.07] px-1.5 py-0.5 rounded text-slate-300">naviquest/server</code>
      </p>
    </div>
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      onClick={onRetry}
      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all"
      style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' }}
    >
      <RefreshCw size={14} /> Retry
    </motion.button>
  </div>
);

/* ── Empty State ───────────────────────────────────────────── */
const EmptyState = () => (
  <div className="col-span-full flex flex-col items-center justify-center py-20 gap-5">
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center"
      style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)' }}
    >
      <Database size={28} className="text-brand-400" />
    </div>
    <div className="text-center">
      <h3 className="text-white font-semibold text-lg mb-2">No career tracks found</h3>
      <p className="text-slate-400 text-sm max-w-sm">Run the seed script to populate career data.</p>
      <code
        className="mt-3 inline-block text-xs text-slate-300 px-3 py-2 rounded-lg"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        cd naviquest/server &amp;&amp; npm run seed
      </code>
    </div>
  </div>
);

/* ── Main Component ────────────────────────────────────────── */
const CareersSection = () => {
  const { careers, isLoading, error, isEmpty, retry } = useCareers();

  return (
    <section id="careers" className="relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(6,182,212,0.08) 0%, transparent 70%)' }}
      />

      <div className="section-wrapper relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge mb-5 mx-auto">
            <Layers size={13} />
            Career Tracks
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-5 tracking-tight">
            Choose Your{' '}
            <span className="gradient-text">Path</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore industry-aligned career tracks. Each one comes with a detailed skill map, identified gaps, and a structured learning roadmap.
          </p>
          <p className="text-slate-600 text-xs mt-3">
            * Demo data — for illustrative purposes only
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {isLoading
            ? [1, 2, 3, 4].map((k) => <SkeletonCard key={k} />)
            : error
            ? <ErrorState message={error} onRetry={retry} />
            : isEmpty
            ? <EmptyState />
            : careers.map((career) => (
                <CareerCard key={career._id} career={career} />
              ))
          }
        </motion.div>
      </div>
    </section>
  );
};

export default CareersSection;
