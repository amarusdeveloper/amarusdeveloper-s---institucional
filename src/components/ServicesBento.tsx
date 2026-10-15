import React from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface ServicesBentoProps {
  onViewAllServices: () => void;
  onSelectService: (serviceId: string) => void;
  onOpenContactWithService: (serviceId: string) => void;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({
  onViewAllServices,
  onSelectService,
  onOpenContactWithService,
}) => {
  // Select marquee services for the homepage grid
  const marqueeServices = SWALI_CONFIG.services.slice(0, 6);

  return (
    <section id="servicos" className="py-20 bg-[#211A2C] text-[#F7F3EB] border-b border-[#3D3A44]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
              Serviços de Tecnologia
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F3EB] tracking-tight">
              Engenharia, construção e evolução para o seu software
            </h2>
            <p className="mt-3 text-[#F7F3EB]/70 text-base leading-relaxed">
              Atuamos desde a primeira linha de código de um novo projeto até o resgate e modernização de bases legadas já em produção.
            </p>
          </div>

          <button
            onClick={onViewAllServices}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B35] hover:text-[#e85a26] pb-1 border-b border-[#FF6B35]/40 hover:border-[#FF6B35] transition-colors whitespace-nowrap self-start md:self-end"
          >
            <span>Ver catálogo completo com os 9 serviços</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* 6-Card Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marqueeServices.map((svc, index) => (
            <div
              key={svc.id}
              className="bg-[#29272E] border border-[#3D3A44] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#FF6B35]/50 transition-colors shadow-md group"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between text-xs pb-3 mb-4 border-b border-[#3D3A44] text-[#F7F3EB]/60">
                  <span className="font-mono text-[#B7A5FF] font-bold">
                    0{index + 1}. {svc.category.toUpperCase()}
                  </span>
                  <span className="text-[11px] text-[#F7F3EB]/50">SWALI Tech</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#F7F3EB] mb-2 group-hover:text-[#FF6B35] transition-colors">
                  {svc.title}
                </h3>

                <p className="text-xs text-[#B7A5FF] font-medium mb-3">
                  {svc.headline}
                </p>

                <p className="text-xs text-[#F7F3EB]/80 leading-relaxed mb-5">
                  {svc.shortDescription}
                </p>

                {/* Key Deliverables preview */}
                <div className="space-y-1.5 mb-6">
                  <div className="text-[11px] font-semibold text-[#F7F3EB]/60 uppercase tracking-wider font-mono">
                    Entregáveis típicos:
                  </div>
                  <ul className="space-y-1 text-xs text-[#F7F3EB]/70">
                    {svc.deliverables.slice(0, 3).map((d, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-1.5">
                        <span className="text-[#FF6B35] font-bold">›</span>
                        <span className="line-clamp-1">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-[#3D3A44] flex flex-wrap items-center justify-between gap-3 text-xs">
                <button
                  onClick={() => onSelectService(svc.id)}
                  className="font-semibold text-[#F7F3EB] hover:text-[#FF6B35] transition-colors"
                >
                  Conhecer escopo →
                </button>
                <button
                  onClick={() => onOpenContactWithService(svc.id)}
                  className="px-3.5 py-1.5 font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] rounded transition-colors whitespace-nowrap"
                >
                  Solicitar Proposta
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner: Refatoração & Legados */}
        <div className="mt-12 bg-gradient-to-r from-[#29272E] via-[#211A2C] to-[#29272E] border border-[#B7A5FF]/30 rounded-xl p-7 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-mono font-bold text-[#B7A5FF] uppercase tracking-wider">
              Especialidade SWALI
            </span>
            <h4 className="text-lg font-bold text-[#F7F3EB]">
              Precisa evoluir um sistema que já existe sem parar sua empresa?
            </h4>
            <p className="text-xs text-[#F7F3EB]/70 max-w-xl">
              Nossa equipe atua em refatoração de código, modernização de arquitetura e resolução de gargalos de desempenho em sistemas em produção.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildSwaliWhatsAppLink('Olá! Temos um sistema em produção que precisa de refatoração ou modernização técnica e gostaríamos de avaliar com a SWALI.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] rounded transition-colors whitespace-nowrap shadow-md shadow-[#FF6B35]/20"
            >
              Avaliar meu sistema no WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
