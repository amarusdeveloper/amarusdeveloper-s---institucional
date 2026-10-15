/**
 * Configuração Centralizada da SWALI
 * 
 * Todas as definições da marca, posicionamento, catálogo detalhado de serviços,
 * produtos próprios, FAQ e dados de contato estão centralizados neste arquivo.
 */

export interface ServiceDetail {
  id: string;
  category: string;
  title: string;
  headline: string;
  shortDescription: string;
  problem: string;
  targetAudience: string;
  whenToHire: string;
  howItWorks: string;
  deliverables: string[];
  requiredClientInfo: string[];
  whatsappMessage: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ProprietaryProduct {
  id: string;
  title: string;
  category: string;
  status: 'Em desenvolvimento' | 'Acesso antecipado' | 'Disponível';
  summary: string;
  stageNotice: string;
  businessProblem: string;
  architectureHighlights: string[];
  whatsappInquiry: string;
}

export const SWALI_CONFIG = {
  // Marca e Identidade
  brandName: 'SWALI',
  brandTagline: 'Tecnologia para construir, melhorar e evoluir seu negócio.',
  category: 'Empresa de tecnologia',
  
  // Descrição Institucional Oficial
  institutionalDescription:
    'A SWALI é uma empresa de tecnologia que desenvolve soluções digitais sob medida, moderniza sistemas existentes e cria produtos de software para empresas e profissionais.',
  
  // Proposta de Valor
  valueProposition:
    'Ajudamos empresas a construir, melhorar e modernizar suas soluções digitais, do desenvolvimento de um novo site à evolução de sistemas já existentes.',

  // Pilares de Comunicação
  positioningPillars: [
    { title: 'Competência Técnica', description: 'Engenharia de software com arquitetura limpa, código sustentável e rigor na execução.' },
    { title: 'Clareza e Pragmatismo', description: 'Sem jargões vazios de inovação. Falamos de problemas concretos e soluções práticas.' },
    { title: 'Modernização Consciente', description: 'Evoluímos software legado e refatoramos código sem a tentação de reescrever tudo do zero.' },
    { title: 'Proximidade Real', description: 'Você conversa diretamente com os profissionais técnicos responsáveis pela entrega.' },
  ],

  // Contatos Comerciais
  contacts: {
    whatsappRaw: '5511939006541', // Código do país + DDD + número (sem símbolos)
    whatsappFormatted: '+55 (11) 93900-6541',
    primaryEmail: 'contato@swali.com.br',
    directEmail: 'jesiel.amarojunior@gmail.com',
    location: 'Brasil · Atendimento nacional e remoto',
    businessHours: 'Segunda a Sexta, das 09h às 18h (BRT)',
    responseSLA: 'Retorno técnico e comercial em até 1 dia útil',
  },

  // Catálogo Completo de Serviços
  services: [
    {
      id: 'desenvolvimento-sites',
      category: 'Presença & Conversão',
      title: 'Desenvolvimento de Sites',
      headline: 'Sites institucionais e páginas comerciais de alta velocidade e conversão.',
      shortDescription: 'Criação e reformulação de sites institucionais, landing pages e catálogos com foco em velocidade, acessibilidade e SEO técnico real.',
      problem: 'Empresas com páginas lentas, desatualizadas, que não transmitem autoridade ou que dependem exclusivamente de redes sociais sem um canal próprio de captação.',
      targetAudience: 'Profissionais autônomos, prestadores de serviços, clínicas, comércio e empresas em fase de expansão.',
      whenToHire: 'Quando seu site atual demora para carregar, não gera contatos comerciais ou não reflete a maturidade atual da sua empresa.',
      howItWorks: 'Analisamos seu posicionamento comercial, desenhamos a arquitetura de informação e desenvolvemos a interface com código enxuto, sem templates pesados.',
      deliverables: [
        'Site institucional ou landing page responsiva e veloz',
        'SEO técnico completo e dados estruturados Schema.org',
        'Formulários comerciais validados com integração a e-mail e WhatsApp',
        'Otimização de Core Web Vitals (LCP, CLS, INP) para celulares e desktop'
      ],
      requiredClientInfo: [
        'Objetivo principal do site (vendas, credibilidade ou captação de leads)',
        'Serviços e produtos a serem apresentados',
        'Referências visuais ou identidade visual existente (se houver)'
      ],
      whatsappMessage: 'Olá! Gostaria de conversar com a SWALI sobre o desenvolvimento ou reformulação de um site para minha empresa.'
    },
    {
      id: 'sistemas-personalizados',
      category: 'Engenharia de Software',
      title: 'Desenvolvimento de Sistemas Personalizados',
      headline: 'Aplicações web e sistemas internos moldados à regra do seu negócio.',
      shortDescription: 'Construção de sistemas web sob medida, painéis administrativos, controle operacional e portais que substituem controles frágeis.',
      problem: 'Operações reféns de planilhas manuais propensas a erros ou softwares de prateleira que cobram mensalidades caras e não atendem ao fluxo real da equipe.',
      targetAudience: 'Pequenas e médias empresas, operações de atendimento, logística, saúde e serviços com rotinas específicas.',
      whenToHire: 'Quando as ferramentas prontas do mercado exigem "gambiarras" para funcionar ou quando a equipe perde horas digitando dados repetitivos.',
      howItWorks: 'Mapeamos os processos atuais, definimos os requisitos e a modelagem do banco de dados, e construímos a aplicação em ciclos com validação frequente.',
      deliverables: [
        'Arquitetura de software escalável com controle de permissões por perfil',
        'Painéis administrativos objetivos e relatórios gerenciais',
        'Banco de dados estruturado e documentação de uso',
        'APIs internas e pontos de integração com outras ferramentas'
      ],
      requiredClientInfo: [
        'Como a operação funciona hoje (planilhas, papéis ou sistemas atuais)',
        'Quantos usuários utilizarão o sistema e com quais permissões',
        'Quais dados precisam ser cadastrados, consultados e exportados'
      ],
      whatsappMessage: 'Olá! Preciso de um sistema web personalizado sob medida para minha empresa e gostaria de avaliar com a SWALI.'
    },
    {
      id: 'refatoracao-codigo',
      category: 'Qualidade de Software',
      title: 'Refatoração de Código',
      headline: 'Organização, clareza e manutenção de bases de código complexas.',
      shortDescription: 'Reestruturação de código existente para torná-lo mais legível, modular e fácil de manter, preservando rigorosamente o comportamento esperado.',
      problem: 'Bases de código antigas ou feitas às pressas, onde qualquer nova alteração quebra partes não relacionadas do sistema e o desenvolvimento se torna lento e arriscado.',
      targetAudience: 'Empresas com sistemas próprios, startups e equipes de tecnologia com débito técnico acumulado.',
      whenToHire: 'Quando adicionar uma funcionalidade simples leva semanas ou quando a equipe tem receio de tocar em determinados módulos do sistema.',
      howItWorks: 'Inspecionamos a base de código, identificamos complexidade ciclomática e acoplamento, e aplicamos melhorias incrementais com salvaguardas de regressão.',
      deliverables: [
        'Diagnóstico detalhado da estrutura do código e dos pontos de atrito',
        'Reorganização modular e redução de acoplamento entre camadas',
        'Padronização de código, tipagem estrita e documentação técnica',
        'Testes de verificação para garantir que o comportamento funcional foi preservado'
      ],
      requiredClientInfo: [
        'Stack tecnológica utilizada (linguagem, framework e bibliotecas)',
        'Acesso ao repositório ou amostra do código para diagnóstico inicial',
        'Principais dores sentidas ao dar manutenção no sistema'
      ],
      whatsappMessage: 'Olá! Temos um sistema com débito técnico e gostaríamos de avaliar um serviço de refatoração de código com a SWALI.'
    },
    {
      id: 'auditoria-revisao-sites',
      category: 'Diagnóstico & Otimização',
      title: 'Auditoria e Revisão Técnica de Sites',
      headline: 'Identificação cirúrgica de falhas de carregamento, SEO e usabilidade.',
      shortDescription: 'Análise minuciosa de sites já publicados para detectar gargalos de Core Web Vitals, falhas de responsividade, erros de interface e SEO técnico.',
      problem: 'Sites que perdem visitantes e posições no Google por lentidão excessiva, layout quebrado no mobile, links com erro ou tags de SEO ausentes.',
      targetAudience: 'Empresas que já possuem um site em produção e desconfiam que ele está prejudicando a conversão ou a visibilidade.',
      whenToHire: 'Quando os relatórios de desempenho apontam notas baixas, clientes reclamam que a página trava ou as visitas não convertem em contatos.',
      howItWorks: 'Executamos testes laboratoriais e inspeção de código no site publicado, gerando um relatório priorizado entre correções críticas e melhorias recomendadas.',
      deliverables: [
        'Relatório de auditoria com métricas reais de LCP, CLS, INP e TTFB',
        'Lista de correções de responsividade, contraste e acessibilidade',
        'Mapeamento de metadados de SEO, OpenGraph e indexação',
        'Estimativa de tempo e esforço para implementar as correções'
      ],
      requiredClientInfo: [
        'URL pública do site a ser auditado',
        'Quais problemas foram observados pela sua equipe ou clientes',
        'Se há acesso ao código-fonte ou se a auditoria inicial é apenas externa'
      ],
      whatsappMessage: 'Olá! Gostaria de solicitar uma auditoria e revisão técnica no site da minha empresa com a SWALI.'
    },
    {
      id: 'modernizacao-legados',
      category: 'Evolução de Sistemas',
      title: 'Modernização de Sistemas Legados',
      headline: 'Atualização gradual e responsável sem a ilusão de reescrever tudo do zero.',
      shortDescription: 'Evolução de softwares antigos por meio de atualização de dependências, modernização de interfaces e migração planejada em etapas seguras.',
      problem: 'Sistemas vitais para o negócio rodando em versões defasadas de frameworks, difíceis de hospedar, lentos e incompatíveis com ferramentas modernas.',
      targetAudience: 'Empresas consolidadas que dependem de sistemas internos antigos e não podem interromper a operação diária.',
      whenToHire: 'Quando a versão do software não recebe mais atualizações de segurança ou quando a equipe precisa integrar com novas APIs que o sistema não suporta.',
      howItWorks: 'Planejamos uma transição em fases (padrão Strangler ou módulos isolados), atualizando bibliotecas críticas primeiro e modernizando interfaces sem parar o negócio.',
      deliverables: [
        'Mapeamento de riscos e plano de migração gradual por marcos',
        'Atualização de runtimes, pacotes e dependências defasadas',
        'Adaptação de telas para interfaces modernas e responsivas',
        'Camadas de API para comunicação entre o legado e novos serviços'
      ],
      requiredClientInfo: [
        'Tecnologia em que o sistema legado foi construído e ano de criação',
        'Onde o sistema está hospedado atualmente e como é feito o deploy',
        'Quais são as regras de negócio mais críticas que não podem ser interrompidas'
      ],
      whatsappMessage: 'Olá! Temos um sistema legado na nossa empresa e queremos avaliar uma modernização gradual com a SWALI.'
    },
    {
      id: 'correcao-bugs-manutencao',
      category: 'Sustentação Técnica',
      title: 'Correção de Bugs e Manutenção Evolutiva',
      headline: 'Investigação profunda de defeitos e implementação de melhorias contínuas.',
      shortDescription: 'Atuação direta na resolução de falhas intermitentes, comportamento inesperado e pequenas melhorias necessárias para o bom funcionamento do software.',
      problem: 'Erros que incomodam clientes, formulários que falham aleatoriamente e ausência de um suporte técnico dedicado para corrigir problemas pontuais.',
      targetAudience: 'Empresas que possuem sistemas ou sites em produção mas não têm um desenvolvedor dedicado disponível no momento.',
      whenToHire: 'Sempre que um defeito estiver impactando clientes ou quando você precisar adicionar pequenos ajustes que o desenvolvedor anterior não concluiu.',
      howItWorks: 'Analisamos os logs de erro, reproduzimos o comportamento falho em ambiente controlado, corrigimos a causa raiz e testamos a entrega.',
      deliverables: [
        'Diagnóstico da causa raiz do defeito com explicação clara',
        'Patch de correção aplicado e testado sem efeitos colaterais',
        'Relatório do que causava a falha e recomendação preventiva'
      ],
      requiredClientInfo: [
        'Passo a passo para reproduzir o erro ou prints/vídeos do problema',
        'Acesso ao ambiente onde o erro ocorre (logs ou staging)',
        'Qual o comportamento esperado versus o comportamento observado'
      ],
      whatsappMessage: 'Olá! Estou enfrentando erros/bugs no meu sistema ou site e preciso do apoio técnico da SWALI para investigar e corrigir.'
    },
    {
      id: 'otimizacao-desempenho',
      category: 'Performance',
      title: 'Desempenho e Otimização Web',
      headline: 'Carregamento instantâneo e pontuações saudáveis de Core Web Vitals.',
      shortDescription: 'Otimização de carregamento de scripts, redução de TTFB, compressão de mídia e eliminação de bloqueios de renderização.',
      problem: 'Visitantes que abandonam a página antes dela carregar, pontuações vermelhas no Google PageSpeed e perda de conversão por lentidão.',
      targetAudience: 'Sites institucionais, lojas virtuais e landing pages de tráfego pago onde cada segundo a menos representa mais contatos.',
      whenToHire: 'Se o tempo de carregamento ultrapassa 2,5 segundos no celular ou se a medição de LCP está prejudicando a experiência.',
      howItWorks: 'Identificamos o recurso causador do LCP, comprimimos ativos, otimizamos fontes, eliminamos CSS/JS não utilizado e configuramos cache inteligente.',
      deliverables: [
        'Redução mensurável no tempo de carregamento da primeira dobra (LCP)',
        'Eliminação de deslocamentos visuais durante a carga (CLS zero)',
        'Otimização de formatos de imagens (WebP/AVIF) e estratégia de fontes',
        'Relatório comparativo de antes e depois com métricas reais'
      ],
      requiredClientInfo: [
        'URL da página que apresenta lentidão',
        'Hospedagem atual (Vercel, Render, AWS, VPS ou hospedagem compartilhada)',
        'Acesso ao código-fonte para implementar as melhorias'
      ],
      whatsappMessage: 'Olá! Meu site está muito lento e preciso de uma otimização técnica de desempenho com a equipe da SWALI.'
    },
    {
      id: 'automacoes-integracoes',
      category: 'Eficiência Operacional',
      title: 'Automações e Integrações de APIs',
      headline: 'Conexão entre ferramentas e eliminação de tarefas manuais repetitivas.',
      shortDescription: 'Integração de sistemas via APIs, sincronização automática de dados, notificações em tempo real e fluxos de automação empresarial.',
      problem: 'Colaboradores copiando dados manualmente entre CRMs, planilhas e e-mails, gerando atrasos, erros de digitação e retrabalho.',
      targetAudience: 'Empresas que utilizam múltiplos softwares no dia a dia e precisam que eles se comuniquem automaticamente.',
      whenToHire: 'Quando o volume de dados manuais começa a exigir a contratação de pessoas apenas para alimentar planilhas e sistemas.',
      howItWorks: 'Mapeamos os gatilhos e ações necessários entre as ferramentas, implementamos webhooks e rotinas seguras com tratamento de falhas e logs.',
      deliverables: [
        'Fluxos de automação estáveis com validação e reprocessamento em caso de erro',
        'Conectores entre gateways de pagamento, CRMs e bancos de dados',
        'Painel de monitoramento de status das integrações',
        'Soluções com IA aplicada exclusivamente onde houver ganho operacional real'
      ],
      requiredClientInfo: [
        'Quais ferramentas precisam ser conectadas (ex: CRM, WhatsApp, ERP)',
        'Qual o evento de disparo e qual o resultado esperado',
        'Se as plataformas fornecem documentação de API ou chaves de acesso'
      ],
      whatsappMessage: 'Olá! Gostaria de automatizar tarefas e integrar sistemas na minha empresa com a SWALI.'
    },
    {
      id: 'consultoria-diagnostico',
      category: 'Direcionamento Técnico',
      title: 'Consultoria Técnica e Diagnóstico',
      headline: 'Para quem sabe que tem um problema técnico mas não sabe qual solução contratar.',
      shortDescription: 'Avaliação imparcial do cenário tecnológico da sua empresa, identificando gargalos, riscos e recomendando os próximos passos mais eficientes.',
      problem: 'Empresas sem liderança técnica interna que recebem orçamentos contraditórios de diferentes fornecedores e têm receio de gastar mal.',
      targetAudience: 'Diretores, gestores e empreendedores que precisam tomar decisões sobre software com segurança técnica.',
      whenToHire: 'Antes de iniciar um grande investimento em tecnologia ou quando um projeto contratado anteriormente está atrasado e sem rumo claro.',
      howItWorks: 'Realizamos reuniões de imersão técnica, analisamos as alternativas viáveis e entregamos um parecer objetivo com recomendações priorizadas.',
      deliverables: [
        'Documento de diagnóstico técnico com análise de viabilidade e riscos',
        'Recomendação clara sobre comprar pronto versus construir sob medida',
        'Especificação inicial de escopo para orientar contratações'
      ],
      requiredClientInfo: [
        'Qual o objetivo de negócio e o orçamento estimado que se pretende investir',
        'Qual o histórico de tentativas anteriores e principais receios'
      ],
      whatsappMessage: 'Olá! Preciso de um diagnóstico ou consultoria técnica para entender qual o melhor caminho para o projeto da minha empresa.'
    }
  ] as ServiceDetail[],

  // Produtos SaaS Próprios (em estágio avançado de desenvolvimento)
  proprietaryProducts: [
    {
      id: 'plataforma-repasses-financeiros',
      title: 'Plataforma de Gestão e Repasse de Pagamentos',
      category: 'Fintech & Liquidação',
      status: 'Em desenvolvimento',
      summary: 'Arquitetura projetada para automatizar o cálculo, retenção e repasse de comissões e pagamentos fracionados entre múltiplos prestadores, estabelecimentos e parceiros comerciais.',
      stageNotice: 'Projeto de produto próprio da SWALI em fase de homologação de arquitetura e segurança de dados.',
      businessProblem: 'Resolve a dor de negócios com múltiplos prestadores (salões, clínicas, marketplaces de serviços) que gastam dias todo mês fechando planilhas manuais de comissões e repasses.',
      architectureHighlights: [
        'Motor de conciliação com regras parametrizáveis de comissionamento',
        'Rastreabilidade total de transações e logs imutáveis para auditoria',
        'Estrutura preparada para integração via APIs com gateways bancários',
        'Painel de liquidação para conciliação financeira precisa'
      ],
      whatsappInquiry: 'Olá! Tenho interesse em acompanhar ou participar de testes do projeto da Plataforma de Repasse de Pagamentos da SWALI.'
    },
    {
      id: 'plataforma-presenca-chamadas',
      title: 'Plataforma de Gestão de Presença e Chamadas',
      category: 'Operação em Tempo Real & Filas',
      status: 'Em desenvolvimento',
      summary: 'Solução centralizada para coordenação de filas de atendimento, verificação de presença no local e chamada visual e sonora de usuários em múltiplos pontos de atendimento.',
      stageNotice: 'Projeto de produto próprio da SWALI em fase de testes operacionais e validação de fluxo.',
      businessProblem: 'Elimina aglomerações e desorganização física em recepções de clínicas, consultórios, cartórios e centros de atendimento ao público.',
      architectureHighlights: [
        'Sincronização em tempo real de filas sem necessidade de recarregar páginas',
        'Interface responsiva para totens de recepção, telas de chamada e balcões',
        'Priorização de atendimento conforme normas operacionais e regulatórias',
        'Métricas precisas de tempo de espera e velocidade de atendimento'
      ],
      whatsappInquiry: 'Olá! Tenho interesse em acompanhar ou participar de testes do projeto da Plataforma de Gestão de Presença e Chamadas da SWALI.'
    }
  ] as ProprietaryProduct[],

  // Perguntas Frequentes (FAQ real e orientada a dúvidas de clientes)
  faq: [
    {
      category: 'Contratação & Custos',
      question: 'Quanto custa desenvolver um site ou sistema sob medida?',
      answer: 'O investimento depende diretamente do escopo, da complexidade das regras de negócio e das integrações necessárias. Um site institucional enxuto tem requisitos muito diferentes de uma aplicação web com múltiplos perfis de acesso e APIs bancárias. Por isso, na SWALI realizamos um diagnóstico inicial detalhado e entregamos uma proposta com escopo fechado, cronograma e valor transparente, sem custos ocultos.'
    },
    {
      category: 'Qualidade de Código',
      question: 'Quando vale a pena refatorar um código em vez de reescrevê-lo do zero?',
      answer: 'Reescrever tudo do zero quase sempre é uma ilusão que consome muito tempo e reintroduz bugs que já haviam sido corrigidos no sistema antigo. A refatoração gradual vale a pena quando o software já entrega valor e atende aos clientes, mas tornou-se difícil de manter e evoluir. A SWALI preserva o que funciona e reestrutura módulos críticos de forma incremental e segura.'
    },
    {
      category: 'Diagnóstico & Desempenho',
      question: 'Como saber se o site da minha empresa precisa de uma revisão técnica?',
      answer: 'Os sinais mais claros são: tempo de carregamento superior a 2,5 segundos no celular, notas vermelhas em ferramentas de desempenho, layout quebrado em smartphones, formulários que apresentam falhas de envio e ausência de contato comercial orgânico. Se você suspeita que o site afasta clientes em vez de conquistá-los, uma auditoria técnica apontará com exatidão os pontos a corrigir.'
    },
    {
      category: 'Sistemas Antigos',
      question: 'É possível modernizar um sistema legado sem paralisar a operação?',
      answer: 'Sim, e essa é a forma recomendada de atuar. Desenvolvemos estratégias de migração em fases (como o padrão Strangler), onde novos módulos ou interfaces modernas assumem partes da operação gradativamente, comunicando-se com o banco de dados e as rotinas existentes sem exigir um corte abrupto no negócio.'
    },
    {
      category: 'Auditoria de Sites',
      question: 'Como funciona a auditoria técnica de site da SWALI?',
      answer: 'Nossa auditoria analisa quatro eixos: velocidade de carregamento (Core Web Vitals como LCP, CLS e INP), usabilidade e responsividade em múltiplos tamanhos de tela, SEO técnico (estruturação de tags, metadados e indexação) e código. O resultado é um relatório executivo com diagnóstico dos problemas e sugestões práticas de correção por ordem de prioridade.'
    },
    {
      category: 'Sistemas Próprios',
      question: 'Quando devo contratar desenvolvimento de software sob medida em vez de assinar um pronto?',
      answer: 'Assinar um software de prateleira faz sentido quando sua empresa segue processos genéricos e padronizados. Quando o seu modo de operar é o seu diferencial competitivo, ou quando os softwares do mercado cobram mensalidades caras por recursos que você não usa enquanto deixam de atender sua regra essencial, o software sob medida se torna o investimento mais eficiente e rentável a médio e longo prazo.'
    },
    {
      category: 'Início & Avaliação',
      question: 'Como funciona para solicitar uma avaliação técnica com a SWALI?',
      answer: 'Basta preencher o formulário de proposta no site ou iniciar uma conversa diretamente pelo WhatsApp comercial. Você nos explica o que precisa construir ou qual problema seu sistema atual apresenta. Nossa equipe técnica analisa o contexto e retorna em até 1 dia útil com uma estimativa de viabilidade e os próximos passos.'
    }
  ] as FAQItem[],

  // Metodologia em 4 etapas
  workProcess: [
    {
      step: '01',
      title: 'Diagnóstico e Entendimento',
      description: 'Mapeamos o problema técnico real, o fluxo de operação da sua equipe e os objetivos comerciais da contratação.'
    },
    {
      step: '02',
      title: 'Especificação e Proposta Técnica',
      description: 'Apresentamos proposta com escopo bem delimitado, marcos de entrega claros e termos transparentes de investimento.'
    },
    {
      step: '03',
      title: 'Engenharia e Validação Contínua',
      description: 'Construção ou refatoração com código limpo, testes de integridade e alinhamentos frequentes com você.'
    },
    {
      step: '04',
      title: 'Implantação e Sustentação',
      description: 'Publicação em produção com monitoramento, orientações para a equipe e garantia de suporte conforme o contrato.'
    }
  ],
  // Aplicações práticas por segmento
  segmentApplications: [
    {
      id: 'clinicas-consultorios',
      segment: 'Clínicas e Saúde',
      headline: 'Agendamento sincronizado, prontuário seguro e aviso automático de consultas.',
      currentPain: 'Altas taxas de faltas de pacientes, agenda fragmentada no WhatsApp e planilhas com dados sensíveis sem conformidade.',
      solutionArchitecture: 'Sistema web seguro com confirmação ativa via WhatsApp, prontuário digital com controle de acesso e agenda centralizada.',
      keyFeatures: [
        'Confirmação automática de consultas via WhatsApp',
        'Prontuário com permissões rigorosas de acesso',
        'Histórico unificado de atendimentos e pagamentos',
        'Acesso seguro para médicos e recepcionistas'
      ],
      whatsappMessage: 'Olá! Gostaria de uma solução sob medida para minha clínica ou consultório.'
    },
    {
      id: 'barbearias-saloes',
      segment: 'Beleza e Estética',
      headline: 'Agendamento online 24h e divisão automatizada de comissões por profissional.',
      currentPain: 'Perda de tempo agendando clientes manualmente no WhatsApp e dias perdidos calculando comissões e repasses.',
      solutionArchitecture: 'Portal de autoatendimento para clientes escolherem profissional e horário, com painel gerencial de comissões e faturamento em tempo real.',
      keyFeatures: [
        'Agendamento online direto pelo link da bio ou site',
        'Cálculo e divisão automática de comissões por serviço',
        'Bloqueio inteligente de horários de folga e pausas',
        'Relatório diário e mensal de repasses'
      ],
      whatsappMessage: 'Olá! Gostaria de um sistema ou site com agendamento e controle de comissões para meu salão/barbearia.'
    },
    {
      id: 'comercio-servicos',
      segment: 'Comércio e Serviços B2B',
      headline: 'Gestão de ordens de serviço, orçamentos rápidos e catálogo online integrado.',
      currentPain: 'Perda de orçamentos por demora no retorno e desencontro de informações entre vendas e execução.',
      solutionArchitecture: 'Fluxo digital de ponta a ponta: do pedido de orçamento à emissão de ordem de serviço e acompanhamento de status.',
      keyFeatures: [
        'Painel kanban de propostas e ordens de serviço',
        'Geração rápida de orçamentos em PDF com assinatura digital',
        'Acompanhamento do status do serviço pelo cliente',
        'Controle financeiro de recebimentos e prazos'
      ],
      whatsappMessage: 'Olá! Gostaria de otimizar a operação e geração de orçamentos da minha empresa de serviços.'
    }
  ]
};

/**
 * Utilitário para gerar link do WhatsApp comercial da SWALI com mensagem pré-formatada
 */
export function buildSwaliWhatsAppLink(customMessage?: string): string {
  const number = SWALI_CONFIG.contacts.whatsappRaw;
  const message = customMessage || `Olá! Vim através do site da ${SWALI_CONFIG.brandName} e gostaria de conversar sobre um projeto técnico para minha empresa.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// Aliases de compatibilidade para componentes institucionais
export const COMPANY_CONFIG = SWALI_CONFIG;
export const buildWhatsAppLink = buildSwaliWhatsAppLink;
