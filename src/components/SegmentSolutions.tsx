import React, { useState } from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

export const SegmentSolutions: React.FC = () => {
  const [selectedSegmentId, setSelectedSegmentId] = useState<string>(COMPANY_CONFIG.segmentApplications[0].id);

  const activeApp = COMPANY_CONFIG.segmentApplications.find(app => app.id === selectedSegmentId) || COMPANY_CONFIG.segmentApplications[0];

  return (
    <section id="segmentos" className="py-20 bg-slate-900 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
            Aplicações por Segmento
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Exemplos práticos de problemas que resolvemos no seu mercado
          </h2>
          <p className="mt-3 text-slate-400 text-base leading-relaxed">
            Cada segmento possui dores e fluxos particulares. Os casos abaixo demonstram como estruturamos soluções adaptadas ao dia a dia de diferentes setores.
          </p>
        </div>

        {/* Functional Segmented Control Tabs (Functional buttons per guidelines) */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-950 rounded-lg border border-slate-800 mb-8 max-w-3xl">
          {COMPANY_CONFIG.segmentApplications.map((app) => (
            <button
              key={app.id}
              onClick={() => setSelectedSegmentId(app.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                selectedSegmentId === app.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              {app.segment}
            </button>
          ))}
        </div>

        {/* Active Segment Detail Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-6 sm:p-10">
          
          {/* Transparent Notice */}
          <div className="text-xs text-slate-400 pb-4 mb-6 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
            <span className="font-semibold text-slate-300">
              Setor: {activeApp.segment}
            </span>
            <span className="text-slate-400 italic">
              * Exemplo de aplicação sob medida — implementado conforme as necessidades da sua empresa
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Problem & Architecture */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {activeApp.headline}
                </h3>
              </div>

              {/* The Pain in this Segment */}
              <div className="p-4 bg-slate-900/90 rounded border border-slate-800 space-y-1.5">
                <div className="text-xs uppercase tracking-wider font-semibold text-slate-300">
                  Gargalo comum enfrentado pelo segmento:
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeApp.currentPain}
                </p>
              </div>

              {/* How Amaru Architects the Solution */}
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wider font-semibold text-blue-400">
                  Arquitetura de solução proposta:
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {activeApp.solutionArchitecture}
                </p>
              </div>
            </div>

            {/* Right Column: Key Components & Direct Action */}
            <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-lg p-6 space-y-6">
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold text-slate-300 mb-3">
                  Funcionalidades chave sugeridas:
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {activeApp.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-blue-400 font-bold">✓</span>
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <a
                  href={buildWhatsAppLink(activeApp.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded transition-colors whitespace-nowrap"
                >
                  <span>Solicitar proposta para {activeApp.segment}</span>
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                  </svg>
                </a>
                <p className="text-[11px] text-slate-400 text-center leading-normal">
                  Conversa direta com nossa equipe técnica para adequar o escopo à sua rotina.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
