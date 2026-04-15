import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const { hero } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accentMain/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <motion.div 
        className="text-center max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full border border-borderMain bg-surface/50 text-accentMain text-sm font-medium mb-6">
          {hero.role}
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="heading-large">
          Hi, I'm {hero.name}. <br />
          <span className="text-textMuted">Software Developer.</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="subheading mx-auto mt-6 mb-10">
          {hero.tagline}
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#projects" className="btn-primary group flex items-center justify-center gap-2 w-full sm:w-auto">
            {hero.ctaPrimary}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="btn-secondary w-full sm:w-auto">
            {hero.ctaSecondary}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
