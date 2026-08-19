/**
 * components/RoadmapSection.jsx
 * Shows the roadmap phases for one career track (fetched from API).
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import useCareer from '../hooks/useCareer.js';

const phaseGradients = [
  'linear-gradient(135deg, #7c3aed, #a855f7)',
  'linear-gradient(135deg, #06b6d4, #2563eb)',
  'linear-gradient(135deg, #10b981, #06b6d4)',
  'linear-gradient(135deg, #f59e0b, #ef4444)',
];

const PhaseCard = ({ phase, index, isLast }) => {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative flex gap-5"
    >
      {/* Timeline line */}
      {!isLast && (
        <div
          className="absolute left-5 top-12 bottom-0 w-px"
          style={{ background: 'linear-gradient(to bottom, rgba(124,58,237,0.4), transparent)' }}
        />
      )}

      {/* Phase number badge */}
      <div className="relative z-10 flex-shrink-0">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-glow-brand"
          style={{ background: phaseGradients[index % phaseGradients.length] }}
        >
          {phase.phase}
        </div>
      </div>

      {/* Phase content */}
      <div className="flex-1 pb-8">
        <button
          onClick={() => setExpanded((e) => !e)}
          className="w-full text-left glass-card rounded-xl p-4 transition-all duration-200 hover:border-brand-600/40"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-display font-bold text-base text-white">{phase.title}</h4>
            <div className="text-slate-400">
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-3 pt-3 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {phase.topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-brand-400 flex-shrink-0" />
                      <span className="text-sm text-slate-300">{topic}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
};

const RoadmapSection = () => {
  const { career, isLoading, error } = useCareer('software-engineering');

  return (
    <section id="roadmap" className="relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 90% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)' }}
      />

      <div className="section-wrapper relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Right: roadmap timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            {isLoading && (
              <div className="space-y-4 animate-pulse">
                {[1,2,3,4].map((k) => (
                  <div key={k} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex-shrink-0" />
                    <div className="flex-1 h-16 rounded-xl bg-white/[0.06]" />
                  </div>
                ))}
              </div>
            )}

            {error && (
              <p className="text-red-400 text-sm text-center py-10">Failed to load roadmap: {error}</p>
            )}

            {career && (
              <div>
                {career.roadmap.map((phase, i) => (
                  <PhaseCard
                    key={phase.phase}
                    phase={phase}
                    index={i}
                    isLast={i === career.roadmap.length - 1}
                  />
                ))}
              </div>
            )}
          </motion.div>

          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2 lg:sticky lg:top-24"
          >
            <span className="section-badge mb-6">
              <Map size={13} />
              Learning Roadmap
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-6 tracking-tight leading-tight">
              A Clear Path,{' '}
              <span className="gradient-text">Phase by Phase</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Each career track is broken into structured learning phases — from foundations to advanced topics. Click any phase to explore what you'll learn.
            </p>
            <div className="space-y-3">
              {[
                { label: 'Ordered phases', desc: 'Build knowledge progressively' },
                { label: 'Topic breakdowns', desc: 'Know exactly what to study'   },
                { label: 'Clear milestones', desc: 'Track your progress easily'    },
              ].map(({ label, desc }) => (
                <div key={label} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-brand-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-white text-sm font-semibold">{label}</span>
                    <span className="text-slate-400 text-sm"> — {desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {career && (
              <div
                className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-slate-400"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                Showing: <span className="text-white font-medium">{career.title}</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
