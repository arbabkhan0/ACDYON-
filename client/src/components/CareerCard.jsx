/**
 * components/CareerCard.jsx
 * Individual career track card — fetched from the real API.
 */

import { motion } from 'framer-motion';
import { ArrowRight, Target, Code2, BarChart2, Palette, Shield, Briefcase } from 'lucide-react';

/* Icon map — resolved by the career's icon field from the API */
const ICON_MAP = { Code2, BarChart2, Palette, Shield, Briefcase };

/**
 * Resolve icon by name — falls back to Briefcase if unrecognised.
 */
const DynamicIcon = ({ name, size = 20, className }) => {
  const Icon = ICON_MAP[name] || Briefcase;
  return <Icon size={size} className={className} />;
};

/* Map career slugs to gradient pairs and accent colours */
const careerStyles = {
  'software-engineering': {
    gradient: 'from-violet-500 to-indigo-600',
    glow:     'rgba(124,58,237,0.35)',
    iconBg:   'linear-gradient(135deg, #7c3aed, #4f46e5)',
  },
  'data-analytics': {
    gradient: 'from-cyan-500 to-blue-600',
    glow:     'rgba(6,182,212,0.3)',
    iconBg:   'linear-gradient(135deg, #06b6d4, #2563eb)',
  },
  'product-design': {
    gradient: 'from-pink-500 to-rose-600',
    glow:     'rgba(236,72,153,0.3)',
    iconBg:   'linear-gradient(135deg, #ec4899, #e11d48)',
  },
  'cybersecurity': {
    gradient: 'from-emerald-500 to-teal-600',
    glow:     'rgba(16,185,129,0.3)',
    iconBg:   'linear-gradient(135deg, #10b981, #0d9488)',
  },
};

const fallbackStyle = {
  gradient: 'from-slate-500 to-slate-600',
  glow:     'rgba(100,116,139,0.3)',
  iconBg:   'linear-gradient(135deg, #64748b, #475569)',
};


const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const CareerCard = ({ career }) => {
  const style = careerStyles[career.slug] || fallbackStyle;

  const handleClick = () => {
    document.querySelector('#explorer')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View ${career.title} details and roadmap`}
      className="glass-card rounded-2xl overflow-hidden flex flex-col cursor-pointer group focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
      style={{
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)';
        e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.2), 0 0 40px ${style.glow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {/* Top gradient bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${style.gradient}`} />

      <div className="p-6 flex flex-col flex-1">
        {/* Icon + Title */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: style.iconBg }}
          >
            <DynamicIcon name={career.icon} size={22} className="text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white leading-tight mb-1">
              {career.title}
            </h3>
            <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">
              {career.description}
            </p>
          </div>
        </div>

        {/* Core Skills */}
        <div className="mb-4">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Core Skills
          </p>
          <div className="flex flex-wrap gap-1.5">
            {career.skills.slice(0, 4).map((skill) => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Next Focus */}
        <div
          className="flex items-center gap-2.5 p-3 rounded-xl mb-5"
          style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}
        >
          <Target size={14} className="text-brand-400 flex-shrink-0" />
          <div>
            <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
              Next Focus
            </span>
            <p className="text-sm text-white font-semibold">{career.nextFocus}</p>
          </div>
        </div>

        {/* Explore link */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {career.roadmap?.length || 4} roadmap phases
          </span>
          <motion.span
            whileHover={{ x: 4 }}
            className="flex items-center gap-1 text-sm font-semibold text-brand-400 group-hover:text-brand-300 transition-colors"
          >
            Explore Roadmap <ArrowRight size={13} />
          </motion.span>
        </div>
      </div>
    </motion.article>
  );
};

export default CareerCard;
