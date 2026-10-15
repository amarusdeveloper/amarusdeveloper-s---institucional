import React, { useState } from 'react';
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

  const activeService: ServiceDetail =
    SWALI_CONFIG.services.find((s) => s.id === selectedServiceId) ||
    SWALI_CONFIG.services[0];

  return (
    <div className="py-16 bg-[#211A2C] text-[#F7F3EB] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
        <div className="max-w-3xl mb-12">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
            Catálogo Completo & Escopos
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F7F3EB] tracking-tight leading-tight">
            Serviços de tecnologia para cada fase do seu software
          </h1>
          <p className="mt-4 text-[#F7F3EB]/70 text-base leading-relaxed">
            Consulte a especificação detalhada de cada serviço, compreenda os entregáveis incluídos, o que precisamos para iniciar e como solicitamos uma proposta.
          </p>
        </div>

        {/* Interactive Service Selector Pills/Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-[#29272E] rounded-xl border border-[#3D3A44] mb-12">
          {SWALI_CONFIG.services.map((svc) => (
            <button
              key={svc.id}
              onClick={() => setSelectedServiceId(svc.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                selectedServiceId === svc.id
                  ? 'bg-[#FF6B35] text-white shadow-sm'
                  : 'text-[#F7F3EB]/70 hover:text-white hover:bg-[#35323C]'
              }`}
            >
              {svc.title}
            </button>
          ))}
        </div>

        {/* Active Service Deep Dive Card */}
        <div className="bg-[#29272E] border border-[#3D3A44] rounded-xl p-6 sm:p-10 shadow-2xl">
          
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-8 border-b border-[#3D3A44] text-xs text-[#F7F3EB]/60">
            <span className="font-mono text-[#B7A5FF] font-bold">
              CATEGORIA: {activeService.category.toUpperCase()}
            </span>
            <span className="font-mono text-[11px] text-[#F7F3EB]/50">
              ID: {activeService.id}
            </span>
          </div>

          <div className="max-w-4xl mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F3EB] mb-3">
              {activeService.title}
            </h2>
            <p className="text-base text-[#B7A5FF] font-medium leading-relaxed">
              {activeService.headline}
            </p>
          </div>

          {/* 8 Essential Questions Grid (Answering brief requirements) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            
            {/* 1. O que é */}
            <div className="p-5 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-2">
              <span className="text-xs font-mono font-bold text-[#FF6B35] uppercase">
                1. O que é esse serviço?
              </span>
              <p className="text-xs text-[#F7F3EB]/85 leading-relaxed">
                {activeService.shortDescription}
              </p>
            </div>

            {/* 2. Que problema resolve */}
            <div className="p-5 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-2">
              <span className="text-xs font-mono font-bold text-[#B7A5FF] uppercase">
                2. Que problema resolve?
              </span>
              <p className="text-xs text-[#F7F3EB]/85 leading-relaxed">
                {activeService.problem}
              </p>
            </div>

            {/* 3. Para quem faz sentido */}
            <div className="p-5 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-2">
              <span className="text-xs font-mono font-bold text-[#FF6B35] uppercase">
                3. Para quem faz sentido?
              </span>
              <p className="text-xs text-[#F7F3EB]/85 leading-relaxed">
                {activeService.targetAudience}
              </p>
            </div>

            {/* 4. Quando contratar */}
            <div className="p-5 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-2">
              <span className="text-xs font-mono font-bold text-[#B7A5FF] uppercase">
                4. Quando contratar?
              </span>
              <p className="text-xs text-[#F7F3EB]/85 leading-relaxed">
                {activeService.whenToHire}
              </p>
            </div>

            {/* 5. Como funciona o trabalho */}
            <div className="md:col-span-2 p-5 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-2">
              <span className="text-xs font-mono font-bold text-[#FF6B35] uppercase">
                5. Como funciona o trabalho da SWALI?
              </span>
              <p className="text-xs text-[#F7F3EB]/85 leading-relaxed">
                {activeService.howItWorks}
              </p>
            </div>

            {/* 6. Entregáveis */}
            <div className="p-5 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-3">
              <span className="text-xs font-mono font-bold text-[#B7A5FF] uppercase">
                6. O que pode ser entregue?
              </span>
              <ul className="space-y-2 text-xs text-[#F7F3EB]/80">
                {activeService.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#FF6B35] font-bold">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 7. O que o cliente deve fornecer */}
            <div className="p-5 bg-[#211A2C] rounded-lg border border-[#3D3A44] space-y-3">
              <span className="text-xs font-mono font-bold text-[#FF6B35] uppercase">
                7. Quais informações você deve fornecer?
              </span>
              <ul className="space-y-2 text-xs text-[#F7F3EB]/80">
                {activeService.requiredClientInfo.map((info, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#B7A5FF] font-bold">›</span>
                    <span className="leading-relaxed">{info}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* 8. Como solicitar uma avaliação (CTA Footer) */}
          <div className="p-7 bg-[#211A2C] rounded-xl border border-[#FF6B35]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-mono font-bold text-[#B7A5FF] uppercase">
                8. Como solicitar uma avaliação técnica?
              </span>
              <h3 className="text-lg font-bold text-[#F7F3EB]">
                Pronto para avançar com este serviço?
              </h3>
              <p className="text-xs text-[#F7F3EB]/70 max-w-lg">
                Preencha o formulário com a descrição do seu caso ou converse diretamente no WhatsApp comercial da SWALI.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => onOpenContactWithService(activeService.id)}
                className="px-6 py-3 text-xs font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] rounded transition-colors whitespace-nowrap shadow-md shadow-[#FF6B35]/25"
              >
                Solicitar Proposta para este Serviço
              </button>
              <a
                href={buildSwaliWhatsAppLink(activeService.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-xs font-semibold text-[#F7F3EB] bg-[#29272E] hover:bg-[#35323C] border border-[#3D3A44] rounded transition-colors whitespace-nowrap text-center"
              >
                Tirar Dúvidas no WhatsApp
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
