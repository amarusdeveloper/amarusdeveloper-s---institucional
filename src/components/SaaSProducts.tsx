import React from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';

export const SaaSProducts: React.FC = () => {
  return (
    <section id="produtos-proprios" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-bold text-blue-400 mb-2">
            Produtos & Engenharia Própria
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Plataformas SaaS em desenvolvimento pela Amaru
          </h2>
          <p className="mt-3 text-slate-400 text-base leading-relaxed">
            Além de desenvolver sistemas personalizados para clientes, investimos na criação de produtos tecnológicos próprios focados em gargalos críticos do mercado brasileiro.
          </p>
        </div>

        {/* 2 SaaS Product Cards */}
        <div className="space-y-12">
          {COMPANY_CONFIG.saasProducts.map((product, index) => (
            <div 
              key={product.id}
              className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-slate-700 transition-colors"
            >
              
              {/* Product Visual Conceptual Art */}
              <div className="lg:col-span-5 bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800 relative flex items-center justify-center overflow-hidden">
                <img
                  src={product.imagePath}
                  alt={`Conceito arquitetural da ${product.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover min-h-[260px] max-h-[360px] lg:max-h-none brightness-90 contrast-105"
                  onError={(e) => {
                    // Fallback to styled SVG container
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                
                {/* Status Overlay Badge (Anti-slop, clean unboxed text) */}
                <div className="absolute top-4 left-4 bg-slate-950/90 border border-slate-800 px-3 py-1.5 rounded text-xs font-mono text-slate-300">
                  <span className="text-blue-400 font-bold">STATUS:</span> {product.stage}
                </div>
              </div>

              {/* Product Content & Architecture Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  
                  {/* Category & Honest Notice */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800 text-xs text-slate-400">
                    <span className="font-semibold text-blue-400">{product.category}</span>
                    <span className="text-slate-400 font-mono">Projeto #{index + 1}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    {product.title}
                  </h3>

                  {/* Stage Notice Warning */}
                  <div className="mb-4 text-xs text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
                    <span className="font-semibold text-slate-300">Estágio atual: </span>
                    {product.stageNotice}
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {product.summary}
                  </p>

                  {/* Architecture Highlights */}
                  <div className="mb-6 space-y-2">
                    <div className="text-xs uppercase tracking-wider font-semibold text-slate-300">
                      Pilares técnicos da solução:
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
                      {product.architectureHighlights.map((hl, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-blue-400 font-bold">›</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Business Impact */}
                  <div className="text-xs text-slate-400 bg-slate-950/40 p-3 rounded border border-slate-800/50">
                    <span className="font-semibold text-slate-300">Problema de negócio que resolve: </span>
                    {product.businessImpact}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-6 mt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={buildWhatsAppLink(product.whatsappInquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2.5 rounded transition-colors whitespace-nowrap"
                  >
                    <span>Manifestar interesse ou parceria técnica</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                  <span className="text-[11px] text-slate-400">
                    Previsão de homologação informada sob consulta
                  </span>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
