import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 max-w-4xl pb-24">
      <header className="border-b border-brand-line pb-12 mt-4">
        <div className="w-24 h-4 bg-brand-ink mb-8" />
        <h1 className="impact-sub mb-6">About The<br/>Master Blueprint</h1>
      </header>

      <div className="space-y-12">
        <div className="text-2xl lg:text-3xl font-light font-serif leading-relaxed opacity-90">
          <p className="mb-6">
            The Master Blueprint is a comprehensive, holistic interactive curriculum designed to help you build
            generational wealth, optimize your health, and systemize your life.
          </p>
          <p>
            We emphasize real-world execution, empowering the community to gain total independence. 
            While AI and automation are powerful tools we teach, they are simply one part of a complete 
            educational infrastructure covering nutrition, business, and life foundations.
          </p>
        </div>

        <div className="border border-brand-ink p-12 bg-white shadow-[12px_12px_0px_var(--color-brand-ink)]">
          <h3 className="text-xl font-bold uppercase tracking-widest text-brand-accent mb-8">Our Core Philosophy</h3>
          <ul className="space-y-6">
            <li className="flex items-start gap-4 border-b border-brand-line border-dashed pb-6">
              <span className="font-serif text-4xl font-light opacity-30 leading-none">01</span>
              <div>
                <strong className="text-brand-ink font-bold uppercase tracking-widest text-sm block mb-2">Holistic Growth</strong>
                <span className="font-serif text-lg opacity-80">True wealth includes health. We teach food sovereignty, biology, and self-care alongside technology and business.</span>
              </div>
            </li>
            <li className="flex items-start gap-4 border-b border-brand-line border-dashed pb-6">
              <span className="font-serif text-4xl font-light opacity-30 leading-none">02</span>
              <div>
                <strong className="text-brand-ink font-bold uppercase tracking-widest text-sm block mb-2">Maximum Implementation</strong>
                <span className="font-serif text-lg opacity-80">Minimal fluff. Every mission is action-oriented, requiring you to build, configure, or apply real world habits.</span>
              </div>
            </li>
            <li className="flex items-start gap-4 border-b border-brand-line border-dashed pb-6">
              <span className="font-serif text-4xl font-light opacity-30 leading-none">03</span>
              <div>
                <strong className="text-brand-ink font-bold uppercase tracking-widest text-sm block mb-2">Community Empowerment</strong>
                <span className="font-serif text-lg opacity-80">Earn XP, unlock badges, and rise through the ranks. Become an anchor of independence for your family and community.</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="border border-brand-brand-accent p-12 bg-brand-accent text-white shadow-[12px_12px_0px_var(--color-brand-ink)] mt-12">
          <h3 className="text-xl font-bold uppercase tracking-widest text-white/60 mb-6">Launch Protocol</h3>
          <p className="font-serif text-2xl leading-relaxed">
            Begin with the Foundations Course to grasp the basics, 
            then advance at your own pace through the missions covering health, business, and automation.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
