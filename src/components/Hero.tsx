import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { HeroSculpture3D } from './HeroSculpture3D';

interface HeroProps {
  onOpenContact: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onExploreServices }) => {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden bg-[#080D1B] pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Subtle volumetric studio light wash — disciplined, zero neon slop */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 w-[620px] h-[620px] rounded-full bg-[#245BFF]/12 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-10 w-[440px] h-[440px] rounded-full bg-[#FF7628]/10 blur-[130px]"
        aria-hidden="true"
      />

      {/* Minimal architectural horizon grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F3F5F8 1px, transparent 1px), linear-gradient(to bottom, #F3F5F8 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 65% 45%, black 15%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 65% 45%, black 15%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-xs font-medium tracking-wide text-[#F3F5F8]/60"
            >
              <span className="text-[#FF7628] font-semibold">SWALI Tecnologia</span>
              <span aria-hidden="true">·</span>
              <span>Engenharia de Software Sob Medida</span>
            </motion.div>

            <motion.h1
              id="hero-headline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold text-[#F3F5F8] leading-[1.06] tracking-[-0.035em]"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
            >
              Tecnologia que transforma possibilidades em{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3F5F8] via-[#8FB1FF] to-[#FF7628]">
                soluções reais.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#F3F5F8]/72 leading-relaxed max-w-xl"
            >
              Projetamos e desenvolvemos sistemas, plataformas e experiências digitais para resolver problemas reais e impulsionar negócios.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-xl transition-all duration-200 whitespace-nowrap shadow-[0_14px_34px_-10px_rgba(255,118,40,0.55)] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Conheça nossas soluções</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-[#F3F5F8] bg-[#111D36]/80 hover:bg-[#18294B] border border-[#F3F5F8]/14 hover:border-[#245BFF]/60 rounded-xl transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>Fale com a SWALI</span>
                <ArrowRight className="w-4 h-4 text-[#FF7628] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>

            {/* Quiet grounded engineering footer-line (no pill boxes, no fake metrics) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-6 border-t border-[#F3F5F8]/8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F3F5F8]/55"
            >
              <span>Sistemas & Plataformas</span>
              <span aria-hidden="true">·</span>
              <span>Experiências Digitais</span>
              <span aria-hidden="true">·</span>
              <span>Automação & IA</span>
              <span aria-hidden="true">·</span>
              <span>Modernização de Legados</span>
            </motion.div>
          </div>

          {/* 3D Sculptural Focal Anchor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <HeroSculpture3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
