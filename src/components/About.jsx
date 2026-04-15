import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';

export default function About() {
  const { about } = portfolioData;

  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="about" className="section-padding bg-surface/30">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
        className="max-w-4xl mx-auto"
      >
        <h2 className="heading-medium text-center mb-12">{about.heading}</h2>
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden glass-card relative p-2">
            <div className="w-full h-full rounded-xl bg-surfaceHover overflow-hidden relative">
              {/* Elegant placeholder image, can be replaced by real photo */}
              <img 
                src="/images/profil.png" 
                alt="Profile Portrait" 
                className="w-full h-full object-cover object-center mix-blend-luminosity opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </div>
          
          <div className="w-full md:w-2/3 space-y-6">
            <p className="text-lg text-textMain leading-relaxed font-light">
              {about.description1}
            </p>
            <p className="text-lg text-textMuted leading-relaxed font-light">
              {about.description2}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
