import React from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

interface AboutViewProps {
  onBackToHome: () => void;
  onOpenContact: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBackToHome, onOpenContact }) => {
  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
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

        {/* Section Header */}
        <div className="mb-12">
          <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
            Sobre a Amaru Tecnologia
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Tecnologia bem construída para empresas que precisam de resultados práticos.
          </h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            A Amaru Tecnologia nasceu com um princípio simples: transformar necessidades operacionais e comerciais em soluções digitais que realmente funcionam no dia a dia.
          </p>
        </div>

        {/* Main Editorial Manifesto / Positioning */}
        <div className="space-y-12">
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-10 space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Nossa visão de engenharia e negócios
            </h2>
            
            <p className="text-sm text-slate-300 leading-relaxed">
              Muitas empresas sofrem com duas situações extremas: ou contratam agências tradicionais que entregam sites bonitos porém sem nenhuma conexão com a rotina operacional da empresa, ou recorrem a softwares genéricos que cobram mensalidades caras e forçam a equipe a trabalhar de forma engessada.
            </p>

            <p className="text-sm text-slate-300 leading-relaxed">
              Nosso trabalho se posiciona no ponto de equilíbrio: <strong>desenvolvemos tecnologia adaptada à realidade do seu negócio</strong>. Se a sua empresa precisa de um site para gerar autoridade comercial, construímos uma estrutura veloz e vendedora. Se precisa automatizar cadastros, agendamentos ou repasses financeiros, desenhamos uma aplicação que elimina tarefas manuais repetitivas.
            </p>

            <div className="p-4 bg-slate-950 rounded border border-slate-800 text-xs text-slate-400">
              <span className="font-semibold text-blue-400">Compromisso Amaru: </span>
              Não usamos termos vazios como "transformação disruptiva". Falamos em redução de tempo perdido, eliminação de retrabalho, previsibilidade operacional e sistemas que a sua equipe realmente consegue usar.
            </div>
          </div>

          {/* Pillars of Work */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-lg space-y-2.5">
              <div className="text-xs font-mono font-bold text-blue-400">01. ARQUITETURA PRÓPRIA</div>
              <h3 className="text-base font-bold text-white">Sem templates descartáveis</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Cada sistema ou página é programado com código limpo, arquitetura moderna e escalabilidade, garantindo que seu projeto não quebre quando seu negócio crescer.
              </p>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-lg space-y-2.5">
              <div className="text-xs font-mono font-bold text-blue-400">02. ESCOPO TRANSPARENTE</div>
              <h3 className="text-base font-bold text-white">Sem surpresas contratuais</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Antes de iniciar qualquer linha de código, delimitamos os entregáveis, os fluxos de usuário e o cronograma de validação com você.
              </p>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-lg space-y-2.5">
              <div className="text-xs font-mono font-bold text-blue-400">03. COMUNICAÇÃO DIRETA</div>
              <h3 className="text-base font-bold text-white">Acesso a quem programa</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Você não conversa com intermediários sem conhecimento técnico. O diálogo é ágil e objetivo diretamente com os desenvolvedores responsáveis.
              </p>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-lg space-y-2.5">
              <div className="text-xs font-mono font-bold text-blue-400">04. PESQUISA & PRODUTOS SAAS</div>
              <h3 className="text-base font-bold text-white">Inovação aplicada contínua</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Investimos continuamente no desenvolvimento de plataformas próprias para resolver gargalos de pagamentos, repasses e gestão de fluxo de pessoas.
              </p>
            </div>

          </div>

          {/* Contact and Invitation */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-white">
                Gostaria de avaliar seu projeto com a Amaru?
              </h3>
              <p className="text-xs text-slate-400">
                Atendimento remoto em todo o Brasil. Resposta técnica em até 1 dia útil.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={onOpenContact}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded transition-colors whitespace-nowrap"
              >
                Solicitar Proposta
              </button>
              <a
                href={buildWhatsAppLink('Olá! Gostaria de conversar com a Amaru Tecnologia para conhecer melhor o trabalho de vocês.')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded transition-colors whitespace-nowrap text-center"
              >
                WhatsApp Direto
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
