import React, { useState, useEffect } from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink, ServiceDetail } from '../config/company';

interface ServicesDetailViewProps {
  initialServiceId?: string;
  onBackToHome: () => void;
  onOpenContactWithService: (serviceId: string) => void;
}

export const ServicesDetailView: React.FC<ServicesDetailViewProps> = ({
  initialServiceId,
  onBackToHome,
  onOpenContactWithService,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || SWALI_CONFIG.services[0].id
  );

  useEffect(() => {
    if (initialServiceId && SWALI_CONFIG.services.some((s) => s.id === initialServiceId)) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  const activeService: ServiceDetail =
    SWALI_CONFIG.services.find((s) => s.id === selectedServiceId) ||
    SWALI_CONFIG.services[0];

  return (
    <div className="py-16 bg-[#080D1B] text-[#F3F5F8] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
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

        <div className="max-w-3xl mb-12">
          <div className="text-xs font-medium tracking-wide text-[#FF7628] mb-2">
            Catálogo Completo & Escopos
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F3F5F8] leading-tight">
            Serviços de tecnologia para cada fase do seu software
          </h1>
          <p className="mt-4 text-[#F3F5F8]/70 text-base leading-relaxed">
            Consulte a especificação detalhada de cada frente, os entregáveis incluídos e as informações necessárias para iniciarmos a avaliação.
          </p>
        </div>

        {/* Interactive Service Selector */}
        <div className="flex flex-wrap gap-2 p-2 bg-[#111D36]/75 rounded-xl border border-[#F3F5F8]/10 mb-12">
          {SWALI_CONFIG.services.map((svc) => (
            <button
              type="button"
              key={svc.id}
              onClick={() => setSelectedServiceId(svc.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedServiceId === svc.id
                  ? 'bg-[#245BFF] text-[#F3F5F8] shadow-sm'
                  : 'text-[#F3F5F8]/70 hover:text-[#F3F5F8] hover:bg-[#192A4F]'
              }`}
            >
              {svc.title}
            </button>
          ))}
        </div>

        {/* Active Service Deep Dive */}
        <div className="glass-surface rounded-2xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-8 border-b border-[#F3F5F8]/10 text-xs text-[#F3F5F8]/60">
            <span className="font-mono text-[#8FB1FF] font-semibold">
              {activeService.category}
            </span>
            <span className="font-mono text-[11px] text-[#F3F5F8]/45">
              {activeService.id}
            </span>
          </div>

          <div className="max-w-4xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F3F5F8] mb-3">
              {activeService.title}
            </h2>
            <p className="text-base text-[#8FB1FF] font-medium leading-relaxed">
              {activeService.headline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="p-5 bg-[#080D1B]/75 rounded-xl border border-[#F3F5F8]/10 space-y-2">
              <span className="text-xs font-semibold text-[#FF7628]">
                1. O que é esse serviço
              </span>
              <p className="text-sm text-[#F3F5F8]/80 leading-relaxed">
                {activeService.shortDescription}
              </p>
            </div>

            <div className="p-5 bg-[#080D1B]/75 rounded-xl border border-[#F3F5F8]/10 space-y-2">
              <span className="text-xs font-semibold text-[#8FB1FF]">
                2. Que problema resolve
              </span>
              <p className="text-sm text-[#F3F5F8]/80 leading-relaxed">
                {activeService.problem}
              </p>
            </div>

            <div className="p-5 bg-[#080D1B]/75 rounded-xl border border-[#F3F5F8]/10 space-y-2">
              <span className="text-xs font-semibold text-[#FF7628]">
                3. Para quem faz sentido
              </span>
              <p className="text-sm text-[#F3F5F8]/80 leading-relaxed">
                {activeService.targetAudience}
              </p>
            </div>

            <div className="p-5 bg-[#080D1B]/75 rounded-xl border border-[#F3F5F8]/10 space-y-2">
              <span className="text-xs font-semibold text-[#8FB1FF]">
                4. Quando contratar
              </span>
              <p className="text-sm text-[#F3F5F8]/80 leading-relaxed">
                {activeService.whenToHire}
              </p>
            </div>

            <div className="md:col-span-2 p-5 bg-[#080D1B]/75 rounded-xl border border-[#F3F5F8]/10 space-y-2">
              <span className="text-xs font-semibold text-[#FF7628]">
                5. Como funciona o trabalho da SWALI
              </span>
              <p className="text-sm text-[#F3F5F8]/80 leading-relaxed">
                {activeService.howItWorks}
              </p>
            </div>

            <div className="p-5 bg-[#080D1B]/75 rounded-xl border border-[#F3F5F8]/10 space-y-3">
              <span className="text-xs font-semibold text-[#8FB1FF]">
                6. O que pode ser entregue
              </span>
              <ul className="space-y-2 text-sm text-[#F3F5F8]/78">
                {activeService.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#FF7628] font-bold">—</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 bg-[#080D1B]/75 rounded-xl border border-[#F3F5F8]/10 space-y-3">
              <span className="text-xs font-semibold text-[#FF7628]">
                7. Informações para iniciar
              </span>
              <ul className="space-y-2 text-sm text-[#F3F5F8]/78">
                {activeService.requiredClientInfo.map((info, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#245BFF] font-bold">›</span>
                    <span className="leading-relaxed">{info}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-7 bg-[#080D1B]/85 rounded-xl border border-[#245BFF]/35 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#F3F5F8]">
                Pronto para avançar com este serviço?
              </h3>
              <p className="text-xs text-[#F3F5F8]/70 max-w-lg">
                Envie seu briefing pelo formulário ou converse diretamente no WhatsApp comercial da SWALI.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenContactWithService(activeService.id)}
                className="px-6 py-3 text-xs font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Solicitar proposta
              </button>
              <a
                href={buildSwaliWhatsAppLink(activeService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-xs font-semibold text-[#F3F5F8] bg-[#111D36] hover:bg-[#192A4F] border border-[#F3F5F8]/14 rounded-lg transition-colors whitespace-nowrap text-center"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
