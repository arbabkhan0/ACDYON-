/**
 * components/FeaturesSection.jsx
 */

import { motion } from 'framer-motion';
import { Zap, Map, Target, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    iconGradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    title: 'Skill Gap Analysis',
    description:
      "Instantly see which skills you're missing compared to industry benchmarks. Prioritise what matters most — not just what looks impressive.",
    highlight: 'Know exactly where to focus',
  },
  {
    icon: Map,
    iconGradient: 'linear-gradient(135deg, #06b6d4, #2563eb)',
    title: 'Structured Roadmaps',
    description:
      'Follow a clear, phase-by-phase learning plan tailored to your chosen career. No guessing, no wasted effort — just a straight path forward.',
    highlight: 'Step-by-step clarity',
  },
  {
    icon: Target,
    iconGradient: 'linear-gradient(135deg, #ec4899, #e11d48)',
    title: 'Next Focus Recommendations',
    description:
      'Get a single, high-priority skill recommendation for each career track. Start with the skill that unlocks the most doors.',
    highlight: 'One skill at a time',
  },
  {
    icon: Zap,
    iconGradient: 'linear-gradient(135deg, #10b981, #0d9488)',
    title: 'Real Career Tracks',
    description:
      'Explore tracks across Software Engineering, Data Analytics, Product Design, and Cybersecurity — built around what employers actually want.',
    highlight: 'Industry-aligned paths',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0 },
};

const FeaturesSection = () => (
  <section id="features" className="relative overflow-hidden">
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse 70% 50% at 20% 50%, rgba(124,58,237,0.07) 0%, transparent 70%)' }}
    />

    <div className="section-wrapper relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="section-badge mb-5 mx-auto">
          <Zap size={13} />
          Platform Features
        </span>
        <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-5 tracking-tight">
          Everything You Need to{' '}
          <span className="gradient-text">Level Up</span>
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          NaviQuest gives you the clarity, direction, and structure to stop guessing and start growing.
        </p>
      </motion.div>

      {/* Features grid */}
      <motion.div
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {features.map(({ icon: Icon, iconGradient, title, description, highlight }) => (
          <motion.div
            key={title}
            variants={cardVariants}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="glass-card rounded-2xl p-6 flex flex-col cursor-default glass-card-hover"
          >
            {/* Icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: iconGradient }}
            >
              <Icon size={22} className="text-white" />
            </div>

            {/* Title */}
            <h3 className="font-display font-bold text-lg text-white mb-2">{title}</h3>

            {/* Description */}
            <p className="text-slate-400 text-sm leading-relaxed flex-1">{description}</p>

            {/* Highlight pill */}
            <div
              className="mt-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold self-start"
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)', color: '#c4b5fd' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              {highlight}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FeaturesSection;
