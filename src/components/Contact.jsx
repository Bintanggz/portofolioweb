import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { Mail } from 'lucide-react';

export default function Contact() {
  const { contact } = portfolioData;

  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="section-padding">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={revealVariants}
        className="max-w-3xl mx-auto text-center"
      >
        <span className="text-accentMain font-medium mb-4 block">What's Next?</span>
        <h2 className="heading-large">{contact.heading}</h2>
        <p className="subheading mx-auto mb-12">
          {contact.description}
        </p>
        
        <a href={`mailto:${contact.email}`} className="btn-primary inline-flex items-center gap-2 mb-16 text-lg px-8 py-4">
          <Mail size={20} /> Say Hello
        </a>
        
        <div className="pt-12 border-t border-borderMain">
          <p className="text-textMuted mb-6">Or find me on social media</p>
          <div className="flex justify-center gap-6">
            <a href={contact.socials.github} className="p-3 bg-surface border border-borderMain rounded-full text-textMuted hover:text-accentMain hover:border-accentMain/50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href={contact.socials.linkedin} className="p-3 bg-surface border border-borderMain rounded-full text-textMuted hover:text-accentMain hover:border-accentMain/50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href={contact.socials.instagram} className="p-3 bg-surface border border-borderMain rounded-full text-textMuted hover:text-accentMain hover:border-accentMain/50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
