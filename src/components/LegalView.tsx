import React from 'react';
import { SWALI_CONFIG } from '../config/company';

interface LegalViewProps {
  type: 'privacy' | 'terms';
  onBackToHome: () => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ type, onBackToHome }) => {
  const isPrivacy = type === 'privacy';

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

        <div className="bg-[#29272E] border border-[#3D3A44] rounded-2xl p-8 sm:p-12 space-y-8 shadow-xl">
          
          <div>
            <span className="text-xs font-mono font-bold text-[#FF6B35] uppercase tracking-wider block mb-2">
              {isPrivacy ? 'Privacidade & Proteção de Dados' : 'Termos de Uso'}
            </span>
            <h1 className="text-3xl font-extrabold text-[#F7F3EB]">
              {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso do Site'}
            </h1>
            <p className="mt-2 text-xs text-[#F7F3EB]/60 font-mono">
              SWALI Tecnologia · Atualizado em Outubro de 2026
            </p>
          </div>

          {isPrivacy ? (
            <div className="space-y-6 text-xs sm:text-sm text-[#F7F3EB]/80 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F7F3EB]">1. Coleta e Finalidade dos Dados</h2>
                <p>
                  A <strong>SWALI</strong> coleta apenas as informações fornecidas voluntariamente por você através dos nossos formulários de contato e canais de atendimento (como nome, e-mail, telefone/WhatsApp, nome da empresa e descrição técnica do projeto).
                </p>
                <p>
                  Esses dados são utilizados exclusivamente para analisar a viabilidade técnica da sua demanda, elaborar propostas comerciais e responder às suas solicitações. Não comercializamos, compartilhamos ou alugamos seus dados com terceiros para fins de marketing.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F7F3EB]">2. Armazenamento e Segurança</h2>
                <p>
                  Adotamos medidas técnicas e organizacionais adequadas para proteger os dados pessoais recebidos contra acessos não autorizados, perdas ou alterações indevidas.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F7F3EB]">3. Direitos do Titular (LGPD)</h2>
                <p>
                  Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD), você tem o direito de solicitar a confirmação da existência de tratamento, o acesso aos seus dados ou a exclusão definitiva das informações enviadas por nossos canais.
                </p>
                <p>
                  Para exercer seus direitos, basta entrar em contato pelo e-mail: <strong>{SWALI_CONFIG.contacts.primaryEmail}</strong>.
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-6 text-xs sm:text-sm text-[#F7F3EB]/80 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F7F3EB]">1. Objeto e Aceitação</h2>
                <p>
                  Este site tem por finalidade apresentar institucionalmente a <strong>SWALI</strong>, seus serviços técnicos de desenvolvimento de software e seus produtos próprios em andamento. Ao navegar pelo site, você concorda com estes termos.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F7F3EB]">2. Propriedade Intelectual</h2>
                <p>
                  Todos os textos, marcas, logotipos, elementos visuais e códigos presentes neste site são de titularidade da SWALI e protegidos pela legislação de direitos autorais e propriedade intelectual. É proibida a reprodução sem autorização prévia.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F7F3EB]">3. Propostas e Contratações</h2>
                <p>
                  As informações disponibilizadas no site possuem caráter institucional e informativo. A contratação efetiva de qualquer serviço da SWALI é formalizada exclusivamente por meio de proposta técnica detalhada e contrato de prestação de serviços específico.
                </p>
              </section>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
