import React from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

interface WorkProcessProps {
  onOpenContact: () => void;
}

export const WorkProcess: React.FC<WorkProcessProps> = ({ onOpenContact }) => {
  return (
    <section className="py-20 bg-slate-900 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
            Metodologia & Transparência
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Como funciona o processo de contratação e desenvolvimento
          </h2>
          <p className="mt-3 text-slate-400 text-base leading-relaxed">
            Eliminamos surpresas e expectativas desalinhadas com um método simples em quatro etapas, priorizando clareza em cada entrega.
          </p>
        </div>

        {/* 4 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {COMPANY_CONFIG.processSteps.map((step) => (
            <div 
              key={step.step}
              className="bg-slate-950 border border-slate-800 rounded-lg p-6 flex flex-col justify-between relative hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="text-2xl font-mono font-bold text-blue-500 mb-4">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-white mb-2.5">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Etapa formalizada</span>
                <span className="text-blue-400">Garantia contratual</span>
              </div>
            </div>
          ))}
        </div>

        {/* Final Conversion Banner (High-Intent CTA Strip) */}
        <div className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-slate-950 border border-blue-900/40 rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Pronto para tirar o projeto da sua empresa do papel?
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              Conte-nos o que você precisa construir ou o gargalo que deseja automatizar. Respondemos rapidamente com uma avaliação técnica inicial.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full sm:w-auto">
            <a
              href={buildWhatsAppLink('Olá! Gostaria de iniciar uma conversa com a Amaru Tecnologia para avaliar um projeto para minha empresa.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded transition-colors whitespace-nowrap shadow-md shadow-blue-950"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>Conversar pelo WhatsApp</span>
            </a>

            <button
              onClick={onOpenContact}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded transition-colors whitespace-nowrap"
            >
              Preencher Formulário de Proposta
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
