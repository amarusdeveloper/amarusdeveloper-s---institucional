import React from 'react';
import { SWALI_CONFIG } from '../config/company';

interface LegalViewProps {
  type: 'privacy' | 'terms';
  onBackToHome: () => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ type, onBackToHome }) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="py-16 bg-[#080D1B] text-[#F3F5F8] min-h-screen">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F3F5F8]/60 hover:text-[#F3F5F8] transition-colors mb-8 rounded cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Voltar para a página inicial</span>
        </button>

        <div className="glass-surface rounded-2xl p-8 sm:p-12 space-y-8">
          <div>
            <span className="text-xs font-medium text-[#FF7628] block mb-2">
              {isPrivacy ? 'Privacidade & Proteção de Dados' : 'Termos de Uso'}
            </span>
            <h1 className="font-display text-3xl font-extrabold text-[#F3F5F8]">
              {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso do Site'}
            </h1>
            <p className="mt-2 text-xs text-[#F3F5F8]/55 font-mono">
              SWALI Tecnologia · Atualizado em <time dateTime="2026-12-08">Dezembro de 2026</time>
            </p>
          </div>

          {isPrivacy ? (
            <div className="space-y-6 text-sm text-[#F3F5F8]/80 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F3F5F8]">1. Coleta e Finalidade dos Dados</h2>
                <p>
                  A <strong>SWALI</strong> coleta apenas as informações fornecidas voluntariamente por você através dos nossos formulários de contato e canais de atendimento (nome, e-mail, telefone/WhatsApp, empresa e descrição técnica do projeto).
                </p>
                <p>
                  Esses dados são utilizados exclusivamente para analisar a viabilidade técnica da sua demanda, elaborar propostas comerciais e responder às suas solicitações. Não comercializamos ou compartilhamos seus dados com terceiros para fins de marketing.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F3F5F8]">2. Armazenamento e Segurança</h2>
                <p>
                  Adotamos medidas técnicas e organizacionais adequadas para proteger os dados pessoais recebidos contra acessos não autorizados, perdas ou alterações indevidas.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F3F5F8]">3. Direitos do Titular (LGPD)</h2>
                <p>
                  Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD), você pode solicitar confirmação de tratamento, acesso ou exclusão definitiva das informações enviadas pelo e-mail <strong>{SWALI_CONFIG.contacts.primaryEmail}</strong>.
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-6 text-sm text-[#F3F5F8]/80 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F3F5F8]">1. Objeto e Aceitação</h2>
                <p>
                  Este site tem por finalidade apresentar institucionalmente a <strong>SWALI</strong>, seus serviços de engenharia de software e seus produtos próprios. Ao navegar pelo site, você concorda com estes termos.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F3F5F8]">2. Propriedade Intelectual</h2>
                <p>
                  Todos os textos, marcas, logotipos, elementos visuais e códigos presentes neste site são de titularidade da SWALI e protegidos pela legislação de propriedade intelectual.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#F3F5F8]">3. Propostas e Contratações</h2>
                <p>
                  A contratação efetiva de qualquer serviço da SWALI é formalizada exclusivamente por meio de proposta técnica detalhada e contrato específico.
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
