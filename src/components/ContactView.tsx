import React, { useState } from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

interface ContactViewProps {
  initialServiceId?: string;
  onBackToHome: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ initialServiceId, onBackToHome }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contactInfo, setContactInfo] = useState(''); // Email or WhatsApp
  const [solutionType, setSolutionType] = useState(initialServiceId || 'sistemas-sob-medida');
  const [urgency, setUrgency] = useState('moderado');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) {
      newErrors.name = 'Por favor, informe seu nome completo.';
    }
    if (!contactInfo.trim()) {
      newErrors.contactInfo = 'Informe um e-mail ou número de WhatsApp para contato.';
    } else if (contactInfo.trim().length < 6) {
      newErrors.contactInfo = 'Contato muito curto. Digite um e-mail válido ou WhatsApp com DDD.';
    }
    if (!description.trim()) {
      newErrors.description = 'Descreva resumidamente o que sua empresa precisa.';
    } else if (description.trim().length < 15) {
      newErrors.description = 'Por favor, forneça mais detalhes sobre o projeto (mínimo 15 caracteres).';
    }
    if (!consent) {
      newErrors.consent = 'É necessário concordar com o contato comercial para enviar.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [apiStatus, setApiStatus] = useState<'success' | 'server_unconfigured' | 'error' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setApiStatus(null);

    const payload = {
      name: name.trim(),
      company: company.trim() || 'Não informada',
      contactInfo: contactInfo.trim(),
      solutionType,
      urgency,
      description: description.trim(),
      consent: true,
      date: new Date().toLocaleString('pt-BR')
    };

    const baseUrl = (import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
    const apiUrl = baseUrl ? `${baseUrl}/api/contact` : '/api/contact';

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 201) {
        setApiStatus('success');
      } else if (response.status === 503) {
        setApiStatus('server_unconfigured');
        const errorData = await response.json().catch(() => null);
        console.warn('Backend Render retornou 503 (serviço de e-mail não configurado):', errorData);
      } else {
        setApiStatus('error');
        const errorData = await response.json().catch(() => null);
        console.warn('API retornou status não-ok:', response.status, errorData);
      }
    } catch (err) {
      setApiStatus('error');
      console.warn('Backend indisponível ou em inicialização, prosseguindo com fallback direto:', err);
    } finally {
      setSubmittedData(payload);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const getSolutionLabel = (id: string) => {
    switch (id) {
      case 'sites-presenca': return 'Sites e Presença Digital';
      case 'sistemas-sob-medida': return 'Sistemas Web Sob Medida';
      case 'ia-automacao': return 'Inteligência Artificial e Automação';
      case 'atendimento-operacional': return 'Atendimento e Gestão Operacional';
      case 'outro': return 'Outra Demanda Tecnológica';
      default: return id;
    }
  };

  const buildSubmittedWhatsAppText = () => {
    if (!submittedData) return '';
    return `*Solicitação de Proposta — Amaru Tecnologia*
*Nome:* ${submittedData.name}
*Empresa:* ${submittedData.company}
*Contato:* ${submittedData.contactInfo}
*Solução de Interesse:* ${getSolutionLabel(submittedData.solutionType)}
*Urgência:* ${submittedData.urgency}
*Descrição da Demanda:*
${submittedData.description}`;
  };

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb / Back */}
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Voltar para a página inicial</span>
        </button>

        {/* Header */}
        <div className="mb-10">
          <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
            Canal Comercial Direto
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Solicitar Proposta ou Conversar com a Amaru
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Preencha o formulário abaixo com os detalhes da sua demanda ou escolha falar diretamente pelo WhatsApp. Avaliamos a viabilidade técnica e retornamos em até 1 dia útil.
          </p>
        </div>

        {/* Direct Channels Quick Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <a
            href={buildWhatsAppLink('Olá! Gostaria de conversar com a equipe técnica e comercial da Amaru Tecnologia.')}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-lg flex items-center justify-between group transition-colors"
          >
            <div className="space-y-1">
              <span className="text-xs text-blue-400 font-semibold block">Contato Rápido</span>
              <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                WhatsApp Comercial
              </span>
              <span className="text-xs text-slate-400 block">
                {COMPANY_CONFIG.contacts.whatsappFormatted}
              </span>
            </div>
            <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-blue-400">
              →
            </div>
          </a>

          <a
            href={`mailto:${COMPANY_CONFIG.contacts.primaryEmail}?subject=Solicita%C3%A7%C3%A3o%20de%20Proposta%20-%20Amaru%20Tecnologia`}
            className="p-5 bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-lg flex items-center justify-between group transition-colors"
          >
            <div className="space-y-1">
              <span className="text-xs text-blue-400 font-semibold block">E-mail Comercial</span>
              <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                {COMPANY_CONFIG.contacts.primaryEmail}
              </span>
              <span className="text-xs text-slate-400 block">
                Cópia direta: {COMPANY_CONFIG.contacts.directEmail}
              </span>
            </div>
            <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-blue-400">
              →
            </div>
          </a>
        </div>

        {/* Form Container */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-10 shadow-xl">
          
          {isSubmitted ? (
            /* Success State */
            <div className="text-center py-8 space-y-6">
              <div className="w-14 h-14 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 mx-auto flex items-center justify-center text-2xl font-bold">
                ✓
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">
                  {apiStatus === 'success'
                    ? 'Solicitação Enviada com Sucesso!'
                    : 'Dados do Projeto Registrados!'}
                </h3>
                
                {apiStatus === 'server_unconfigured' ? (
                  <div className="p-3 bg-amber-950/40 border border-amber-800/60 rounded text-xs text-amber-200 max-w-lg mx-auto text-left space-y-1">
                    <p className="font-semibold">Aviso de Configuração do Servidor (Render):</p>
                    <p className="text-amber-300/80">
                      O backend na Render retornou status 503 porque as variáveis <code>RESEND_API_KEY</code> e <code>LEADS_EMAIL</code> ainda não foram cadastradas no painel do Render.
                    </p>
                    <p className="text-amber-200">
                      Para não perder tempo, envie o resumo agora mesmo com 1 clique pelo WhatsApp abaixo!
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-300 max-w-lg mx-auto">
                    Recebemos seus dados e iniciaremos a análise técnica da sua solicitação. Retornaremos pelo contato informado ({submittedData?.contactInfo}) em até 1 dia útil.
                  </p>
                )}
              </div>

              {/* Functional WhatsApp Bridge Button */}
              <div className="p-6 bg-slate-950 rounded-lg border border-slate-800 max-w-lg mx-auto text-left space-y-4">
                <div className="text-xs font-semibold text-slate-300">
                  {apiStatus === 'server_unconfigured' 
                    ? 'Enviar proposta diretamente para o WhatsApp da Amaru Tecnologia:'
                    : 'Quer acelerar a resposta? Envie o resumo agora mesmo para o WhatsApp da Amaru:'}
                </div>
                <a
                  href={buildWhatsAppLink(buildSubmittedWhatsAppText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded transition-colors whitespace-nowrap"
                >
                  <span>Enviar Resumo para o WhatsApp da Amaru</span>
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
                  }}
                  className="text-xs text-slate-400 hover:text-white underline"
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
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-300">
                    Seu nome completo <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Carlos Silva"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.name && (
                    <span className="text-[11px] text-red-400 block">{errors.name}</span>
                  )}
                </div>

                {/* Empresa */}
                <div className="space-y-1.5">
                  <label htmlFor="company" className="block text-xs font-semibold text-slate-300">
                    Nome da empresa <span className="text-slate-400 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ex: Consultório Silva / Barbearia Alfa"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* WhatsApp ou E-mail */}
                <div className="space-y-1.5">
                  <label htmlFor="contactInfo" className="block text-xs font-semibold text-slate-300">
                    WhatsApp ou E-mail para retorno <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="contactInfo"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Ex: (11) 98765-4321 ou seu@email.com"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.contactInfo && (
                    <span className="text-[11px] text-red-400 block">{errors.contactInfo}</span>
                  )}
                </div>

                {/* Tipo de Solução */}
                <div className="space-y-1.5">
                  <label htmlFor="solutionType" className="block text-xs font-semibold text-slate-300">
                    Tipo de solução desejada <span className="text-blue-400">*</span>
                  </label>
                  <select
                    id="solutionType"
                    value={solutionType}
                    onChange={(e) => setSolutionType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="sites-presenca">Sites e Presença Digital</option>
                    <option value="sistemas-sob-medida">Sistemas Web Sob Medida</option>
                    <option value="ia-automacao">Inteligência Artificial e Automação</option>
                    <option value="atendimento-operacional">Atendimento e Organização de Filas</option>
                    <option value="outro">Outra Necessidade / Projeto Personalizado</option>
                  </select>
                </div>

              </div>

              {/* Urgência / Prazo */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Previsão ou urgência de início
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'urgente', label: 'Imediato (este mês)' },
                    { id: 'moderado', label: 'Próximos 30-60 dias' },
                    { id: 'planejamento', label: 'Planejamento futuro' }
                  ].map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setUrgency(p.id)}
                      className={`py-2 px-3 text-xs font-medium rounded border transition-colors ${
                        urgency === p.id
                          ? 'border-blue-500 bg-blue-950/40 text-blue-300'
                          : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Descrição do Projeto */}
              <div className="space-y-1.5">
                <label htmlFor="description" className="block text-xs font-semibold text-slate-300">
                  Descrição do projeto ou gargalo atual <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Conte um pouco sobre como sua empresa opera hoje, o que precisa ser construído ou qual processo manual está tomando tempo da sua equipe..."
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
                {errors.description && (
                  <span className="text-[11px] text-red-400 block">{errors.description}</span>
                )}
              </div>

              {/* Consentimento */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-400">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-700 text-blue-600 focus:ring-blue-500"
                  />
                  <span>
                    Concordo em receber contato da equipe técnica e comercial da Amaru Tecnologia para envio da proposta e esclarecimento de dúvidas sobre este projeto.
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
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      <span>Registrando solicitação...</span>
                    </>
                  ) : (
                    <span>Enviar Solicitação de Proposta</span>
                  )}
                </button>

                <span className="text-xs text-slate-400 text-center sm:text-right">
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
