import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROCESS_DATA } from '../../constants/data';

const PHASES = [
  {
    number: "01",
    title: "RECEIVE & ANALYZE",
    description: "Clear communication and strategic planning establish the foundation for delivering efficient, innovative, and successful projects."
  },
  {
    number: "02",
    title: "PROJECT PLANNING",
    description: "Comprehensive conceptualization, 3D spatial planning, and curated material palettes tailored to your lifestyle and functional needs."
  },
  {
    number: "03",
    title: "DETAILED DRAWINGS",
    description: "Precision architectural drawings, MEP specifications, and detailed joinery documentation engineered for flawless execution."
  },
  {
    number: "04",
    title: "DOCUMENTS SUBMISSION",
    description: "Rigorous on-site quality audit, turnkey walkthrough handover, and complete as-built documentation submission."
  }
];

function ProcessCoin({ phase, isFlipped, onToggle, shouldReduceMotion }) {
  const [isHovered, setIsHovered] = useState(false);
  const flipped = isFlipped || isHovered;

  const handleMouseEnter = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setIsHovered(false);
    }
  };

  return (
    <div
      className="relative w-full max-w-[270px] sm:max-w-[280px] lg:max-w-[260px] xl:max-w-[290px] aspect-square mx-auto coin-perspective cursor-pointer select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Phase ${phase.number}: ${phase.title}. Click or hover to flip.`}
      aria-expanded={flipped}
    >
      {/* 3D Rotating Disc */}
      <motion.div
        className="w-full h-full relative rounded-full coin-disc"
        animate={{
          rotateY: shouldReduceMotion ? 0 : (flipped ? 180 : 0),
          opacity: shouldReduceMotion && flipped ? 0.96 : 1
        }}
        transition={{
          duration: 0.65,
          ease: [0.16, 1, 0.3, 1]
        }}
      >
        {/* ======================================================= */}
        {/* FRONT FACE: Light Stone / Sand with Giant Outlined Num */}
        {/* ======================================================= */}
        <div className="absolute inset-0 w-full h-full rounded-full bg-[#EFECE6] border-4 border-white shadow-sm flex flex-col items-center justify-center text-center coin-face-front p-8 overflow-hidden">
          
          {/* Giant Outlined SVG Watermark Number */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <text
              x="50%"
              y="58%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-sans font-extrabold select-none pointer-events-none"
              fontSize="120"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="transparent"
            >
              {phase.number}
            </text>
          </svg>

          {/* Centered Bold Title */}
          <div className="relative z-10 px-2 pointer-events-none">
            <h3 className="font-sans font-bold text-sm sm:text-base xl:text-lg uppercase tracking-tight text-[#15140F] leading-[1.25] max-w-[170px] break-words pointer-events-none">
              {phase.title}
            </h3>
          </div>
        </div>

        {/* ======================================================= */}
        {/* BACK FACE: Deep Obsidian / Charcoal with Clean Text     */}
        {/* ======================================================= */}
        <div className="absolute inset-0 w-full h-full rounded-full bg-[#181818] border-4 border-white shadow-md flex flex-col items-center justify-center text-center coin-face-back p-7 sm:p-8 overflow-hidden text-white">
          <p className="font-sans text-xs sm:text-sm text-white/90 font-light leading-relaxed max-w-[210px] break-words pointer-events-none">
            {phase.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function Process() {
  const shouldReduceMotion = useReducedMotion();
  const [flippedIndex, setFlippedIndex] = useState(null);

  const handleToggle = (idx) => {
    setFlippedIndex(prev => prev === idx ? null : idx);
  };

  return (
    <section
      id="process"
      aria-label="Our Approach"
      className="py-24 md:py-32 bg-[#F8F6F2] text-[#15140F] relative overflow-hidden border-y border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Clean Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#8C6D46] font-semibold block mb-3">
            {PROCESS_DATA.subtitle || 'OUR APPROACH'}
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#15140F] leading-[1.15]">
            {PROCESS_DATA.headline || 'From Blueprint Concept to Final Handover'}
          </h2>
        </div>

        {/* 4 Architectural Coins in a Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 xl:gap-8 items-center justify-center">
          {(PROCESS_DATA?.steps || PHASES).map((phase, idx) => (
            <motion.div
              key={phase.number || idx}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <ProcessCoin
                phase={phase}
                isFlipped={flippedIndex === idx}
                onToggle={() => handleToggle(idx)}
                shouldReduceMotion={shouldReduceMotion}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}