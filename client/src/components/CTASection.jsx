/**
 * components/CTASection.jsx
 *
 * Step-6 audit: "Build My Career Path" → #explorer (not a dead button)
 */

import { motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';

const scrollTo = (id) =>
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

const CTASection = () => (
  <section className="relative overflow-hidden py-24 lg:py-32">
    {/* Gradient background */}
    <div className="absolute inset-0"
         style={{ background:'linear-gradient(135deg, rgba(76,29,149,0.6) 0%, rgba(30,27,75,0.8) 50%, rgba(12,74,110,0.6) 100%)' }} />
    <div className="absolute top-0 left-0 right-0 h-px"
         style={{ background:'linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)' }} />
    <div className="absolute bottom-0 left-0 right-0 h-px"
         style={{ background:'linear-gradient(90deg, transparent, rgba(6,182,212,0.5), transparent)' }} />

    {/* Orbs */}
    <motion.div className="orb w-80 h-80 opacity-20"
      style={{ background:'#7c3aed', top:'-20%', left:'-5%' }}
      animate={{ x:[0,20,0], y:[0,-10,0] }}
      transition={{ duration:10, repeat:Infinity, ease:'easeInOut' }} />
    <motion.div className="orb w-64 h-64 opacity-15"
      style={{ background:'#06b6d4', bottom:'-20%', right:'-5%' }}
      animate={{ x:[0,-20,0], y:[0,10,0] }}
      transition={{ duration:12, repeat:Infinity, ease:'easeInOut' }} />

    <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow-brand"
             style={{ background:'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
          <Compass size={28} className="text-white" />
        </div>

        {/* Headline */}
        <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight text-balance">
          Ready to Navigate
          <br />
          <span className="gradient-text">Your Career?</span>
        </h2>

        <p className="text-slate-300 text-lg lg:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Start with any career track. See your skill gaps. Follow your roadmap. Your next role is closer than you think.
        </p>

        {/* CTAs — both scroll to the explorer interaction */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#explorer')}
            className="btn-primary py-4 px-8 text-base"
            aria-label="Build my career path — opens career selector"
          >
            <Sparkles size={16} />
            Build My Career Path
            <ArrowRight size={16} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#how-it-works')}
            className="btn-ghost py-4 px-8 text-base"
            aria-label="See how NaviQuest works"
          >
            See How It Works
          </motion.button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
