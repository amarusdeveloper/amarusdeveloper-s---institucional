import React from 'react';
import { buildSwaliWhatsAppLink } from '../config/company';

interface LegacyModernizationViewProps {
  onBackToHome: () => void;
  onOpenContact: (serviceId?: string) => void;
}

export const LegacyModernizationView: React.FC<LegacyModernizationViewProps> = ({
  onBackToHome,
  onOpenContact,
}) => {
  return (
    <div className="py-16 bg-[#211A2C] text-[#F7F3EB] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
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

        {/* Page Hero */}
        <div className="max-w-4xl mb-14">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
            Especialidade Técnica SWALI
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F7F3EB] tracking-tight leading-tight">
            Modernização de Sistemas Legados e Refatoração de Código
          </h1>
          <p className="mt-4 text-[#F7F3EB]/80 text-base sm:text-lg leading-relaxed">
            Seu software sustenta o faturamento da sua empresa, mas está difícil de manter? Ajudamos você a evoluir tecnologias antigas e organizar código com segurança, sem a promessa ilusória de "jogar tudo fora e começar do zero".
          </p>
        </div>

        {/* The Fundamental Dilemma: Why NOT rewrite from scratch as default */}
        <div className="p-7 bg-[#29272E] border border-[#B7A5FF]/30 rounded-xl mb-12 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B7A5FF] uppercase">
            <span>Princípio de Engenharia da SWALI</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#F7F3EB]">
            Por que não recomendamos reescrever do zero como padrão?
          </h2>
          <p className="text-sm text-[#F7F3EB]/80 leading-relaxed">
            Reescrever um sistema inteiro do zero costuma ser um dos erros mais caros e traumáticos em empresas. O código legado, por mais feio que pareça, embute anos de regras de negócio, casos de borda e correções de erros que quase ninguém documentou. Ao tentar recriar tudo, a empresa gasta meses (ou anos), estoura orçamentos e reintroduz defeitos que já haviam sido resolvidos.
          </p>
          <p className="text-sm text-[#F7F3EB]/80 leading-relaxed">
            Na <strong>SWALI</strong>, aplicamos modernização gradual (padrão Strangler e refatoração por módulos): isolamos as partes críticas, atualizamos dependências de segurança, desacoplamos o código e entregamos melhorias contínuas enquanto seu sistema continua faturando.
          </p>
        </div>

        {/* 6 Steps of SWALI Legacy Modernization Workflow */}
        <div className="mb-14 space-y-6">
          <div className="flex items-center justify-between border-b border-[#3D3A44] pb-3">
            <h3 className="text-xl font-bold text-[#F7F3EB]">
              Nosso fluxo de trabalho em sistemas legados
            </h3>
            <span className="text-xs font-mono text-[#B7A5FF]">6 ETAPAS CONTROLADAS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-5 bg-[#29272E] border border-[#3D3A44] rounded-lg space-y-2">
              <span className="text-xs font-mono font-bold text-[#FF6B35]">01. DIAGNÓSTICO INICIAL</span>
              <h4 className="text-sm font-bold text-[#F7F3EB]">Mapeamento de Riscos e Débito</h4>
              <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                Inspecionamos a arquitetura atual, versões de linguagens, bibliotecas descontinuadas e vulnerabilidades aparentes.
              </p>
            </div>

            <div className="p-5 bg-[#29272E] border border-[#3D3A44] rounded-lg space-y-2">
              <span className="text-xs font-mono font-bold text-[#B7A5FF]">02. TESTES DE SALVAGUARDA</span>
              <h4 className="text-sm font-bold text-[#F7F3EB]">Garantia Antirregressão</h4>
              <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                Criamos verificações para assegurar que as regras de negócio existentes não serão quebradas durante as modificações.
              </p>
            </div>

            <div className="p-5 bg-[#29272E] border border-[#3D3A44] rounded-lg space-y-2">
              <span className="text-xs font-mono font-bold text-[#FF6B35]">03. ATUALIZAÇÃO GRADUAL</span>
              <h4 className="text-sm font-bold text-[#F7F3EB]">Runtimes e Dependências</h4>
              <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                Elevamos versões de Node.js, Python, banco de dados ou frameworks antigos para versões seguras e suportadas.
              </p>
            </div>

            <div className="p-5 bg-[#29272E] border border-[#3D3A44] rounded-lg space-y-2">
              <span className="text-xs font-mono font-bold text-[#B7A5FF]">04. REFATORAÇÃO DE MÓDULOS</span>
              <h4 className="text-sm font-bold text-[#F7F3EB]">Desacoplamento e Limpeza</h4>
              <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                Eliminamos arquivos monolíticos gigantes, separamos responsabilidades e padronizamos a tipagem e os modelos de dados.
              </p>
            </div>

            <div className="p-5 bg-[#29272E] border border-[#3D3A44] rounded-lg space-y-2">
              <span className="text-xs font-mono font-bold text-[#FF6B35]">05. MODERNIZAÇÃO DE UI / APIS</span>
              <h4 className="text-sm font-bold text-[#F7F3EB]">Novas Interfaces e Conexões</h4>
              <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                Adaptamos telas para responsividade moderna e criamos APIs REST para conectar o legado a ferramentas contemporâneas.
              </p>
            </div>

            <div className="p-5 bg-[#29272E] border border-[#3D3A44] rounded-lg space-y-2">
              <span className="text-xs font-mono font-bold text-[#B7A5FF]">06. SUSTENTAÇÃO & DEPLOY</span>
              <h4 className="text-sm font-bold text-[#F7F3EB]">CI/CD e Documentação</h4>
              <p className="text-xs text-[#F7F3EB]/70 leading-relaxed">
                Automatizamos rotinas de build e deploy e documentamos as decisões técnicas tomadas para sua equipe interna.
              </p>
            </div>

          </div>
        </div>

        {/* CTA Conversion Box */}
        <div className="p-8 bg-[#29272E] border border-[#FF6B35]/50 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-[#F7F3EB]">
              Quer avaliar o estado do seu sistema legado?
            </h3>
            <p className="text-xs text-[#F7F3EB]/70 max-w-lg">
              Converse com a equipe de engenharia da SWALI. Analisamos sua tecnologia e apresentamos um plano viável de modernização por etapas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => onOpenContact('modernizacao-legados')}
              className="px-6 py-3 text-xs font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] rounded transition-colors whitespace-nowrap shadow-md shadow-[#FF6B35]/20"
            >
              Solicitar Diagnóstico Técnico
            </button>
            <a
              href={buildSwaliWhatsAppLink('Olá! Gostaria de conversar com a SWALI sobre a modernização de um sistema legado da minha empresa.')}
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
  );
};
