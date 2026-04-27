import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

// Importing the generated background image. Assuming it will be placed in assets or served.
// We will use standard CSS classes to fetch the background.

export default function Hero() {
  return (
    <div className="hero-container">
      <div className="hero-overlay"></div>
      <motion.div 
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <span className="hero-eyebrow">Diagnóstico Executivo</span>
        <h1 className="hero-title">
          SPOTIFY 2026
          <br />
          <span className="hero-title-highlight">BR UPDATE</span>
        </h1>
        <p className="hero-subtitle">
          Painel de visão estratégica, insights competitivos e cenários de crescimento para P&L no Brasil.
        </p>
      </motion.div>

      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </div>
  );
}
