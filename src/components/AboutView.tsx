import React from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface AboutViewProps {
  onBackToHome: () => void;
  onOpenContact: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBackToHome, onOpenContact }) => {
  return (
    <div className="py-16 bg-[#211A2C] text-[#F7F3EB] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F7F3EB]/60 hover:text-[#F7F3EB] transition-colors mb-8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF6B35] rounded"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Voltar para a página inicial</span>
        </button>

        {/* Page Header */}
        <div className="mb-12">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
            Sobre a SWALI
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F7F3EB] tracking-tight leading-tight">
            Engenharia de software com pragmatismo, rigor e foco no resultado real.
          </h1>
          <p className="mt-4 text-[#F7F3EB]/80 text-base leading-relaxed">
            {SWALI_CONFIG.institutionalDescription}
          </p>
        </div>

        {/* Manifesto & Positioning */}
        <div className="space-y-10">
          
          <div className="bg-[#29272E] border border-[#3D3A44] rounded-2xl p-7 sm:p-10 space-y-5 shadow-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#F7F3EB]">
              Quem somos e como trabalhamos
            </h2>
            
            <p className="text-sm text-[#F7F3EB]/80 leading-relaxed">
              A <strong>SWALI</strong> não é uma agência tradicional de marketing que vende templates prontos, nem uma consultoria burocrática cheia de reuniões improdutivas. Somos uma empresa brasileira de tecnologia com mentalidade de engenharia.
            </p>

            <p className="text-sm text-[#F7F3EB]/80 leading-relaxed">
              Atuamos com convicção em duas frentes complementares: <strong>serviços sob medida para clientes</strong> (construção de sites profissionais, sistemas internos, refatoração de código, auditorias de desempenho e modernização de legados) e <strong>pesquisa e desenvolvimento de produtos de software próprios</strong>.
            </p>

            <div className="p-4 bg-[#211A2C] rounded-lg border border-[#3D3A44] text-xs text-[#F7F3EB]/85 space-y-2">
              <span className="font-mono font-bold text-[#FF6B35] block uppercase">
                O que NÃO fazemos:
              </span>
              <p className="leading-relaxed">
                Não usamos jargões vazios como "revolucionamos o futuro" ou "transformação quântica". Falamos a língua do seu negócio: tempo economizado pela equipe, redução de erros em processos, código legível e sistemas estáveis que não caem na Black Friday ou no final do mês.
              </p>
            </div>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SWALI_CONFIG.positioningPillars.map((pillar, idx) => (
              <div 
                key={idx}
                className="p-6 bg-[#29272E] border border-[#3D3A44] rounded-xl space-y-2"
              >
                <div className="text-xs font-mono font-bold text-[#B7A5FF]">
                  0{idx + 1}. PILAR SWALI
                </div>
                <h3 className="text-base font-bold text-[#F7F3EB]">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Guidelines & Instagram Brand Kit (Brief Section 14) */}
          <div className="p-7 bg-[#29272E] border border-[#3D3A44] rounded-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#3D3A44] pb-3 text-xs">
              <span className="font-mono font-bold text-[#FF6B35] uppercase">
                Diretrizes de Marca & Redes Sociais
              </span>
              <span className="text-[#B7A5FF] font-mono">Brand Kit SWALI</span>
            </div>

            <div className="space-y-3 text-xs text-[#F7F3EB]/80">
              <div>
                <span className="font-semibold text-[#F7F3EB] block">Proposta de Bio para Instagram / LinkedIn:</span>
                <p className="mt-1 p-3 bg-[#211A2C] rounded border border-[#3D3A44] font-mono text-[11px] text-[#F7F3EB]/90">
                  SWALI · Tecnologia sob medida e produtos de software.<br/>
                  Desenvolvimento web, refatoração de código e modernização de sistemas.<br/>
                  Soluções bem construídas para empresas e profissionais.<br/>
                  contato@swali.com.br
                </p>
              </div>

              <div>
                <span className="font-semibold text-[#F7F3EB] block">Paleta Oficial:</span>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
                  <span className="px-2 py-1 rounded bg-[#211A2C] border border-[#3D3A44] text-[#F7F3EB]">Ameixa #211A2C</span>
                  <span className="px-2 py-1 rounded bg-[#29272E] border border-[#3D3A44] text-[#F7F3EB]">Grafite #29272E</span>
                  <span className="px-2 py-1 rounded bg-[#FF6B35] text-white">Laranja #FF6B35</span>
                  <span className="px-2 py-1 rounded bg-[#B7A5FF] text-[#211A2C] font-bold">Lavanda #B7A5FF</span>
                  <span className="px-2 py-1 rounded bg-[#F7F3EB] text-[#211A2C] font-bold">Marfim #F7F3EB</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="p-8 bg-[#29272E] border border-[#FF6B35]/40 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#F7F3EB]">
                Quer entender como a SWALI pode atender sua empresa?
              </h3>
              <p className="text-xs text-[#F7F3EB]/70">
                Atendimento remoto em todo o Brasil. Resposta técnica em até 1 dia útil.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={onOpenContact}
                className="px-6 py-3 text-xs font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] rounded transition-colors whitespace-nowrap shadow-md shadow-[#FF6B35]/25"
              >
                Solicitar Proposta
              </button>
              <a
                href={buildSwaliWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-xs font-semibold text-[#F7F3EB] bg-[#211A2C] hover:bg-[#35323C] border border-[#3D3A44] rounded transition-colors whitespace-nowrap text-center"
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
