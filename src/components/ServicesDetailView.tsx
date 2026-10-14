import React from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

interface ServicesDetailViewProps {
  onBackToHome: () => void;
  onOpenContactWithService: (serviceId: string) => void;
}

export const ServicesDetailView: React.FC<ServicesDetailViewProps> = ({
  onBackToHome,
  onOpenContactWithService
}) => {
  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Voltar para a página inicial</span>
        </button>

        {/* Page Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
            Catálogo Completo de Serviços
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Soluções digitais desenhadas para a realidade operacional da sua empresa
          </h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Conheça o escopo técnico, os entregáveis inclusos e como conduzimos cada projeto. Trabalhamos com propostas sob medida formuladas após o entendimento minucioso da sua operação.
          </p>
        </div>

        {/* Honest Commercial Pricing Model Disclaimer */}
        <div className="mb-14 p-5 bg-slate-900/90 rounded-lg border border-slate-800 text-xs text-slate-300 leading-relaxed flex items-start gap-4">
          <div className="w-6 h-6 rounded bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 font-bold">
            i
          </div>
          <div>
            <span className="font-semibold text-white">Como orçamos os projetos: </span>
            Não praticamos valores fixos arbitrários em tabela pública porque cada negócio possui regras, integrações e volumes diferentes. Após uma conversa inicial de diagnóstico, estruturamos uma proposta técnica com escopo fechado, cronograma por marcos de entrega e investimento transparente.
          </div>
        </div>

        {/* Service Deep Dives */}
        <div className="space-y-16">
          {COMPANY_CONFIG.services.map((svc, index) => (
            <div 
              key={svc.id}
              id={`detail-${svc.id}`}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-10 hover:border-slate-700 transition-colors"
            >
              
              {/* Top Row: Category & Editorial Index */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-800 text-xs text-slate-400">
                <span className="font-mono text-blue-400 font-bold">
                  {`0${index + 1}`}. {svc.category.toUpperCase()}
                </span>
                <span className="text-slate-400 font-mono">
                  Prazo estimado típico: {svc.typicalTimeline}
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  {svc.title}
                </h2>
                <p className="text-base text-blue-300 font-medium">
                  {svc.tagline}
                </p>
              </div>

              {/* The Core Problem & The Technical Approach */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
                  <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
                    Problema concreto que este serviço soluciona:
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {svc.problem}
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
                  <div className="text-xs uppercase tracking-wider font-semibold text-blue-400 mb-2">
                    Como a Amaru estrutura a entrega:
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              </div>

              {/* Detailed Scope Deliverables */}
              <div className="mb-8">
                <div className="text-xs uppercase tracking-wider font-semibold text-slate-300 mb-3">
                  Entregáveis e escopo técnico incluído:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  {svc.deliverables.map((d, dIdx) => (
                    <div key={dIdx} className="p-3 bg-slate-950/60 rounded border border-slate-800/80 flex items-start gap-2.5">
                      <span className="text-blue-400 font-bold">✓</span>
                      <span className="leading-relaxed">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal for */}
              <div className="flex flex-wrap items-center gap-2 mb-8 text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Recomendado para:</span>
                {svc.idealFor.map((item, i) => (
                  <span key={i} className="text-slate-300">
                    {item}{i < svc.idealFor.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => onOpenContactWithService(svc.id)}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded transition-colors whitespace-nowrap"
                >
                  Solicitar Proposta para {svc.title}
                </button>

                <a
                  href={buildWhatsAppLink(svc.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <span>Conversar com a equipe no WhatsApp</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
