import React, { useState } from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

interface HeroProps {
  onOpenContact: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onExploreServices }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative bg-slate-950 text-slate-100 pt-12 pb-20 border-b border-slate-900 overflow-hidden">
      {/* Background subtle technical grid lines */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Zero-Pill Quiet Header Trust Kicker */}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-6 tracking-wide">
          <span className="text-blue-400 font-semibold">Amaru Tecnologia</span>
          <span aria-hidden="true">·</span>
          <span>Engenharia de Software & Soluções Digitais</span>
          <span aria-hidden="true">·</span>
          <span>Atendimento Nacional</span>
        </div>

        {/* 2-Column Split: Editorial Value Pitch + Visual Architectural Asset */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Soluções digitais sólidas para empresas que não podem perder tempo com <span className="text-blue-400">processos manuais</span>.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Desenvolvemos sites institucionais, sistemas empresariais sob medida e fluxos de automação com inteligência artificial para organizar sua rotina operacional e gerar faturamento real.
            </p>

            {/* Direct Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href={buildWhatsAppLink('Olá! Vim através do site da Amaru Tecnologia e gostaria de solicitar um orçamento para o meu negócio.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded transition-colors shadow-lg shadow-blue-900/30 whitespace-nowrap shrink-0"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>Solicitar um Orçamento</span>
              </a>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 hover:text-white border border-slate-700/80 rounded transition-colors whitespace-nowrap shrink-0"
              >
                Conhecer as Soluções
              </button>
            </div>

            {/* Direct Channel & Response SLA indicator */}
            <div className="pt-2 flex items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>Resposta ágil comercial em até 1 dia útil</span>
              </span>
              <span>·</span>
              <span>Sem compromisso inicial</span>
            </div>
          </div>

          {/* Visual Asset Container */}
          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
              {!imageError ? (
                <img
                  src="/src/assets/images/hero_architecture_tech_1792001021305.jpg"
                  alt="Ambiente profissional de engenharia e tecnologia da Amaru Tecnologia"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover aspect-[16/9] lg:aspect-[4/3] brightness-95 contrast-105"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full aspect-[4/3] bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-12 h-12 rounded bg-blue-600/20 border border-blue-500/40 flex items-center justify-center mb-3 text-blue-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <span className="text-white font-semibold text-sm">Amaru Tecnologia</span>
                  <span className="text-slate-400 text-xs mt-1">Engenharia e Soluções Digitais</span>
                </div>
              )}

              {/* Subdued structural overlay caption */}
              <div className="p-4 bg-slate-900/95 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Rigor Técnico & Arquitetura Própria</span>
                <span className="text-slate-300 font-medium">Sem templates prontos</span>
              </div>
            </div>
          </div>

        </div>

        {/* 4-Column Full-Width KPI & Capability Strip Below the Split */}
        <div className="mt-16 pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold text-blue-400">01. Escopo Delimitado</div>
            <div className="text-sm font-bold text-white">Projetos Sob Medida</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Mapeamento de requisitos antes de escrever código. Sem custos ocultos.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold text-blue-400">02. Autonomia Operacional</div>
            <div className="text-sm font-bold text-white">Sistemas Web & APIs</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Aplicações desenhadas para a forma exata como a sua equipe opera.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold text-blue-400">03. Atendimento Organizado</div>
            <div className="text-sm font-bold text-white">Agendamento & Filas</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Elimine a perda de clientes no WhatsApp e filas caóticas no balcão.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold text-blue-400">04. Contato Direto</div>
            <div className="text-sm font-bold text-white">Engenharia Acessível</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Você conversa com quem planeja e implementa o projeto da sua empresa.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
