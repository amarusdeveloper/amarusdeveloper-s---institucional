/**
 * Configuração Centralizada da Amaru Tecnologia
 * 
 * Todas as informações comerciais, dados de contato, canais de conversão,
 * produtos próprios e catálogo de soluções são editáveis neste arquivo.
 */

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  tagline: string;
  problem: string;
  description: string;
  deliverables: string[];
  idealFor: string[];
  typicalTimeline: string;
  whatsappMessage: string;
}

export interface SegmentApplication {
  id: string;
  segment: string;
  headline: string;
  currentPain: string;
  solutionArchitecture: string;
  keyFeatures: string[];
  whatsappMessage: string;
}

export interface SaaSProduct {
  id: string;
  title: string;
  category: string;
  stage: 'Em desenvolvimento' | 'Acesso antecipado' | 'Disponível';
  stageNotice: string;
  summary: string;
  architectureHighlights: string[];
  businessImpact: string;
  imagePath: string;
  whatsappInquiry: string;
}

export const COMPANY_CONFIG = {
  // Identidade da marca
  brandName: 'Amaru Tecnologia',
  shortName: 'Amaru',
  legalName: 'Amaru Tecnologia & Soluções Digitais',
  tagline: 'Engenharia de software e inteligência digital aplicada a resultados reais de negócio.',
  heroHeadline: 'Soluções digitais sólidas para empresas que não podem perder tempo com processos manuais.',
  heroSubheadline: 'Desenvolvemos sites institucionais, sistemas empresariais sob medida e automações que organizam sua operação e geram receita concreta.',
  
  // Posicionamento & Proposta
  positioning: 'Uma empresa brasileira de tecnologia que transforma gargalos operacionais e comerciais em soluções digitais bem construídas, com rigor técnico e visão de negócios.',

  // Contatos comerciais (edite aqui para atualizar em todo o site)
  contacts: {
    // Número do WhatsApp internacional sem símbolos (Ex: 5511987654321)
    whatsappRaw: '5511987654321',
    whatsappFormatted: '+55 (11) 98765-4321',
    primaryEmail: 'contato@amarutecnologia.com.br',
    directEmail: 'jesiel.amarojunior@gmail.com',
    location: 'Brasil · Atendimento nacional e remoto',
    businessHours: 'Segunda a Sexta, das 09h às 18h (Horário de Brasília)',
    responseSLA: 'Retorno em até 1 dia útil',
  },

  // Redes e presença (editável)
  socialLinks: {
    linkedin: 'https://linkedin.com/company/amaru-tecnologia',
    github: 'https://github.com/amaru-tecnologia',
  },

  // Catálogo de Serviços Principais
  services: [
    {
      id: 'sites-presenca',
      category: 'Presença Digital',
      title: 'Sites e Presença Digital',
      tagline: 'Páginas que apresentam seus serviços com autoridade e convertem visitantes em clientes reais.',
      problem: 'Empresas que dependem apenas de redes sociais sem canal proprietário ou que possuem sites lentos e desatualizados que não transmitem confiança.',
      description: 'Criamos sites institucionais, landing pages de alta conversão, páginas de serviços e catálogos digitais otimizados para velocidade, indexação em buscadores e dispositivos móveis.',
      deliverables: [
        'Site institucional ou landing page responsiva e veloz',
        'Estruturação comercial com chamadas claras para WhatsApp e e-mail',
        'SEO técnico, metadados sociais e carregamento ultrarrápido',
        'Integração com ferramentas de análise e formulários comerciais'
      ],
      idealFor: ['Clínicas', 'Prestadores de serviços', 'Comércio', 'Empresas em expansão'],
      typicalTimeline: '10 a 25 dias úteis',
      whatsappMessage: 'Olá! Tenho interesse em desenvolver um site profissional / landing page com a Amaru Tecnologia. Gostaria de solicitar um orçamento.'
    },
    {
      id: 'sistemas-sob-medida',
      category: 'Engenharia de Software',
      title: 'Sistemas Web Sob Medida',
      tagline: 'Aplicações empresariais moldadas exatamente ao fluxo de trabalho da sua equipe.',
      problem: 'Negócios reféns de planilhas complexas que quebram com facilidade ou de softwares engessados de prateleira que cobram caro e não resolvem a operação.',
      description: 'Projetamos e construímos sistemas web internos, painéis administrativos, controle de dados, relatórios gerenciais e ferramentas operacionais desenhadas sob demanda.',
      deliverables: [
        'Arquitetura de banco de dados e controle de acessos por função',
        'Painéis de gestão administrativa e dashboards operacionais limpos',
        'Módulos personalizados para pedidos, cadastros e controle de tarefas',
        'Código proprietário, documentação técnica e suporte contínuo'
      ],
      idealFor: ['Pequenas e médias empresas', 'Operações em crescimento', 'Negócios com regras específicas'],
      typicalTimeline: '4 a 12 semanas',
      whatsappMessage: 'Olá! Preciso de um sistema web personalizado para otimizar os processos da minha empresa. Gostaria de conversar com a equipe da Amaru Tecnologia.'
    },
    {
      id: 'ia-automacao',
      category: 'Inteligência & Eficiência',
      title: 'Inteligência Artificial e Automação',
      tagline: 'Elimine tarefas repetitivas e integre suas ferramentas em fluxos automatizados contínuos.',
      problem: 'Colaboradores gastando horas diárias copiando dados manualmente entre sistemas, respondendo perguntas óbvias e gerando retrabalho.',
      description: 'Implementamos fluxos de automação de processos, conexões via APIs entre plataformas existentes, chatbots de triagem e agentes de IA configurados com a base de conhecimento do seu negócio.',
      deliverables: [
        'Automação de rotinas entre CRMs, planilhas, sistemas de pagamento e e-mails',
        'Agentes de IA e assistentes para triagem preliminar de atendimento',
        'Processamento automático de documentos e alertas em tempo real',
        'Monitoramento de integridade e logs de execução'
      ],
      idealFor: ['Empresas de serviços', 'Equipes enxutas', 'Operações com alto volume de dados'],
      typicalTimeline: '2 a 6 semanas',
      whatsappMessage: 'Olá! Quero automatizar processos e integrar ferramentas com IA na minha operação. Gostaria de entender como a Amaru Tecnologia pode nos ajudar.'
    },
    {
      id: 'atendimento-operacional',
      category: 'Operação & Atendimento',
      title: 'Atendimento e Organização Operacional',
      tagline: 'Controle de agendamentos, filas de espera e distribuição organizada de solicitações.',
      problem: 'Mensagens de clientes perdidas no WhatsApp, horários duplicados, filas confusas no balcão e clientes insatisfeitos com a demora.',
      description: 'Estruturamos soluções para agendamento online, triagem e distribuição automática de atendimentos, organização de filas e acompanhamento em tempo real do status de cada cliente.',
      deliverables: [
        'Interface limpa de agendamento acessível pelo cliente no celular',
        'Organização de filas de espera e chamadas de atendimento',
        'Distribuição de tickets de suporte ou solicitações por atendente',
        'Painel em tempo real para a recepção ou equipe gestora'
      ],
      idealFor: ['Clínicas e consultórios', 'Barbearias e salões', 'Centros de atendimento', 'Balcões de serviço'],
      typicalTimeline: '3 a 7 semanas',
      whatsappMessage: 'Olá! Busco uma solução para organizar o atendimento, agendamento ou filas do meu negócio. Gostaria de receber uma proposta da Amaru Tecnologia.'
    }
  ] as ServiceItem[],

  // Exemplos de Aplicações por Segmento
  segmentApplications: [
    {
      id: 'saude-clinicas',
      segment: 'Clínicas e Consultórios',
      headline: 'Organização do fluxo de pacientes e confirmação de consultas',
      currentPain: 'Recepção sobrecarregada com telefonemas, faltas de pacientes sem aviso prévio e prontuários espalhados em papéis.',
      solutionArchitecture: 'Página profissional da clínica com agendamento online intuitivo, lembretes automáticos e painel simplificado para recepção e especialistas.',
      keyFeatures: [
        'Agendamento de consultas por especialidade e profissional',
        'Lembretes e confirmações automáticas com redução de ausências',
        'Painel da recepção com visão diária e controle de presença'
      ],
      whatsappMessage: 'Olá! Atuo na área de saúde / clínica e gostaria de conhecer as soluções sob medida da Amaru Tecnologia para consultórios.'
    },
    {
      id: 'beleza-estetica',
      segment: 'Barbearias e Salões',
      headline: 'Agenda cheia sem confusão de horários e comissionamento claro',
      currentPain: 'Profissionais respondendo mensagens durante o atendimento, conflitos de horários em cadernos e dificuldade para calcular repasses diários.',
      solutionArchitecture: 'Link exclusivo para agendamento rápido pelo cliente, catálogo de serviços e painel com histórico de atendimentos por profissional.',
      keyFeatures: [
        'Escolha de profissional, serviço e horário em menos de 1 minuto',
        'Visão rápida da agenda diária no smartphone de cada profissional',
        'Relatório de atendimentos realizados para conferência de repasses'
      ],
      whatsappMessage: 'Olá! Tenho uma barbearia / salão de beleza e quero estruturar um sistema de agendamento e organização com a Amaru Tecnologia.'
    },
    {
      id: 'comercio-servicos',
      segment: 'Comércio e Prestadores',
      headline: 'Catálogo digital de serviços e captação qualificada de pedidos',
      currentPain: 'Envio repetitivo de arquivos PDF pesados no WhatsApp, perda de solicitações de orçamento e falta de histórico comercial.',
      solutionArchitecture: 'Catálogo online veloz com especificações, fotos dos trabalhos e botão de solicitação com mensagem pré-formatada para o canal de vendas.',
      keyFeatures: [
        'Apresentação clara de produtos ou serviços com filtros por categoria',
        'Botão direto para fechamento comercial já com o item selecionado',
        'Área administrativa simples para atualização de portfólio'
      ],
      whatsappMessage: 'Olá! Preciso de um catálogo digital ou página de serviços para comércio / prestação de serviços com a Amaru Tecnologia.'
    },
    {
      id: 'pmes',
      segment: 'Pequenas e Médias Empresas',
      headline: 'Sistemas internos enxutos e automação de rotinas administrativas',
      currentPain: 'Informações descentralizadas, planilhas concorrentes sem backup e tempo excessivo gasto em emissões e conciliações manuais.',
      solutionArchitecture: 'Aplicação web centralizada com controle de acesso, painéis operacionais e automação de envio de cobranças e relatórios.',
      keyFeatures: [
        'Centralização de cadastros de clientes, propostas e contratos',
        'Integração entre faturamento, comunicação e relatórios de fluxo',
        'Acesso seguro para administradores e colaboradores com permissões'
      ],
      whatsappMessage: 'Olá! Tenho uma empresa (PME) e precisamos de um sistema web sob medida ou automação de processos com a Amaru Tecnologia.'
    }
  ] as SegmentApplication[],

  // Produtos SaaS Próprios (em estágio avançado de desenvolvimento)
  saasProducts: [
    {
      id: 'gestao-repasses-pagamentos',
      title: 'Plataforma de Gestão e Repasse de Pagamentos',
      category: 'Fintech & Infraestrutura de Liquidação',
      stage: 'Em desenvolvimento',
      stageNotice: 'Projeto interno próprio da Amaru Tecnologia em fase de engenharia e homologação de segurança.',
      summary: 'Arquitetura projetada para automatizar o cálculo, retenção e repasse de comissões e pagamentos fracionados entre múltiplos prestadores, estabelecimentos e parceiros comerciais.',
      architectureHighlights: [
        'Motor de conciliação com regras parametrizáveis de comissionamento',
        'Rastreabilidade total de transações e logs imutáveis para auditoria',
        'Estrutura preparada para integração via APIs com gateways bancários',
        'Painel de liquidação para conciliação financeira precisa'
      ],
      businessImpact: 'Resolve o gargalo crítico de empresas que intermediam serviços (salões, consultórios, plataformas) e gastam dias fechando contas manuais de repasse.',
      imagePath: '/src/assets/images/saas_financial_infrastructure_1792001021841.jpg',
      whatsappInquiry: 'Olá! Gostaria de mais informações sobre o projeto de Plataforma de Gestão e Repasse de Pagamentos da Amaru Tecnologia.'
    },
    {
      id: 'gestao-presenca-chamadas',
      title: 'Plataforma de Gestão de Presença e Chamadas',
      category: 'Operação em Tempo Real & Filas',
      stage: 'Em desenvolvimento',
      stageNotice: 'Projeto interno próprio da Amaru Tecnologia em fase de testes operacionais e validação de fluxo.',
      summary: 'Solução centralizada para coordenação de filas de atendimento, verificação de presença no local e chamada visual e sonora de usuários em múltiplos pontos de atendimento.',
      architectureHighlights: [
        'Sincronização em tempo real de filas sem necessidade de recarregar páginas',
        'Interface responsiva para totens de recepção, telas de chamada e balcões',
        'Priorização de atendimento conforme normas operacionais e regulatórias',
        'Métricas precisas de tempo de espera e velocidade de atendimento'
      ],
      businessImpact: 'Elimina aglomerações e desorganização física em recepções de clínicas, laboratórios, cartórios e centros de serviços.',
      imagePath: '/src/assets/images/saas_presence_queue_engine_1792001021395.jpg',
      whatsappInquiry: 'Olá! Gostaria de mais informações sobre o projeto de Plataforma de Gestão de Presença e Chamadas da Amaru Tecnologia.'
    }
  ] as SaaSProduct[],

  // Processo de Trabalho da Amaru
  processSteps: [
    {
      step: '01',
      title: 'Diagnóstico e Entendimento',
      description: 'Conversamos em detalhes para mapear o problema real do seu negócio, os fluxos atuais da sua equipe e os objetivos comerciais da contratação.'
    },
    {
      step: '02',
      title: 'Escopo e Proposta Técnica',
      description: 'Apresentamos uma proposta clara com escopo bem delimitado, prazos realistas e termos transparentes de investimento, sem surpresas.'
    },
    {
      step: '03',
      title: 'Engenharia e Validação',
      description: 'Desenvolvemos a solução com código limpo, testes contínuos e pontos de validação com você, garantindo aderência estrita à sua operação.'
    },
    {
      step: '04',
      title: 'Implantação e Sustentação',
      description: 'Colocamos a solução em produção, orientamos o uso da equipe e fornecemos suporte técnico conforme acordado em contrato.'
    }
  ]
};

/**
 * Utilitário para gerar link seguro do WhatsApp comercial
 */
export function buildWhatsAppLink(customMessage?: string): string {
  const number = COMPANY_CONFIG.contacts.whatsappRaw;
  const message = customMessage || `Olá! Vim através do site da ${COMPANY_CONFIG.brandName} e gostaria de solicitar uma proposta.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
