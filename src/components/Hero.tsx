import React from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface HeroProps {
  onOpenContact: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onExploreServices }) => {
  return (
    <section className="relative bg-[#211A2C] text-[#F7F3EB] pt-14 pb-20 border-b border-[#3D3A44]/60 overflow-hidden">
      {/* Background Subtle Architectural Grid */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #B7A5FF 1px, transparent 0)`,
          backgroundSize: '36px 36px'
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Zero-Pill Quiet Header Trust Kicker */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#B7A5FF] mb-6 tracking-wide">
          <span className="font-bold text-[#F7F3EB]">SWALI</span>
          <span aria-hidden="true">·</span>
          <span>Empresa de Tecnologia</span>
          <span aria-hidden="true">·</span>
          <span>Engenharia, Modernização & Produtos Próprios</span>
          <span aria-hidden="true">·</span>
          <span>Brasil</span>
        </div>

        {/* 2-Column Asymmetric Hero Split: LCP Ultra-Fast (Zero heavy network blockers) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Column 1: Editorial Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F7F3EB] tracking-tight leading-[1.12]">
              Tecnologia para construir, melhorar e <span className="text-[#FF6B35]">evoluir seu negócio</span>.
            </h1>

            <p className="text-base sm:text-lg text-[#F7F3EB]/80 max-w-2xl leading-relaxed">
              Desenvolvemos sites e sistemas sob medida, modernizamos software existente e ajudamos empresas a resolver problemas técnicos com soluções digitais bem construídas.
            </p>

            {/* Direct Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] active:bg-[#d44e1d] rounded transition-colors shadow-lg shadow-[#FF6B35]/25 whitespace-nowrap shrink-0"
              >
                <span>Conversar sobre meu projeto</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#F7F3EB] bg-[#29272E] hover:bg-[#35323C] border border-[#3D3A44] rounded transition-colors whitespace-nowrap shrink-0"
              >
                Conhecer nossos serviços
              </button>
            </div>

            {/* Micro-signals of direct technical service */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#F7F3EB]/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF6B35]"></span>
                <span className="text-[#F7F3EB]/80">Atendimento direto por engenheiros de software</span>
              </span>
              <span>·</span>
              <span>Retorno em até 1 dia útil</span>
              <span>·</span>
              <span>Sem jargões vazios</span>
            </div>
          </div>

          {/* Column 2: Distinctive Geometric Technical Graphic (Fastest LCP - Zero Byte Delay) */}
          <div className="lg:col-span-5">
            <div className="bg-[#29272E] border border-[#3D3A44] rounded-xl p-6 sm:p-7 shadow-2xl relative">
              
              {/* Header of the architectural box */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#3D3A44] text-xs text-[#F7F3EB]/70">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B35]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B7A5FF]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3D3A44]"></span>
                  <span className="font-mono text-[11px] text-[#F7F3EB]/80 ml-2">swali-core.architecture</span>
                </div>
                <span className="font-mono text-[10px] text-[#B7A5FF]">DUAS FRENTES ATIVAS</span>
              </div>

              {/* Two-Fronts Structural Display */}
              <div className="space-y-4">
                
                {/* Front 1: Serviços de Engenharia */}
                <div className="p-4 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#FF6B35] tracking-wide uppercase font-mono">01. Serviços Sob Medida</span>
                    <span className="text-[11px] text-[#B7A5FF]">Demandas de Clientes</span>
                  </div>
                  <p className="text-xs text-[#F7F3EB]/85 leading-relaxed">
                    Desenvolvimento de sites profissionais, sistemas empresariais, refatoração de código, auditorias técnicas e modernização de legados.
                  </p>
                  <div className="text-[11px] text-[#F7F3EB]/60 flex items-center gap-2 pt-1">
                    <span>› Escopo fechado</span>
                    <span>› Sem surpresas</span>
                    <span>› Código limpo</span>
                  </div>
                </div>

                {/* Front 2: Produtos Próprios */}
                <div className="p-4 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#B7A5FF] tracking-wide uppercase font-mono">02. Produtos Digitais Próprios</span>
                    <span className="text-[11px] text-[#FF6B35]">Pesquisa & SaaS</span>
                  </div>
                  <p className="text-xs text-[#F7F3EB]/85 leading-relaxed">
                    Plataformas proprietárias em desenvolvimento: automação de repasses financeiros e gestão em tempo real de filas e chamadas.
                  </p>
                  <div className="text-[11px] text-[#F7F3EB]/60 flex items-center gap-2 pt-1">
                    <span>› Engenharia própria</span>
                    <span>› Em homologação</span>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp Instant Trigger */}
              <div className="mt-5 pt-4 border-t border-[#3D3A44] flex items-center justify-between text-xs">
                <span className="text-[#F7F3EB]/70">Dúvidas rápidas de escopo?</span>
                <a
                  href={buildSwaliWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FF6B35] hover:text-[#e85a26] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Chamar no WhatsApp</span>
                  <span>→</span>
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* 4-Item Full-Width Capability Strip Below the Split */}
        <div className="mt-16 pt-8 border-t border-[#3D3A44]/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold font-mono text-[#FF6B35]">01. Construção</div>
            <div className="text-sm font-bold text-[#F7F3EB]">Sites & Sistemas Web</div>
            <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
              Da criação de uma landing page veloz à engenharia de um sistema empresarial completo.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold font-mono text-[#B7A5FF]">02. Modernização</div>
            <div className="text-sm font-bold text-[#F7F3EB]">Sistemas Legados</div>
            <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
              Atualização gradual de tecnologias antigas sem a ilusão de reescrever tudo do zero.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold font-mono text-[#FF6B35]">03. Qualidade</div>
            <div className="text-sm font-bold text-[#F7F3EB]">Refatoração de Código</div>
            <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
              Organização, desacoplamento e clareza para bases de código difíceis de manter.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold font-mono text-[#B7A5FF]">04. Diagnóstico</div>
            <div className="text-sm font-bold text-[#F7F3EB]">Auditoria & Performance</div>
            <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
              Identificação precisa de lentidão, Core Web Vitals, falhas de SEO e quebras de interface.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
