import React from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

export const SaaSProducts: React.FC = () => {
  return (
    <section id="produtos-proprios" className="py-20 bg-[#211A2C] text-[#F7F3EB] border-b border-[#3D3A44]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#B7A5FF] mb-2">
            Produtos Próprios & Pesquisa
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F3EB] tracking-tight">
            Softwares e plataformas SaaS em desenvolvimento
          </h2>
          <p className="mt-3 text-[#F7F3EB]/70 text-base leading-relaxed">
            Além de atender demandas personalizadas de clientes, a SWALI investe continuamente em produtos digitais proprietários para solucionar gargalos estruturais de operações comerciais e financeiras.
          </p>
        </div>

        {/* 2 Proprietary Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SWALI_CONFIG.proprietaryProducts.map((prod, index) => (
            <div
              key={prod.id}
              className="bg-[#29272E] border border-[#3D3A44] rounded-xl p-7 flex flex-col justify-between hover:border-[#B7A5FF]/40 transition-colors shadow-lg"
            >
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-5 border-b border-[#3D3A44] text-xs">
                  <span className="font-mono text-[#FF6B35] font-bold">
                    PRODUTO PRÓPRIO #0{index + 1}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded font-mono font-semibold bg-[#B7A5FF]/10 text-[#B7A5FF] border border-[#B7A5FF]/30">
                    {prod.status}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#F7F3EB] mb-2">
                  {prod.title}
                </h3>
                <span className="text-xs text-[#B7A5FF] font-mono block mb-4">
                  Segmento: {prod.category}
                </span>

                {/* Honest Stage Notice */}
                <div className="p-3 bg-[#211A2C] rounded-lg border border-[#3D3A44] text-xs text-[#F7F3EB]/80 mb-5">
                  <span className="font-semibold text-[#FF6B35]">Status do projeto: </span>
                  {prod.stageNotice}
                </div>

                <p className="text-xs text-[#F7F3EB]/80 leading-relaxed mb-5">
                  {prod.summary}
                </p>

                {/* Architecture Highlights */}
                <div className="space-y-2 mb-6">
                  <div className="text-[11px] font-mono font-semibold text-[#F7F3EB]/60 uppercase tracking-wider">
                    Destaques arquiteturais:
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#F7F3EB]/70">
                    {prod.architectureHighlights.map((hl, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <span className="text-[#FF6B35] font-bold">›</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#3D3A44] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-[11px] text-[#F7F3EB]/50">
                  Acesso antecipado para empresas parceiras
                </span>
                <a
                  href={buildSwaliWhatsAppLink(prod.whatsappInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 font-semibold text-white bg-[#211A2C] hover:bg-[#1a1423] border border-[#3D3A44] hover:border-[#FF6B35] rounded transition-colors whitespace-nowrap"
                >
                  Manifestar interesse →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
