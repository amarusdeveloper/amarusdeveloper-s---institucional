import React from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

interface ServicesBentoProps {
  onViewServicesDetail: () => void;
  onOpenContactWithService: (serviceId: string) => void;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({
  onViewServicesDetail,
  onOpenContactWithService
}) => {
  const [siteService, systemService, aiService, opsService] = COMPANY_CONFIG.services;

  return (
    <section id="servicos" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title and Link to Full Detail Page */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
              Frentes de Atuação
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              O que a Amaru desenvolve para sua empresa
            </h2>
            <p className="mt-3 text-slate-400 text-base leading-relaxed">
              Combinamos desenvolvimento técnico e inteligência de negócios em quatro frentes principais, com foco na entrega de sistemas úteis e sustentáveis.
            </p>
          </div>

          <button
            onClick={onViewServicesDetail}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 self-start md:self-end pb-1 border-b border-blue-500/40 hover:border-blue-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ver escopos detalhados dos serviços</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Asymmetric Bento Grid: Varied Spans & Typographic Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Service 1: Sites e Presença Digital (Col Span 7) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-lg p-7 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 pb-3 mb-4 border-b border-slate-800">
                <span className="font-mono text-blue-400 font-bold">01. PRESENÇA DIGITAL</span>
                <span className="text-slate-400 font-mono">Entrega: {siteService.typicalTimeline}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {siteService.title}
              </h3>
              <p className="text-sm text-blue-300/90 font-medium mb-4">
                {siteService.tagline}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {siteService.description}
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Entregáveis típicos deste escopo:
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
                  {siteService.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => onOpenContactWithService(siteService.id)}
                className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded transition-colors whitespace-nowrap"
              >
                Solicitar Proposta para Sites
              </button>
              <a
                href={buildWhatsAppLink(siteService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                Tirar dúvidas no WhatsApp →
              </a>
            </div>
          </div>

          {/* Service 2: Sistemas Sob Medida (Col Span 5) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-lg p-7 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 pb-3 mb-4 border-b border-slate-800">
                <span className="font-mono text-blue-400 font-bold">02. ENGENHARIA SOB MEDIDA</span>
                <span className="text-slate-400 font-mono">{systemService.typicalTimeline}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {systemService.title}
              </h3>
              <p className="text-sm text-blue-300/90 font-medium mb-4">
                {systemService.tagline}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {systemService.description}
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Recursos desenvolvidos:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {systemService.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => onOpenContactWithService(systemService.id)}
                className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded transition-colors whitespace-nowrap"
              >
                Especificar Sistema Web
              </button>
              <a
                href={buildWhatsAppLink(systemService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                Falar com Desenvolvedor →
              </a>
            </div>
          </div>

          {/* Service 3: Inteligência Artificial e Automação (Col Span 5) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-lg p-7 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 pb-3 mb-4 border-b border-slate-800">
                <span className="font-mono text-blue-400 font-bold">03. IA & INTEGRAÇÕES</span>
                <span className="text-slate-400 font-mono">{aiService.typicalTimeline}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {aiService.title}
              </h3>
              <p className="text-sm text-blue-300/90 font-medium mb-4">
                {aiService.tagline}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {aiService.description}
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Aplicações comuns:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {aiService.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => onOpenContactWithService(aiService.id)}
                className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded transition-colors whitespace-nowrap"
              >
                Proposta para Automação / IA
              </button>
              <a
                href={buildWhatsAppLink(aiService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                Conversar no WhatsApp →
              </a>
            </div>
          </div>

          {/* Service 4: Atendimento e Organização Operacional (Col Span 7) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-lg p-7 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 pb-3 mb-4 border-b border-slate-800">
                <span className="font-mono text-blue-400 font-bold">04. FLUXO OPERACIONAL</span>
                <span className="text-slate-400 font-mono">Entrega: {opsService.typicalTimeline}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {opsService.title}
              </h3>
              <p className="text-sm text-blue-300/90 font-medium mb-4">
                {opsService.tagline}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {opsService.description}
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Módulos operacionais:
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
                  {opsService.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => onOpenContactWithService(opsService.id)}
                className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded transition-colors whitespace-nowrap"
              >
                Solicitar Solução de Atendimento
              </button>
              <a
                href={buildWhatsAppLink(opsService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                Tirar dúvidas no WhatsApp →
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
