/**
 * components/HowItWorksSection.jsx
 */

import { motion } from 'framer-motion';
import { Search, BarChart2, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon:    Search,
    title:   'Choose Your Career',
    description:
      'Browse our curated career tracks across tech, design, data, and security. Pick the role that excites you most.',
    gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
  },
  {
    number: '02',
    icon:    BarChart2,
    title:   'See Your Skill Gaps',
    description:
      "Instantly understand which skills you're missing and by how much. Get a clear, visual breakdown of your current standing.",
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
  },
  {
    number: '03',
    icon:    Rocket,
    title:   'Follow Your Roadmap',
    description:
      'Work through a structured, phase-by-phase plan. Know exactly what to learn next — and when you\'re ready for the next step.',
    gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
  },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="relative overflow-hidden">
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(6,182,212,0.06) 0%, transparent 70%)' }}
    />

    <div className="section-wrapper relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 sm:mb-20"
      >
        <span className="section-badge mb-5 mx-auto">
          <Rocket size={13} />
          How It Works
        </span>
        <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-5 tracking-tight">
          Your Journey in{' '}
          <span className="gradient-text">3 Simple Steps</span>
        </h2>
        <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
          From choosing a career to following your roadmap — it takes minutes to get started and a lifetime to master.
        </p>
      </motion.div>

      {/* Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
        {/* Connecting lines (desktop only) */}
        <div className="hidden lg:block absolute top-12 left-1/3 right-1/3 h-px"
             style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.4), transparent)' }} />

        {steps.map(({ number, icon: Icon, title, description, gradient }, i) => (
          <motion.div
            key={number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            {/* Step icon with number */}
            <div className="relative mb-6">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-glow-brand"
                style={{ background: gradient }}
              >
                <Icon size={32} className="text-white" />
              </div>
              <div
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white border-2 border-[#06060f]"
                style={{ background: gradient }}
              >
                {i + 1}
              </div>
            </div>

            {/* Step number label */}
            <p className="text-[10px] font-black text-slate-600 tracking-widest mb-2 uppercase">{number}</p>

            {/* Title */}
            <h3 className="font-display font-bold text-xl text-white mb-3">{title}</h3>

            {/* Description */}
            <p className="text-slate-400 text-base leading-relaxed">{description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
