import React from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface WorkProcessProps {
  onOpenContact: () => void;
}

export const WorkProcess: React.FC<WorkProcessProps> = ({ onOpenContact }) => {
  return (
    <section className="py-20 bg-[#29272E] text-[#F7F3EB] border-b border-[#3D3A44]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
            Metodologia & Transparência
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F3EB] tracking-tight">
            Como funciona o processo de trabalho na SWALI
          </h2>
          <p className="mt-3 text-[#F7F3EB]/70 text-base leading-relaxed">
            Eliminamos surpresas contratuais e desalinhamentos de expectativa com um método em 4 etapas objetivas, com comunicação direta com os desenvolvedores.
          </p>
        </div>

        {/* 4 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {SWALI_CONFIG.workProcess.map((step) => (
            <div 
              key={step.step}
              className="bg-[#211A2C] border border-[#3D3A44] rounded-xl p-6 flex flex-col justify-between hover:border-[#FF6B35]/40 transition-colors shadow-md"
            >
              <div>
                <div className="text-2xl font-mono font-bold text-[#FF6B35] mb-4">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-[#F7F3EB] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#3D3A44]/60 text-[11px] text-[#B7A5FF] flex items-center justify-between font-mono">
                <span>ETAPA FORMAL</span>
                <span>GARANTIA SWALI</span>
              </div>
            </div>
          ))}
        </div>

        {/* Final Conversion Banner */}
        <div className="bg-gradient-to-r from-[#211A2C] via-[#29272E] to-[#211A2C] border border-[#FF6B35]/30 rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-mono font-bold text-[#B7A5FF] uppercase tracking-wider">
              Inicie com Clareza
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F7F3EB]">
              Pronto para construir ou modernizar o software da sua empresa?
            </h3>
            <p className="text-sm text-[#F7F3EB]/80 max-w-xl">
              Conte-nos o que você precisa desenvolver ou qual o gargalo técnico que sua equipe enfrenta. Avaliamos a viabilidade e respondemos em até 1 dia útil.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <a
              href={buildSwaliWhatsAppLink('Olá! Gostaria de conversar com a equipe técnica da SWALI para avaliar um projeto para minha empresa.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] active:bg-[#d44e1d] rounded transition-colors whitespace-nowrap shadow-lg shadow-[#FF6B35]/25"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>Conversar pelo WhatsApp</span>
            </a>

            <button
              onClick={onOpenContact}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold text-[#F7F3EB] bg-[#29272E] hover:bg-[#35323C] border border-[#3D3A44] rounded transition-colors whitespace-nowrap"
            >
              Preencher formulário de proposta
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
