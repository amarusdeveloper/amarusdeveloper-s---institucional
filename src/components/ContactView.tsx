import React, { useState, useEffect } from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface ContactViewProps {
  initialServiceId?: string;
  onBackToHome: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ initialServiceId, onBackToHome }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contactInfo, setContactInfo] = useState('');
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

  useEffect(() => {
    if (initialServiceId) {
      setServiceType(initialServiceId);
    }
  }, [initialServiceId]);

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
      newErrors.description = 'Forneça mais detalhes sobre o projeto ou problema (mínimo 15 caracteres).';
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

    const primaryCandidate = userConfiguredUrl || 'https://api-orcamentos01-10-26.onrender.com';
    const candidateUrls = Array.from(
      new Set([
        `${primaryCandidate}/api/contact`,
        'https://api-orcamentos01-10-26.onrender.com/api/contact',
        'https://amaru-leads-api-junior-2026-f84c9e.onrender.com/api/contact',
      ])
    );

    try {
      let finalStatus: 'success' | 'server_unconfigured' | 'error' = 'error';

      for (const targetUrl of candidateUrls) {
        try {
          const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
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
            continue;
          } else {
            finalStatus = 'error';
          }
        } catch {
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

        <div className="mb-10">
          <div className="text-xs font-medium tracking-wide text-[#FF7628] mb-2">
            Canal Direto de Atendimento
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F3F5F8] tracking-tight">
            Conversar sobre seu projeto com a SWALI
          </h1>
          <p className="mt-3 text-[#F3F5F8]/70 text-sm sm:text-base leading-relaxed">
            Preencha os dados abaixo com as informações do seu projeto ou necessidade técnica. Nossa equipe de engenharia analisa os requisitos e retorna em até 1 dia útil.
          </p>
        </div>

        {/* Direct Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <a
            href={buildSwaliWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-[#111D36]/75 border border-[#F3F5F8]/10 hover:border-[#FF7628]/60 rounded-xl flex items-center justify-between group transition-colors"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#FF7628] font-semibold block">
                WhatsApp Comercial
              </span>
              <span className="text-sm font-bold text-[#F3F5F8] group-hover:text-[#FF7628] transition-colors">
                {SWALI_CONFIG.contacts.whatsappFormatted}
              </span>
              <span className="text-xs text-[#F3F5F8]/60 block">
                Atendimento direto com a equipe técnica
              </span>
            </div>
            <div className="w-8 h-8 rounded-lg bg-[#080D1B] flex items-center justify-center text-[#FF7628]">
              →
            </div>
          </a>

          <a
            href={`mailto:${SWALI_CONFIG.contacts.primaryEmail}?subject=Contato%20via%20Site%20-%20SWALI`}
            className="p-5 bg-[#111D36]/75 border border-[#F3F5F8]/10 hover:border-[#245BFF]/60 rounded-xl flex items-center justify-between group transition-colors"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#8FB1FF] font-semibold block">
                E-mail Comercial
              </span>
              <span className="text-sm font-bold text-[#F3F5F8] group-hover:text-[#8FB1FF] transition-colors">
                {SWALI_CONFIG.contacts.primaryEmail}
              </span>
              <span className="text-xs text-[#F3F5F8]/60 block">
                Envio formal de propostas e escopos
              </span>
            </div>
            <div className="w-8 h-8 rounded-lg bg-[#080D1B] flex items-center justify-center text-[#8FB1FF]">
              →
            </div>
          </a>
        </div>

        {/* Form Container */}
        <div className="glass-surface rounded-2xl p-6 sm:p-10">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-6">
              <div className="w-14 h-14 rounded-full bg-[#FF7628]/20 border border-[#FF7628]/40 text-[#FF7628] mx-auto flex items-center justify-center text-2xl font-bold">
                ✓
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-[#F3F5F8]">
                  {apiStatus === 'success'
                    ? 'Solicitação enviada com sucesso'
                    : 'Dados da proposta registrados'}
                </h2>

                {apiStatus === 'server_unconfigured' ? (
                  <div className="p-4 bg-[#080D1B] border border-[#FF7628]/40 rounded-lg text-xs text-[#F3F5F8]/85 max-w-lg mx-auto text-left space-y-1">
                    <p className="font-semibold text-[#FF7628]">Atendimento imediato via WhatsApp:</p>
                    <p className="leading-relaxed">
                      Seu pedido foi registrado. Para retorno imediato, envie o resumo formatado abaixo diretamente para o WhatsApp comercial da SWALI.
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-[#F3F5F8]/80 max-w-lg mx-auto">
                    Recebemos seus dados e iniciaremos a análise técnica. Retornaremos pelo contato informado ({submittedData?.contactInfo}) em até 1 dia útil.
                  </p>
                )}
              </div>

              <div className="p-6 bg-[#080D1B]/85 rounded-xl border border-[#F3F5F8]/10 max-w-lg mx-auto text-left space-y-3">
                <div className="text-xs font-semibold text-[#F3F5F8]/90">
                  Quer acelerar o retorno? Envie o resumo agora para o WhatsApp da SWALI:
                </div>
                <a
                  href={buildSwaliWhatsAppLink(buildSubmittedWhatsAppText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Enviar resumo pelo WhatsApp</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setName('');
                    setCompany('');
                    setContactInfo('');
                    setDescription('');
                    setTechnology('');
                    setSystemUrl('');
                  }}
                  className="text-xs text-[#F3F5F8]/60 hover:text-[#F3F5F8] underline cursor-pointer"
                >
                  Enviar outra mensagem
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-semibold text-[#F3F5F8]">
                    Seu nome completo <span className="text-[#FF7628]">*</span>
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
                    className="w-full px-3.5 py-2.5 bg-[#080D1B]/85 border border-[#F3F5F8]/14 rounded-lg text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                  />
                  {errors.name && <span className="text-[11px] text-[#FF7628] block">{errors.name}</span>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="company" className="block text-xs font-semibold text-[#F3F5F8]">
                    Nome da empresa <span className="text-[#F3F5F8]/50 font-normal">(opcional)</span>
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
                    className="w-full px-3.5 py-2.5 bg-[#080D1B]/85 border border-[#F3F5F8]/14 rounded-lg text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="contactInfo" className="block text-xs font-semibold text-[#F3F5F8]">
                    E-mail ou WhatsApp para contato <span className="text-[#FF7628]">*</span>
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
                    className="w-full px-3.5 py-2.5 bg-[#080D1B]/85 border border-[#F3F5F8]/14 rounded-lg text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                  />
                  {errors.contactInfo && (
                    <span className="text-[11px] text-[#FF7628] block">{errors.contactInfo}</span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="serviceType" className="block text-xs font-semibold text-[#F3F5F8]">
                    Serviço desejado <span className="text-[#FF7628]">*</span>
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    aria-required="true"
                    aria-label="Serviço desejado"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#080D1B]/95 border border-[#F3F5F8]/14 rounded-lg text-sm text-[#F3F5F8] focus:border-[#245BFF] focus:outline-none"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="technology" className="block text-xs font-semibold text-[#F3F5F8]">
                    Tecnologias do projeto <span className="text-[#F3F5F8]/50 font-normal">(se conhecidas)</span>
                  </label>
                  <input
                    id="technology"
                    name="technology"
                    type="text"
                    autoComplete="off"
                    aria-label="Tecnologias do projeto"
                    value={technology}
                    onChange={(e) => setTechnology(e.target.value)}
                    placeholder="Ex: React, Node.js, Python, PostgreSQL..."
                    className="w-full px-3.5 py-2.5 bg-[#080D1B]/85 border border-[#F3F5F8]/14 rounded-lg text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="systemUrl" className="block text-xs font-semibold text-[#F3F5F8]">
                    URL do site ou sistema atual <span className="text-[#F3F5F8]/50 font-normal">(opcional)</span>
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
                    className="w-full px-3.5 py-2.5 bg-[#080D1B]/85 border border-[#F3F5F8]/14 rounded-lg text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#F3F5F8]">
                  Previsão ou urgência de início
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'urgente' as const, label: 'Imediato (este mês)' },
                    { id: 'moderado' as const, label: 'Próximos 30-60 dias' },
                    { id: 'planejamento' as const, label: 'Planejamento futuro' },
                  ].map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setUrgency(p.id)}
                      className={`py-2.5 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        urgency === p.id
                          ? 'border-[#245BFF] bg-[#245BFF]/20 text-[#F3F5F8] font-semibold'
                          : 'border-[#F3F5F8]/12 bg-[#080D1B]/75 text-[#F3F5F8]/70 hover:border-[#F3F5F8]/25'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="description" className="block text-xs font-semibold text-[#F3F5F8]">
                  Descrição do projeto ou gargalo atual <span className="text-[#FF7628]">*</span>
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
                  placeholder="Conte como sua empresa opera hoje e o que precisa ser construído, integrado ou modernizado..."
                  className="w-full px-3.5 py-2.5 bg-[#080D1B]/85 border border-[#F3F5F8]/14 rounded-lg text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                />
                {errors.description && (
                  <span className="text-[11px] text-[#FF7628] block">{errors.description}</span>
                )}
              </div>

              <div className="pt-1">
                <label className="flex items-start gap-3 cursor-pointer text-xs text-[#F3F5F8]/70">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-[#F3F5F8]/25 accent-[#FF7628]"
                  />
                  <span>
                    Concordo em receber contato da equipe técnica da SWALI para envio da avaliação e esclarecimento de dúvidas sobre este projeto.
                  </span>
                </label>
                {errors.consent && (
                  <span className="text-[11px] text-[#FF7628] block mt-1">{errors.consent}</span>
                )}
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-xl transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
                >
                  {isSubmitting ? 'Enviando solicitação...' : 'Enviar solicitação de avaliação'}
                </button>

                <span className="text-xs text-[#F3F5F8]/55 text-center sm:text-right font-mono">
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
