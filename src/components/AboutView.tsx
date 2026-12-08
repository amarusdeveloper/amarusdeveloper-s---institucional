import React from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface AboutViewProps {
  onBackToHome: () => void;
  onOpenContact: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBackToHome, onOpenContact }) => {
  return (
    <div className="py-16 bg-[#080D1B] text-[#F3F5F8] min-h-screen">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F3F5F8]/60 hover:text-[#F3F5F8] transition-colors mb-8 rounded cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Voltar para a página inicial</span>
        </button>

        <div className="mb-12">
          <div className="text-xs font-medium tracking-wide text-[#FF7628] mb-2">
            Sobre a SWALI
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F3F5F8] leading-tight">
            Engenharia de software com pragmatismo, rigor e capacidade real de execução.
          </h1>
          <p className="mt-4 text-[#F3F5F8]/75 text-base leading-relaxed">
            {SWALI_CONFIG.institutionalDescription}
          </p>
        </div>

        <div className="space-y-10">
          <div className="glass-surface rounded-2xl p-7 sm:p-10 space-y-5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F8]">
              Quem somos e como trabalhamos
            </h2>

            <p className="text-sm text-[#F3F5F8]/80 leading-relaxed">
              A <strong>SWALI</strong> é uma empresa brasileira de tecnologia com mentalidade de engenharia. Não operamos como uma fábrica de templates genéricos nem como uma consultoria burocrática distante do código.
            </p>

            <p className="text-sm text-[#F3F5F8]/80 leading-relaxed">
              Atuamos em duas frentes complementares: <strong>desenvolvimento sob medida para empresas</strong> (sistemas, plataformas, experiências digitais, automações, IA aplicada e modernização de sistemas existentes) e <strong>desenvolvimento de produtos próprios de software</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SWALI_CONFIG.positioningPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#111D36]/65 border border-[#F3F5F8]/10 rounded-xl space-y-2"
              >
                <div className="text-xs font-mono text-[#8FB1FF] tabular-nums">
                  0{idx + 1}
                </div>
                <h3 className="font-display text-base font-bold text-[#F3F5F8]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#F3F5F8]/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="p-8 bg-[#111D36]/75 border border-[#245BFF]/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#F3F5F8]">
                Quer entender como a SWALI pode atender sua empresa?
              </h3>
              <p className="text-xs text-[#F3F5F8]/70">
                Atendimento remoto em todo o Brasil. Resposta técnica em até 1 dia útil.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onOpenContact}
                className="px-6 py-3 text-xs font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Solicitar proposta
              </button>
              <a
                href={buildSwaliWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-xs font-semibold text-[#F3F5F8] bg-[#080D1B] hover:bg-[#192A4F] border border-[#F3F5F8]/14 rounded-lg transition-colors whitespace-nowrap text-center"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
