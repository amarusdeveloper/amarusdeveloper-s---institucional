import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SWALI_CONFIG } from '../config/company';

interface ApproachSectionProps {
  onOpenAbout: () => void;
  onSelectService: (serviceId: string) => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({
  onOpenAbout,
  onSelectService,
}) => {
  const phases = [
    {
      number: '01',
      verb: 'Projetamos',
      detail: 'Arquitetura orientada ao fluxo real da sua operação, antes de escrever a primeira linha de código.',
    },
    {
      number: '02',
      verb: 'Desenvolvemos',
      detail: 'Código limpo, tipado e sustentável com contato direto com os engenheiros que constroem a entrega.',
    },
    {
      number: '03',
      verb: 'Integramos',
      detail: 'Conexão entre APIs, gateways, bancos de dados e automações inteligentes sem fricção manual.',
    },
    {
      number: '04',
      verb: 'Evoluímos',
      detail: 'Modernização consciente e refatoração modular de sistemas legados sem paralisar o negócio.',
    },
  ];

  return (
    <section
      id="abordagem"
      aria-labelledby="abordagem-heading"
      className="relative py-24 sm:py-32 bg-[#080D1B] border-t border-[#F3F5F8]/8 overflow-hidden"
    >
      {/* Volumetric Kinetic Light-Rays Architectural Backdrop (Blue & Orange, matching reference 04) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full opacity-45"
        >
          <defs>
            <linearGradient id="rayBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#245BFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#245BFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#245BFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="rayOrange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF7628" stopOpacity="0" />
              <stop offset="50%" stopColor="#FF7628" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FF7628" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="120" y1="0" x2="620" y2="340" stroke="url(#rayBlue)" strokeWidth="1.5" />
          <line x1="360" y1="0" x2="680" y2="330" stroke="url(#rayOrange)" strokeWidth="1.2" />
          <line x1="1320" y1="0" x2="780" y2="340" stroke="url(#rayBlue)" strokeWidth="1.5" />
          <line x1="1080" y1="0" x2="740" y2="330" stroke="url(#rayOrange)" strokeWidth="1.2" />
          <line x1="80" y1="700" x2="640" y2="365" stroke="url(#rayOrange)" strokeWidth="1.2" />
          <line x1="1380" y1="700" x2="800" y2="365" stroke="url(#rayBlue)" strokeWidth="1.5" />
          <line x1="540" y1="700" x2="695" y2="375" stroke="url(#rayBlue)" strokeWidth="1" />
          <line x1="940" y1="700" x2="745" y2="375" stroke="url(#rayOrange)" strokeWidth="1" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-[#080D1B] via-transparent to-[#080D1B]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Asymmetric Editorial Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-medium tracking-wide text-[#FF7628]">
              Nossa abordagem
            </div>
            <h2
              id="abordagem-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F3F5F8] leading-[1.08]"
            >
              Não entregamos apenas páginas. Projetamos, desenvolvemos, integramos e evoluímos soluções digitais.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-base text-[#F3F5F8]/70 leading-relaxed">
              {SWALI_CONFIG.institutionalDescription}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenAbout}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#F3F5F8] hover:text-[#FF7628] transition-colors cursor-pointer"
              >
                <span>Conhecer a SWALI</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF7628] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectService('refatoracao-codigo')}
                className="text-xs font-medium text-[#F3F5F8]/60 hover:text-[#F3F5F8] transition-colors cursor-pointer"
              >
                Refatoração & Sistemas Legados →
              </button>
            </div>
          </div>
        </div>

        {/* 4 Architectural Pillars — Hairline Divided Editorial Strip (No nested cards-in-cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#F3F5F8]/10">
          {phases.map((phase, idx) => (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 border-b lg:border-b-0 lg:border-r last:lg:border-r-0 border-[#F3F5F8]/10 space-y-3"
            >
              <div className="font-mono text-xs tabular-nums text-[#8FB1FF]">
                {phase.number}
              </div>
              <h3 className="font-display text-xl font-bold text-[#F3F5F8]">
                {phase.verb}
              </h3>
              <p className="text-sm text-[#F3F5F8]/68 leading-relaxed">
                {phase.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
