import React from 'react';
import { buildSwaliWhatsAppLink } from '../config/company';

interface ProblemCase {
  id: string;
  number: string;
  question: string;
  symptom: string;
  swaliApproach: string;
  relatedServiceId: string;
  whatsappMessage: string;
}

const PROBLEMS: ProblemCase[] = [
  {
    id: 'codigo-dificil-manter',
    number: '01',
    question: 'Precisa refatorar um código difícil de manter?',
    symptom: 'Qualquer nova funcionalidade demora semanas para ser entregue, o código tem arquivos gigantes sem testes e a equipe tem medo de mexer em partes críticas do sistema.',
    swaliApproach: 'Analisamos a estrutura atual, modularizamos componentes, reduzimos duplicações e criamos camadas limpas sem interromper o funcionamento que já está em produção.',
    relatedServiceId: 'refatoracao-codigo',
    whatsappMessage: 'Olá! Nosso sistema tem um código difícil de manter e gostaríamos de avaliar uma refatoração técnica com a SWALI.'
  },
  {
    id: 'site-lento-erros',
    number: '02',
    question: 'Seu site está lento, pesado ou apresentando erros no celular?',
    symptom: 'A página demora mais de 3 segundos para carregar em redes móveis, notas vermelhas no Google PageSpeed (LCP e CLS altos) e formulários que falham sem aviso.',
    swaliApproach: 'Executamos uma revisão cirúrgica: otimização de imagens, remoção de scripts inúteis, correção de layouts quebrados e SEO técnico para que sua página volte a converter.',
    relatedServiceId: 'auditoria-revisao-sites',
    whatsappMessage: 'Olá! O site da nossa empresa está lento / com problemas de interface e precisamos de uma auditoria técnica da SWALI.'
  },
  {
    id: 'sistema-legado-evoluir',
    number: '03',
    question: 'Seu sistema legado é essencial, mas precisa evoluir?',
    symptom: 'O software roda regras vitais do seu negócio, mas está preso a dependências antigas, não conecta com APIs modernas e você não pode arriscar reescrevê-lo do zero.',
    swaliApproach: 'Estruturamos um plano de migração e modernização gradual: atualizamos runtimes, criamos conectores modernos e renovamos telas em etapas seguras.',
    relatedServiceId: 'modernizacao-legados',
    whatsappMessage: 'Olá! Temos um software legado essencial que precisa ser modernizado com segurança técnica. Gostaria de conversar com a SWALI.'
  },
  {
    id: 'processo-manual-planilhas',
    number: '04',
    question: 'Precisa desenvolver um sistema sob medida para sua operação?',
    symptom: 'A rotina da sua empresa ainda depende de planilhas manuais compartilhadas que correm risco de perda de dados e softwares genéricos que não resolvem o seu fluxo.',
    swaliApproach: 'Construímos aplicações web proprietárias com banco de dados seguro, painéis administrativos intuitivos e fluxos sob medida desenhados para a sua equipe.',
    relatedServiceId: 'sistemas-personalizados',
    whatsappMessage: 'Olá! Preciso de um sistema web sob medida para minha empresa e gostaria de uma avaliação da SWALI.'
  }
];

interface ProblemSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ onSelectService }) => {
  return (
    <section className="py-20 bg-[#29272E] border-b border-[#3D3A44]/60 text-[#F7F3EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
            Seu problema, nosso próximo projeto
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F3EB] tracking-tight">
            Desafios técnicos que resolvemos com pragmatismo e rigor
          </h2>
          <p className="mt-3 text-[#F7F3EB]/70 text-base leading-relaxed">
            Se a sua empresa se identifica com qualquer uma das situações abaixo, o caminho não é conviver com a frustração nem gastar rios de dinheiro em soluções mágicas. É aplicar engenharia de software séria.
          </p>
        </div>

        {/* 2x2 Grid of Concrete Challenges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROBLEMS.map((item) => (
            <div 
              key={item.id}
              className="bg-[#211A2C] border border-[#3D3A44] rounded-xl p-7 flex flex-col justify-between hover:border-[#FF6B35]/40 transition-colors shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#3D3A44]/80 text-xs">
                  <span className="font-mono font-bold text-[#FF6B35]">
                    {item.number}. DESAFIO TÉCNICO
                  </span>
                  <span className="text-[#B7A5FF] font-mono">
                    Solução Prática
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#F7F3EB] mb-3 leading-snug">
                  {item.question}
                </h3>

                <div className="space-y-3 mb-5 text-xs leading-relaxed">
                  <div className="p-3.5 bg-[#29272E]/70 rounded-lg border border-[#3D3A44]/60 text-[#F7F3EB]/80">
                    <span className="font-semibold text-[#F7F3EB] block mb-1">O sintoma que você enfrenta:</span>
                    {item.symptom}
                  </div>
                  <div className="p-3.5 bg-[#29272E] rounded-lg border border-[#3D3A44] text-[#F7F3EB]/90">
                    <span className="font-semibold text-[#B7A5FF] block mb-1">Como a SWALI resolve:</span>
                    {item.swaliApproach}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#3D3A44]/70 flex flex-wrap items-center justify-between gap-3 text-xs">
                <button
                  onClick={() => onSelectService(item.relatedServiceId)}
                  className="font-semibold text-[#FF6B35] hover:text-[#e85a26] transition-colors"
                >
                  Ver detalhes deste serviço →
                </button>
                <a
                  href={buildSwaliWhatsAppLink(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F7F3EB]/70 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Avaliar via WhatsApp</span>
                  <span>›</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
