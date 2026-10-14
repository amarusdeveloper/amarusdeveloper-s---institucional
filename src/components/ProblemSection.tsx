import React from 'react';
import { buildWhatsAppLink } from '../config/company';

interface ProblemItem {
  id: string;
  number: string;
  question: string;
  description: string;
  symptom: string;
  solutionOutcome: string;
  whatsappMessage: string;
}

const PROBLEMS: ProblemItem[] = [
  {
    id: 'atendimento-desorganizado',
    number: '01',
    question: 'Seu atendimento e agendamento estão desorganizados no WhatsApp?',
    description: 'Mensagens acumuladas em múltiplos celulares, clientes sem resposta rápida, horários sobrepostos e perda de negócios porque o canal de contato não tem fluxo estruturado.',
    symptom: 'Sintoma comum: Clientes reclamam da demora, profissionais atendem mensagens enquanto trabalham e horários de pico viram um gargalo.',
    solutionOutcome: 'O que entregamos: Páginas de agendamento rápido com confirmação instantânea, filas de espera organizadas e triagem inteligente para quem chega.',
    whatsappMessage: 'Olá! Meu atendimento e agendamento estão desorganizados e gostaria de conhecer as soluções da Amaru Tecnologia para isso.'
  },
  {
    id: 'processos-manuais-planilhas',
    number: '02',
    question: 'Sua empresa ainda depende de planilhas frágeis e tarefas manuais repetitivas?',
    description: 'Colaboradores gastam horas diárias preenchendo as mesmas informações em locais diferentes, copiando dados de pagamentos e gerando relatórios manuais suscetíveis a erros.',
    symptom: 'Sintoma comum: Planilhas com fórmulas quebradas, conciliações financeiras demoradas e medo de perder dados vitais se um arquivo for corrompido.',
    solutionOutcome: 'O que entregamos: Sistemas web sob medida e automações de integração que conectam suas plataformas e eliminam digitação redundante.',
    whatsappMessage: 'Olá! Nossa empresa sofre com retrabalho e processos manuais em planilhas. Gostaria de uma proposta de automação com a Amaru Tecnologia.'
  },
  {
    id: 'falta-presenca-profissional',
    number: '03',
    question: 'Você precisa de um site profissional que apresente seus serviços com credibilidade?',
    description: 'Seus concorrentes possuem páginas rápidas e bem posicionadas, enquanto seu negócio depende apenas de um perfil em rede social ou de um site antigo e quebrado no celular.',
    symptom: 'Sintoma comum: Clientes em potencial pedem informações, recebem PDFs desformatados e hesitam em fechar contrato por falta de autoridade digital.',
    solutionOutcome: 'O que entregamos: Sites institucionais e páginas comerciais modernas, com carregamento veloz, catálogo claro e botões diretos de fechamento.',
    whatsappMessage: 'Olá! Preciso de um site institucional profissional para minha empresa com a Amaru Tecnologia.'
  },
  {
    id: 'software-engessado',
    number: '04',
    question: 'Os softwares disponíveis no mercado não atendem ao seu modo de trabalhar?',
    description: 'Sistemas genéricos cobram mensalidades abusivas por centenas de botões inúteis, mas não conseguem executar a regra de negócio específica que a sua operação exige.',
    symptom: 'Sintoma comum: Sua equipe precisa fazer "gambiarras" e controles paralelos porque o software contratado não se adapta à sua rotina.',
    solutionOutcome: 'O que entregamos: Desenvolvimento de sistemas sob medida com banco de dados próprio, painel objetivo e arquitetura feita exclusivamente para sua empresa.',
    whatsappMessage: 'Olá! Preciso de um sistema sob medida adaptado à regra de negócio da minha empresa. Gostaria de conversar com a Amaru Tecnologia.'
  }
];

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
            Diagnóstico Operacional
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Problemas reais que impedem sua empresa de operar com tranquilidade.
          </h2>
          <p className="mt-3 text-slate-400 text-base leading-relaxed">
            Se algum desses cenários faz parte da sua rotina atual, o gargalo não é a dedicação da sua equipe — é a ausência de ferramentas digitais bem desenhadas.
          </p>
        </div>

        {/* 2x2 Grid with Asymmetric Border Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROBLEMS.map((item) => (
            <div 
              key={item.id}
              className="bg-slate-950 border border-slate-800 rounded-lg p-6 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
                  <span className="text-xs font-mono font-bold text-blue-400">
                    {item.number}
                  </span>
                  <span className="text-xs text-slate-400">
                    Gargalo Operacional
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 leading-snug">
                  {item.question}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="p-3.5 bg-slate-900/80 rounded border border-slate-800 text-xs text-slate-400 mb-4 space-y-2">
                  <div>
                    <span className="font-semibold text-slate-300">Como afeta seu dia a dia: </span>
                    {item.symptom}
                  </div>
                  <div className="pt-2 border-t border-slate-800/60">
                    <span className="font-semibold text-blue-400">Como a Amaru resolve: </span>
                    <span className="text-slate-200">{item.solutionOutcome}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>Conversar sobre esse problema</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
