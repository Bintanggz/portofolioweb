import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';

export default function Skills() {
  const { skills } = portfolioData;

  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="skills" className="section-padding bg-surface/30">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
        className="max-w-4xl mx-auto"
      >
        <h2 className="heading-medium text-center mb-16">Technical Expertise</h2>
        
        <div className="space-y-12">
          {skills.map((skillGroup, index) => (
            <div key={index} className="flex flex-col md:flex-row md:items-start gap-6">
              <h3 className="w-full md:w-1/4 text-lg font-semibold text-textMain pt-2">
                {skillGroup.category}
              </h3>
              
              <div className="w-full md:w-3/4 flex flex-wrap gap-3">
                {skillGroup.items.map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-surface border border-borderMain rounded-lg text-sm text-textMuted hover:text-accentMain hover:border-accentMain/50 transition-colors cursor-default"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
