import React, { useState } from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface ContactViewProps {
  initialServiceId?: string;
  onBackToHome: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ initialServiceId, onBackToHome }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contactInfo, setContactInfo] = useState(''); // Email or WhatsApp
  const [serviceType, setServiceType] = useState(initialServiceId || 'sistemas-personalizados');
  const [technology, setTechnology] = useState('');
  const [systemUrl, setSystemUrl] = useState('');
  const [urgency, setUrgency] = useState<'urgente' | 'moderado' | 'planejamento'>('moderado');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [apiStatus, setApiStatus] = useState<'success' | 'server_unconfigured' | 'error' | null>(null);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) {
      newErrors.name = 'Por favor, informe seu nome completo.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'O nome deve ter pelo menos 2 caracteres.';
    }

    if (!contactInfo.trim()) {
      newErrors.contactInfo = 'Informe um e-mail ou WhatsApp válido para retorno.';
    } else if (contactInfo.trim().length < 6) {
      newErrors.contactInfo = 'Contato muito curto. Digite seu e-mail ou WhatsApp com DDD.';
    }

    if (!description.trim()) {
      newErrors.description = 'Descreva resumidamente o que sua empresa precisa.';
    } else if (description.trim().length < 15) {
      newErrors.description = 'Por favor, forneça mais detalhes sobre o projeto ou problema (mínimo 15 caracteres).';
    }

    if (!consent) {
      newErrors.consent = 'É necessário concordar com o contato para enviar.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getServiceLabel = (id: string) => {
    const found = SWALI_CONFIG.services.find((s) => s.id === id);
    return found ? found.title : id;
  };

  // Map service ID to valid backend enum literal
  const mapSolutionTypeForBackend = (id: string): string => {
    switch (id) {
      case 'desenvolvimento-sites':
      case 'auditoria-revisao-sites':
      case 'otimizacao-desempenho':
        return 'sites-presenca';
      case 'sistemas-personalizados':
      case 'refatoracao-codigo':
      case 'modernizacao-legados':
      case 'correcao-bugs-manutencao':
        return 'sistemas-sob-medida';
      case 'automacoes-integracoes':
        return 'ia-automacao';
      default:
        return 'outro';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setApiStatus(null);

    const detailedDescription = [
      description.trim(),
      technology.trim() ? `\nTecnologias utilizadas: ${technology.trim()}` : '',
      systemUrl.trim() ? `\nURL do site/sistema: ${systemUrl.trim()}` : '',
    ].join('');

    const payload = {
      name: name.trim(),
      company: company.trim() || 'Não informada',
      contactInfo: contactInfo.trim(),
      solutionType: mapSolutionTypeForBackend(serviceType),
      urgency,
      description: detailedDescription,
      consent: true,
      date: new Date().toLocaleString('pt-BR'),
      rawServiceId: serviceType,
    };

    const userConfiguredUrl = (
      import.meta.env.VITE_API_BASE_URL ||
      import.meta.env.VITE_API_URL ||
      ''
    ).replace(/\/+$/, '');

    // Lista de endpoints candidatos mantendo as variáveis do usuário e fallback ativo garantido
    const primaryCandidate = userConfiguredUrl || 'https://api-orcamentos01-10-26.onrender.com';
    const candidateUrls = Array.from(new Set([
      `${primaryCandidate}/api/contact`,
      'https://api-orcamentos01-10-26.onrender.com/api/contact',
      'https://amaru-leads-api-junior-2026-f84c9e.onrender.com/api/contact'
    ]));

    try {
      let finalStatus: 'success' | 'server_unconfigured' | 'error' = 'error';

      for (const targetUrl of candidateUrls) {
        try {
          const response = await fetch(targetUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: payload.name,
              company: payload.company,
              contactInfo: payload.contactInfo,
              solutionType: payload.solutionType,
              urgency: payload.urgency,
              description: payload.description,
              consent: true,
            }),
          });

          if (response.status === 201) {
            finalStatus = 'success';
            break;
          } else if (response.status === 503) {
            finalStatus = 'server_unconfigured';
            // Se o servidor retornar 503 (sem credenciais), tenta o próximo endpoint candidato
            continue;
          } else {
            finalStatus = 'error';
          }
        } catch {
          // Em caso de falha de conexão ou CORS na URL antiga, tenta a próxima
          continue;
        }
      }

      setApiStatus(finalStatus);
    } catch {
      setApiStatus('error');
    } finally {
      setSubmittedData(payload);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const buildSubmittedWhatsAppText = () => {
    if (!submittedData) return '';
    return `*Solicitação de Proposta — SWALI Tecnologia*
*Nome:* ${submittedData.name}
*Empresa:* ${submittedData.company}
*Contato:* ${submittedData.contactInfo}
*Serviço:* ${getServiceLabel(submittedData.rawServiceId || serviceType)}
*Urgência:* ${submittedData.urgency === 'urgente' ? 'Imediato' : submittedData.urgency === 'moderado' ? 'Próximos 30-60 dias' : 'Planejamento futuro'}
*Descrição do Projeto / Problema:*
${submittedData.description}`;
  };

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

        {/* Page Header */}
        <div className="mb-10">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
            Canal Direto de Atendimento
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F7F3EB] tracking-tight">
            Conversar sobre seu projeto com a SWALI
          </h1>
          <p className="mt-3 text-[#F7F3EB]/70 text-sm sm:text-base leading-relaxed">
            Preencha os dados abaixo com as informações do seu projeto ou problema técnico. Nossa equipe de engenharia analisa os requisitos e retorna em até 1 dia útil.
          </p>
        </div>

        {/* Direct Channels Quick Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <a
            href={buildSwaliWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-[#29272E] border border-[#3D3A44] hover:border-[#FF6B35]/60 rounded-xl flex items-center justify-between group transition-colors shadow-md"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#FF6B35] font-bold block">WHATSAPP COMERCIAL</span>
              <span className="text-sm font-bold text-[#F7F3EB] group-hover:text-[#FF6B35] transition-colors">
                {SWALI_CONFIG.contacts.whatsappFormatted}
              </span>
              <span className="text-xs text-[#F7F3EB]/60 block">Atendimento rápido com desenvolvedores</span>
            </div>
            <div className="w-8 h-8 rounded bg-[#211A2C] flex items-center justify-center text-[#FF6B35]">
              →
            </div>
          </a>

          <a
            href={`mailto:${SWALI_CONFIG.contacts.primaryEmail}?subject=Contato%20via%20Site%20-%20SWALI`}
            className="p-5 bg-[#29272E] border border-[#3D3A44] hover:border-[#B7A5FF]/60 rounded-xl flex items-center justify-between group transition-colors shadow-md"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#B7A5FF] font-bold block">E-MAIL COMERCIAL</span>
              <span className="text-sm font-bold text-[#F7F3EB] group-hover:text-[#B7A5FF] transition-colors">
                {SWALI_CONFIG.contacts.primaryEmail}
              </span>
              <span className="text-xs text-[#F7F3EB]/60 block">Envio formal de propostas e escopos</span>
            </div>
            <div className="w-8 h-8 rounded bg-[#211A2C] flex items-center justify-center text-[#B7A5FF]">
              →
            </div>
          </a>
        </div>

        {/* Form Container */}
        <div className="bg-[#29272E] border border-[#3D3A44] rounded-2xl p-6 sm:p-10 shadow-2xl">
          
          {isSubmitted ? (
            /* Success Feedback State */
            <div className="text-center py-8 space-y-6">
              <div className="w-14 h-14 rounded-full bg-[#FF6B35]/20 border border-[#FF6B35]/40 text-[#FF6B35] mx-auto flex items-center justify-center text-2xl font-bold">
                ✓
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#F7F3EB]">
                  {apiStatus === 'success'
                    ? 'Solicitação Enviada com Sucesso!'
                    : 'Dados da Proposta Registrados!'}
                </h3>
                
                {apiStatus === 'server_unconfigured' ? (
                  <div className="p-4 bg-[#211A2C] border border-amber-800/60 rounded-lg text-xs text-amber-200 max-w-lg mx-auto text-left space-y-1">
                    <p className="font-semibold text-[#FF6B35]">Aviso de Configuração do Servidor:</p>
                    <p className="text-amber-200/90 leading-relaxed">
                      Seu pedido foi registrado! O envio de e-mails no servidor ainda aguarda ativação de chave. Para atendimento imediato, envie o resumo formatado abaixo diretamente pelo WhatsApp da SWALI.
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-[#F7F3EB]/80 max-w-lg mx-auto">
                    Recebemos seus dados e iniciaremos a análise técnica. Retornaremos pelo contato informado ({submittedData?.contactInfo}) em até 1 dia útil.
                  </p>
                )}
              </div>

              {/* Functional WhatsApp Bridge Button */}
              <div className="p-6 bg-[#211A2C] rounded-xl border border-[#3D3A44] max-w-lg mx-auto text-left space-y-3 shadow-inner">
                <div className="text-xs font-semibold text-[#F7F3EB]/90">
                  Quer acelerar a resposta? Envie o resumo agora mesmo para o WhatsApp da SWALI:
                </div>
                <a
                  href={buildSwaliWhatsAppLink(buildSubmittedWhatsAppText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] rounded-lg transition-colors whitespace-nowrap shadow-md shadow-[#FF6B35]/25"
                >
                  <span>Enviar Resumo para o WhatsApp da SWALI</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setName('');
                    setCompany('');
                    setContactInfo('');
                    setDescription('');
                    setTechnology('');
                    setSystemUrl('');
                  }}
                  className="text-xs text-[#F7F3EB]/60 hover:text-[#F7F3EB] underline"
                >
                  Enviar outra mensagem
                </button>
              </div>
            </div>
          ) : (
            /* Contact Form */
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Nome */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-semibold text-[#F7F3EB]">
                    Seu nome completo <span className="text-[#FF6B35]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    aria-required="true"
                    aria-label="Seu nome completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Carlos Andrade"
                    className="w-full px-3.5 py-2.5 bg-[#211A2C] border border-[#3D3A44] rounded-lg text-sm text-[#F7F3EB] placeholder-[#F7F3EB]/40 focus:border-[#FF6B35] focus:outline-none"
                  />
                  {errors.name && (
                    <span className="text-[11px] text-red-400 block">{errors.name}</span>
                  )}
                </div>

                {/* Empresa */}
                <div className="space-y-1.5">
                  <label htmlFor="company" className="block text-xs font-semibold text-[#F7F3EB]">
                    Nome da empresa <span className="text-[#F7F3EB]/50 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    aria-label="Nome da empresa"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ex: Minha Empresa Ltda"
                    className="w-full px-3.5 py-2.5 bg-[#211A2C] border border-[#3D3A44] rounded-lg text-sm text-[#F7F3EB] placeholder-[#F7F3EB]/40 focus:border-[#FF6B35] focus:outline-none"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* E-mail ou WhatsApp */}
                <div className="space-y-1.5">
                  <label htmlFor="contactInfo" className="block text-xs font-semibold text-[#F7F3EB]">
                    E-mail ou WhatsApp para contato <span className="text-[#FF6B35]">*</span>
                  </label>
                  <input
                    id="contactInfo"
                    name="contactInfo"
                    type="text"
                    autoComplete="email tel"
                    aria-required="true"
                    aria-label="E-mail ou WhatsApp para contato"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Ex: (11) 93900-6541 ou seu@email.com"
                    className="w-full px-3.5 py-2.5 bg-[#211A2C] border border-[#3D3A44] rounded-lg text-sm text-[#F7F3EB] placeholder-[#F7F3EB]/40 focus:border-[#FF6B35] focus:outline-none"
                  />
                  {errors.contactInfo && (
                    <span className="text-[11px] text-red-400 block">{errors.contactInfo}</span>
                  )}
                </div>

                {/* Serviço Desejado */}
                <div className="space-y-1.5">
                  <label htmlFor="serviceType" className="block text-xs font-semibold text-[#F7F3EB]">
                    Serviço desejado <span className="text-[#FF6B35]">*</span>
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    aria-required="true"
                    aria-label="Serviço desejado"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#211A2C] border border-[#3D3A44] rounded-lg text-sm text-[#F7F3EB] focus:border-[#FF6B35] focus:outline-none"
                  >
                    {SWALI_CONFIG.services.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="outro">Outra Necessidade / Projeto Personalizado</option>
                  </select>
                </div>

              </div>

              {/* Tecnologias & URL do Sistema */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="technology" className="block text-xs font-semibold text-[#F7F3EB]">
                    Tecnologias do projeto <span className="text-[#F7F3EB]/50 font-normal">(se conhecidas)</span>
                  </label>
                  <input
                    id="technology"
                    name="technology"
                    type="text"
                    autoComplete="off"
                    aria-label="Tecnologias do projeto"
                    value={technology}
                    onChange={(e) => setTechnology(e.target.value)}
                    placeholder="Ex: React, Node.js, Python, PHP, PostgreSQL..."
                    className="w-full px-3.5 py-2.5 bg-[#211A2C] border border-[#3D3A44] rounded-lg text-sm text-[#F7F3EB] placeholder-[#F7F3EB]/40 focus:border-[#FF6B35] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="systemUrl" className="block text-xs font-semibold text-[#F7F3EB]">
                    URL do site ou sistema atual <span className="text-[#F7F3EB]/50 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="systemUrl"
                    name="systemUrl"
                    type="url"
                    autoComplete="url"
                    aria-label="URL do site ou sistema atual"
                    value={systemUrl}
                    onChange={(e) => setSystemUrl(e.target.value)}
                    placeholder="Ex: https://meusite.com.br"
                    className="w-full px-3.5 py-2.5 bg-[#211A2C] border border-[#3D3A44] rounded-lg text-sm text-[#F7F3EB] placeholder-[#F7F3EB]/40 focus:border-[#FF6B35] focus:outline-none"
                  />
                </div>
              </div>

              {/* Urgência / Prazo */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#F7F3EB]">
                  Previsão ou urgência de início
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'urgente', label: 'Imediato (este mês)' },
                    { id: 'moderado', label: 'Próximos 30-60 dias' },
                    { id: 'planejamento', label: 'Planejamento futuro' },
                  ].map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setUrgency(p.id as any)}
                      className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors ${
                        urgency === p.id
                          ? 'border-[#FF6B35] bg-[#FF6B35]/20 text-[#FF6B35] font-semibold'
                          : 'border-[#3D3A44] bg-[#211A2C] text-[#F7F3EB]/70 hover:border-[#3D3A44]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Descrição do Projeto */}
              <div className="space-y-1.5">
                <label htmlFor="description" className="block text-xs font-semibold text-[#F7F3EB]">
                  Descrição do projeto ou gargalo atual <span className="text-[#FF6B35]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  autoComplete="off"
                  aria-required="true"
                  aria-label="Descrição do projeto ou gargalo atual"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Conte um pouco sobre como sua empresa opera hoje, o que precisa ser construído, refatorado ou corrigido..."
                  className="w-full px-3.5 py-2.5 bg-[#211A2C] border border-[#3D3A44] rounded-lg text-sm text-[#F7F3EB] placeholder-[#F7F3EB]/40 focus:border-[#FF6B35] focus:outline-none"
                />
                {errors.description && (
                  <span className="text-[11px] text-red-400 block">{errors.description}</span>
                )}
              </div>

              {/* Consentimento */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer text-xs text-[#F7F3EB]/70">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-[#3D3A44] text-[#FF6B35] focus:ring-[#FF6B35]"
                  />
                  <span>
                    Concordo em receber contato da equipe técnica da SWALI para envio da avaliação e esclarecimento de dúvidas sobre este projeto.
                  </span>
                </label>
                {errors.consent && (
                  <span className="text-[11px] text-red-400 block mt-1">{errors.consent}</span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] active:bg-[#d44e1d] rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap shadow-lg shadow-[#FF6B35]/25"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      <span>Enviando solicitação...</span>
                    </>
                  ) : (
                    <span>Enviar Solicitação de Avaliação</span>
                  )}
                </button>

                <span className="text-xs text-[#F7F3EB]/60 text-center sm:text-right font-mono">
                  Retorno técnico em até 1 dia útil
                </span>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
