/**
 * components/SkillGapSection.jsx
 * Visual skill-gap display using real API data from the Software Engineering track.
 *
 * NOTE: All percentages are illustrative product-demo values.
 * They do NOT represent real statistics about learners or the job market.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ChevronDown } from 'lucide-react';
import useCareer from '../hooks/useCareer.js';

const careerOptions = [
  { slug: 'software-engineering', label: 'Software Engineering' },
  { slug: 'data-analytics',       label: 'Data Analytics'       },
  { slug: 'product-design',       label: 'Product Design'       },
  { slug: 'cybersecurity',        label: 'Cybersecurity'         },
];

/* Colour per gap level */
const getBarStyle = (gap) => {
  if (gap >= 60) return 'linear-gradient(90deg, #ef4444, #f97316)';   // high gap
  if (gap >= 40) return 'linear-gradient(90deg, #f59e0b, #eab308)';   // medium
  return 'linear-gradient(90deg, #10b981, #06b6d4)';                   // low gap
};
const getTextColor = (gap) => {
  if (gap >= 60) return 'text-red-400';
  if (gap >= 40) return 'text-yellow-400';
  return 'text-emerald-400';
};

const SkillGapSection = () => {
  const [selectedSlug, setSelectedSlug] = useState('software-engineering');
  const { career, isLoading, error } = useCareer(selectedSlug);

  return (
    <section id="skill-gap" className="relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 10% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)' }}
      />

      <div className="section-wrapper relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: text ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge mb-6">
              <Activity size={13} />
              Skill Gap Analysis
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-6 tracking-tight leading-tight">
              See Exactly Where{' '}
              <span className="gradient-text">You Stand</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              NaviQuest maps your current skills against what each career track demands. The gap percentages show how much of each skill still needs development — so you know exactly where to start.
            </p>
            <p className="text-slate-500 text-xs leading-relaxed p-3 rounded-xl"
               style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              * Demo data — skill gap percentages are illustrative examples, not real statistics.
            </p>

            {/* Career selector */}
            <div className="mt-8">
              <p className="text-sm text-slate-400 mb-3">Try a different career track:</p>
              <div className="relative inline-block">
                <select
                  value={selectedSlug}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                  className="appearance-none pr-10 pl-4 py-2.5 rounded-xl text-sm font-medium text-white cursor-pointer"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(124,58,237,0.35)',
                    outline: 'none',
                  }}
                >
                  {careerOptions.map(({ slug, label }) => (
                    <option key={slug} value={slug} style={{ background: '#0d0d1a' }}>
                      {label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* ── Right: skill bars ─────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-2xl p-8"
          >
            {isLoading && (
              <div className="space-y-5 animate-pulse">
                {[1,2,3,4,5].map((k) => (
                  <div key={k}>
                    <div className="flex justify-between mb-2">
                      <div className="h-4 w-28 rounded bg-white/10" />
                      <div className="h-4 w-12 rounded bg-white/10" />
                    </div>
                    <div className="h-2.5 rounded-full bg-white/[0.07]" />
                  </div>
                ))}
              </div>
            )}

            {error && (
              <div className="text-center py-8">
                <p className="text-red-400 text-sm">Failed to load: {error}</p>
              </div>
            )}

            {career && (
              <>
                <div className="flex items-center justify-between mb-7">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Career Track</p>
                    <h3 className="font-display font-bold text-lg text-white">{career.title}</h3>
                  </div>
                  <div
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold"
                    style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd' }}
                  >
                    {career.skillGap.length} skills mapped
                  </div>
                </div>

                <div className="space-y-5">
                  {career.skillGap.map(({ skill, gapPercent }, i) => (
                    <div key={skill}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-white">{skill}</span>
                        <span className={`text-xs font-bold ${getTextColor(gapPercent)}`}>
                          {gapPercent}% gap
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: getBarStyle(gapPercent) }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${gapPercent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.0, delay: i * 0.1, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Next focus */}
                <div
                  className="mt-7 p-4 rounded-xl flex items-center gap-3"
                  style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)' }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                       style={{ background: 'rgba(124,58,237,0.3)' }}>
                    <Activity size={14} className="text-brand-300" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Top Priority</p>
                    <p className="text-sm font-bold text-white">{career.nextFocus}</p>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillGapSection;
