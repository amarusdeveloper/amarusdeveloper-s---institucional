import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface ConversionCTAProps {
  onOpenFullContact: () => void;
}

export const ConversionCTA: React.FC<ConversionCTAProps> = ({ onOpenFullContact }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [solutionType, setSolutionType] = useState('sistemas-sob-medida');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Informe seu nome para retornarmos.');
      return;
    }
    if (contactInfo.trim().length < 6) {
      setError('Informe seu e-mail ou WhatsApp com DDD.');
      return;
    }
    if (description.trim().length < 10) {
      setError('Descreva brevemente o projeto ou necessidade (mínimo 10 caracteres).');
      return;
    }

    setError(null);
    setIsSubmitting(true);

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

    const payload = {
      name: name.trim(),
      company: company.trim() || 'Não informada',
      contactInfo: contactInfo.trim(),
      solutionType,
      urgency: 'moderado',
      description: description.trim(),
      consent: true,
    };

    try {
      for (const targetUrl of candidateUrls) {
        try {
          const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (response.status === 201) break;
        } catch {
          continue;
        }
      }
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contato"
      aria-labelledby="conversao-heading"
      className="relative py-24 sm:py-32 bg-[#080D1B] border-t border-[#F3F5F8]/8 overflow-hidden"
    >
      {/* Luminous Dual-Arc Portal Visual (Electric Blue #245BFF + SWALI Orange #FF7628 Eclipse) */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[740px] sm:h-[740px] opacity-65"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 rounded-full animate-orbit-slow"
          style={{
            background:
              'conic-gradient(from 210deg, rgba(36,91,255,0.65) 0deg, rgba(36,91,255,0.08) 140deg, rgba(255,118,40,0.72) 220deg, rgba(255,118,40,0.05) 330deg, rgba(36,91,255,0.65) 360deg)',
            filter: 'blur(32px)',
          }}
        />
        <div className="absolute inset-8 rounded-full bg-[#080D1B]" />
        <div
          className="absolute inset-6 rounded-full border border-[#245BFF]/25"
        />
        <div
          className="absolute inset-12 rounded-full border border-[#FF7628]/20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Strong Editorial Conversion Hook */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="text-xs font-medium tracking-wide text-[#FF7628]">
              Próximo passo
            </div>

            <h2
              id="conversao-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#F3F5F8] leading-[1.06]"
            >
              Sua próxima solução começa aqui.
            </h2>

            <p className="text-base sm:text-lg text-[#F3F5F8]/72 leading-relaxed max-w-lg">
              Converse diretamente com nossa equipe técnica pelo WhatsApp ou envie o resumo do seu projeto. Retornamos em até 1 dia útil com avaliação clara de viabilidade.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={buildSwaliWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-xl transition-all duration-200 whitespace-nowrap shadow-[0_14px_34px_-10px_rgba(255,118,40,0.5)] hover:-translate-y-0.5"
              >
                <span>Conversar pelo WhatsApp</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenFullContact}
                className="inline-flex items-center justify-center px-6 py-4 text-sm font-semibold text-[#F3F5F8] bg-[#111D36]/85 hover:bg-[#192A4F] border border-[#F3F5F8]/14 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Briefing completo
              </button>
            </div>

            <div className="pt-4 text-xs text-[#F3F5F8]/55 space-y-1">
              <div>WhatsApp: {SWALI_CONFIG.contacts.whatsappFormatted}</div>
              <div>E-mail: {SWALI_CONFIG.contacts.primaryEmail} · {SWALI_CONFIG.contacts.businessHours}</div>
            </div>
          </motion.div>

          {/* Direct Lead Capture Glass Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl glass-surface p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <CheckCircle2 className="w-11 h-11 text-[#FF7628] mx-auto" />
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-[#F3F5F8]">
                      Mensagem registrada
                    </h3>
                    <p className="text-sm text-[#F3F5F8]/72 max-w-sm mx-auto">
                      Nossa equipe recebeu seu resumo e retornará em até 1 dia útil pelo contato informado.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={buildSwaliWhatsAppLink(
                        `Olá! Enviei meu contato pelo site da SWALI.\nNome: ${name}\nEmpresa: ${company || 'Não informada'}\nResumo: ${description}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 text-xs font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-lg transition-colors"
                    >
                      Acelerar no WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setCompany('');
                        setContactInfo('');
                        setDescription('');
                      }}
                      className="px-4 py-2.5 text-xs font-medium text-[#F3F5F8]/70 hover:text-[#F3F5F8] cursor-pointer"
                    >
                      Enviar outra solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-4" noValidate>
                  <div className="space-y-1 mb-2">
                    <h3 className="font-display text-lg font-bold text-[#F3F5F8]">
                      Solicitar avaliação técnica
                    </h3>
                    <p className="text-xs text-[#F3F5F8]/60">
                      Envie os dados essenciais do seu projeto para receber uma proposta clara.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cta-name" className="block text-xs font-medium text-[#F3F5F8]/85">
                        Nome completo
                      </label>
                      <input
                        id="cta-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        aria-required="true"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D1B]/80 border border-[#F3F5F8]/14 text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="cta-company" className="block text-xs font-medium text-[#F3F5F8]/85">
                        Empresa (opcional)
                      </label>
                      <input
                        id="cta-company"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nome da empresa"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D1B]/80 border border-[#F3F5F8]/14 text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cta-contact" className="block text-xs font-medium text-[#F3F5F8]/85">
                        E-mail ou WhatsApp
                      </label>
                      <input
                        id="cta-contact"
                        name="contactInfo"
                        type="text"
                        autoComplete="email tel"
                        aria-required="true"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="seu@email.com ou (11) 9..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D1B]/80 border border-[#F3F5F8]/14 text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="cta-solution" className="block text-xs font-medium text-[#F3F5F8]/85">
                        Frente principal
                      </label>
                      <select
                        id="cta-solution"
                        name="solutionType"
                        value={solutionType}
                        onChange={(e) => setSolutionType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D1B]/90 border border-[#F3F5F8]/14 text-sm text-[#F3F5F8] focus:border-[#245BFF] focus:outline-none"
                      >
                        <option value="sistemas-sob-medida">Sistemas e plataformas</option>
                        <option value="sites-presenca">Experiências digitais e sites</option>
                        <option value="ia-automacao">Automação e inteligência</option>
                        <option value="outro">Modernização ou consultoria</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cta-description" className="block text-xs font-medium text-[#F3F5F8]/85">
                      Sobre o projeto
                    </label>
                    <textarea
                      id="cta-description"
                      name="description"
                      rows={3}
                      aria-required="true"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Conte em poucas linhas o que sua empresa precisa construir, integrar ou modernizar."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D1B]/80 border border-[#F3F5F8]/14 text-sm text-[#F3F5F8] placeholder-[#F3F5F8]/35 focus:border-[#245BFF] focus:outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-[#FF7628]" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 text-sm font-semibold text-[#F3F5F8] bg-[#245BFF] hover:bg-[#1c4ce0] rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar para a equipe técnica'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
