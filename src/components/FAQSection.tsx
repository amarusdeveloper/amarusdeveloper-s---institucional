import React, { useState } from 'react';
import { SWALI_CONFIG, FAQItem } from '../config/company';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#29272E] border-b border-[#3D3A44]/60 text-[#F7F3EB]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest font-mono font-bold text-[#FF6B35] mb-2">
            Perguntas Frequentes
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F3EB] tracking-tight">
            Dúvidas comuns sobre contratação e engenharia
          </h2>
          <p className="mt-3 text-[#F7F3EB]/70 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Respostas diretas e honestas sobre custos, prazos, refatoração de código e modernização de software na SWALI.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {SWALI_CONFIG.faq.map((item: FAQItem, index: number) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#211A2C] border border-[#3D3A44] rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#B7A5FF] uppercase tracking-wider block">
                      {item.category}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#F7F3EB] block">
                      {item.question}
                    </span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded flex items-center justify-center shrink-0 text-[#FF6B35] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#F7F3EB]/80 leading-relaxed border-t border-[#3D3A44]/60 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
