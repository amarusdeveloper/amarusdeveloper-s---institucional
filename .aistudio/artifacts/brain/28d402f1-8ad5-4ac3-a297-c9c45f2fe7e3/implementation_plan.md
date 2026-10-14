# Amaru Tecnologia — Plataforma Institucional e Comercial

Construção do site institucional e comercial da Amaru Tecnologia, projetado para transmitir autoridade técnica, clareza empresarial e gerar oportunidades comerciais qualificadas com foco em WhatsApp prioritário e formulário inteligente de orçamentos.

### User Review & Critical Decisions

> [!IMPORTANT]
> As decisões estratégicas foram alinhadas e confirmadas na Fase 1:
> - **Identidade de Marca**: Consolidada como **Amaru Tecnologia** — transmite amplitude institucional para serviços sob medida e sustentação a produtos SaaS próprios.
> - **Direção Visual e Paleta**: Base sólida em grafite profundo (`#0F172A` / `#0A0E17`), cinzas estruturais e off-white refinado (`#F8FAFC`), com acentos cirúrgicos em **Azul Cobalto Profundo** (`#1D4ED8` / `#2563EB`) e aço escovado. Zero verde na identidade principal.
> - **Estratégia de Conversão**: WhatsApp comercial prioritário com mensagens de entrada personalizadas por contexto e serviço, apoiado por formulário inteligente de captação e especificação de projetos.

---

### 1. Overview & Core Concept

- **O que a solução entrega**: Uma presença digital de nível internacional para a Amaru Tecnologia, combinando apresentação institucional com foco comercial implacável. Permite que gestores e empreendedores identifiquem com rapidez seus gargalos operacionais e contratem as soluções da Amaru.
- **Público-Alvo**:
  - Clínicas, consultórios e centros de saúde que necessitam de organização de fluxos e agendamento.
  - Barbearias, salões e prestadores de serviços com alta demanda de agendamento e atendimento.
  - Empresas de comércio e serviços que precisam de presença digital profissional e catálogos.
  - Pequenas e médias empresas (PMEs) que buscam automação de rotinas repetitivas, integração de sistemas e desenvolvimento sob medida.
- **Proposta de Valor Central**: "Engenharia de software e inteligência digital aplicada a resultados reais de negócio — sem jargões vazios, com arquitetura robusta e entrega confiável."

---

### 2. User Experience & Visual Design

#### Fluxos Principais do Usuário
1. **Descoberta & Reconhecimento da Dor (Hero & Problemas Reais)**:
   - O visitante é impactado por uma mensagem clara e direta (sem chavões de "inovação disruptiva").
   - Identifica imediatamente sintomas operacionais reais: processos manuais em planilhas frágeis, atendimento desorganizado, ausência de presença digital moderna e perda de tempo com tarefas repetitivas.
2. **Exploração por Capacidades ou Segmento**:
   - Quatro frentes centrais detalhadas com linguagem comercial precisa (Sites & Presença Digital, Sistemas Sob Medida, Automação & IA Aplicada, Atendimento & Gestão Operacional).
   - Demonstração de aplicações práticas por segmento (Saúde/Clínicas, Beleza/Estética, Comércio & Serviços, PMEs) com indicação expressa de que são exemplos de soluções sob medida.
3. **Visão de Produtos Próprios (SaaS em Desenvolvimento)**:
   - Apresentação honesta e refinada dos dois produtos SaaS internos: *Plataforma de Gestão e Repasse de Pagamentos* e *Plataforma de Gestão de Presença e Chamadas*, sinalizados claramente com o rótulo "Em desenvolvimento / Projeto Interno", destacando a capacidade técnica da Amaru.
4. **Metodologia de Entrega Transparente**:
   - 4 etapas claras: 01. Diagnóstico e Entendimento → 02. Especificação e Proposta Técnica → 03. Engenharia e Validação Contínua → 04. Implantação e Sustentação.
5. **Conversão de Alta Resolução**:
   - Botão e CTAs seccionais para WhatsApp comercial que já abrem com texto preenchido de acordo com a área de interesse (`Olá! Gostaria de uma proposta para Sistemas Sob Medida...`).
   - Formulário comercial de especificação com validação em tempo real e geração de resumo direto para envio via WhatsApp ou registro.

#### Identidade Visual & Diretrizes Anti-Slop (Conforme Constituição de Design)
- **Zero-Pill Discipline**: Metadados (segmentos, categorias, prazos médios) são exibidos como texto puro limpo com separadores tipográficos discretos (`·` ou `/`), sem caixas de pílula flutuantes ou tags coloridas empilhadas.
- **Top Bar Contract**: Barra superior estrita de 3 zonas (`gap-8`):
  - *Zona 1 (Marca)*: Wordmark tipográfico único e limpo `Amaru Tecnologia`.
  - *Zona 2 (Navegação)*: 4 links essenciais de linha única (`Soluções`, `Segmentos`, `Produtos SaaS`, `Sobre Nós`).
  - *Zona 3 (Ação Principal)*: Botão único de alto contraste (`Solicitar Proposta`).
- **Paleta de Cores (Regra 60-30-10)**:
  - `60% Neutro Dominante`: Superfícies off-white/light slate para áreas claras com seções de contraste em grafite escuro carbono (`#0B0F17`) para transmitir peso tecnológico.
  - `30% Superfícies Estruturais`: Bordas ultrafinas hairline (`rgba(0,0,0,0.08)` e `rgba(255,255,255,0.1)`), cartões sólidos com elevação única e tipografia em tons de chumbo/aço.
  - `10% Acento Concentrado`: Azul Cobalto Profundo (`#1E40AF` / `#2563EB`) reservado com rigor para gatilhos de conversão e foco ativo.
- **Tipografia**:
  - Títulos e Display: `Plus Jakarta Sans`, com `tracking-tight` e equilíbrio de quebra (`text-wrap: balance`).
  - Corpo e Prosa: `DM Sans` / `Plus Jakarta Sans` em 15–16px, medida de 65–75 caracteres por linha para leitura agradável.
  - Dados e Indicadores Técnicos: Numerais tabulares alinhados (`tabular-nums`).

---

### 3. Key Product Decisions & Trade-Offs

- **Decisão 1: Configuração Centralizada de Marca e Contatos (`src/config/company.ts`)**
  - *Abordagem*: Isolar nome da empresa, slogans, telefone/WhatsApp, e-mail comercial, redes e status de produtos em um único arquivo de configuração tipado.
  - *Por quê*: Permite ao cliente ou à equipe alterar dados de contato, domínios e parâmetros de mensagem sem tocar em arquivos de visualização.
- **Decisão 2: Tratamento Ético e Transparente dos Produtos SaaS**
  - *Abordagem*: Exibir a plataforma de repasses financeiros e a plataforma de gestão de presença como "Projetos de Produto Próprios — Em Desenvolvimento", destacando a arquitetura e a proposta de valor sem criar telas falsas de dashboards genéricos ou métricas inventadas.
  - *Por quê*: Cumpre estritamente os requisitos do brief, demonstrando domínio técnico e credibilidade corporativa.
- **Decisão 3: Conversão Dual (WhatsApp Inteligente + Formulário com Fallback)**
  - *Abordagem*: O WhatsApp comercial é a conversão mais ágil do mercado brasileiro. O formulário valida campos essenciais (nome, empresa, e-mail/WhatsApp, tipo de solução, descrição) e, além de registrar localmente / simular envio com feedback completo de sucesso/erro, gera instantaneamente um botão "Enviar Resumo para o WhatsApp da Amaru".
  - *Por quê*: Garante que nenhum lead seja perdido, mesmo em ambientes estáticos ou sem servidor de e-mail pré-configurado.
- **Decisão 4: Estrutura Multipage/View Coesa com Navegação Fluida**
  - *Abordagem*: Navegação com visualização rápida das páginas principais (Início, Soluções & Serviços Detalhados, Sobre a Empresa, Contato & Proposta) usando estado reativo limpo e URLs semânticas via histórico.
  - *Por quê*: Permite tanto a navegação contínua na landing page quanto páginas focadas e compartilháveis para campanhas comerciais.

---

### 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────────────────────┐
│                         AMARU TECNOLOGIA CORE                          │
│                                                                        │
│  ┌───────────────────────┐          ┌───────────────────────────────┐  │
│  │   Company Config      │ ───────> │     Navigation & Header       │  │
│  │ (src/config/company.ts)│          │   (3-Zone Contract: 1-line)   │  │
│  └───────────────────────┘          └───────────────────────────────┘  │
│             │                                       │                  │
│             ▼                                       ▼                  │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                          View Router                             │  │
│  │  [ Home / Início ]  [ Serviços Detalhados ]  [ Sobre ]  [ Contato ]  │
│  └──────────────────────────────────────────────────────────────────┘  │
│             │                      │                     │             │
│             ▼                      ▼                     ▼             │
│  ┌─────────────────────┐ ┌────────────────────┐ ┌────────────────────┐ │
│  │  Hero & Dores       │ │  Bento Serviços &  │ │  Produtos SaaS     │ │
│  │  (Value Proposition)│ │  Aplicações PME    │ │  (Em Desenv.)      │ │
│  └─────────────────────┘ └────────────────────┘ └────────────────────┘ │
│             │                      │                     │             │
│             └──────────────────────┼─────────────────────┘             │
│                                    ▼                                   │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                Conversion Engine & Lead Capture                  │  │
│  │  • WhatsApp Message Encoder (Dynamic Service & Problem context)  │  │
│  │  • Interactive Proposal Form (Client Validation + Toast/Feedback)│  │
│  │  • Real-time WhatsApp Bridge fallback                            │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

#### Estrutura de Componentes
1. `src/config/company.ts`: Dados institucionais, rotas, textos padronizados, contatos e catálogo de serviços.
2. `src/components/Header.tsx`: Top bar estrita (Zona 1 Marca, Zona 2 Links, Zona 3 CTA Proposta) + drawer mobile acessível.
3. `src/components/Hero.tsx`: Chamada executiva, composição com elemento gráfico técnico de malha estrutural e CTAs direcionados.
4. `src/components/ProblemSection.tsx`: Diagnóstico de dores reais em operações empresariais brasileiras.
5. `src/components/ServicesBento.tsx`: 4 frentes de atuação com escopo concreto, público e botão de especificação.
6. `src/components/SegmentSolutions.tsx`: Demonstração prática de casos de uso (Saúde, Barbearias/Beleza, Comércio, PMEs).
7. `src/components/SaaSProducts.tsx`: Apresentação honesta dos 2 produtos SaaS em desenvolvimento.
8. `src/components/WorkProcess.tsx`: Fluxo de contratação em 4 etapas objetivas.
9. `src/components/ContactView.tsx`: Formulário completo com validação de campos, estados de envio e ponte WhatsApp.
10. `src/components/ServicesDetailView.tsx`: Página dedicada com aprofundamento técnico de escopos e entregáveis.
11. `src/components/AboutView.tsx`: Posicionamento autêntico da Amaru, rigor técnico e compromisso de entrega.
12. `src/components/Footer.tsx`: Encerramento corporativo com espelho de navegação e dados de contato.

#### Ativos Visuais via `generate_image` (Fase 1 de Ativos)
Para enriquecer a presença visual de forma autoral (sem recorrer a bancos externos frágeis como Unsplash):
- `hero_architecture_tech`: Representação visual conceitual de infraestrutura de software e arquitetura de sistemas corporativos em perspectiva clean.
- `saas_financial_infrastructure`: Visual conceitual de fluxos de liquidação e repasse financeiro seguro.
- `saas_presence_queue_engine`: Visual conceitual de organização de presença, filas e fluxos de atendimento em tempo real.

---

### 5. Verification & Acceptance Criteria
- [x] Zero erros de compilação TypeScript (`npm run build` ou `compile_applet`).
- [x] Conformidade com a Constituição de Frontend Design (Anti-Slop, Zero-Pill, Top Bar Contract).
- [x] Total ausência de claims falsos, clientes fictícios, números inventados ou dashboards simulados.
- [x] Responsividade testada em 375px (mobile), 768px (tablet) e 1440px (desktop).
- [x] Links de WhatsApp testados com formatação de mensagem contextualizada.
- [x] Metadados e SEO devidamente sincronizados em `index.html` e `metadata.json`.
