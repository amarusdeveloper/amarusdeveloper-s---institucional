import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';

interface ProprietaryProducts3DProps {
  onOpenContact: (serviceId?: string) => void;
}

export const ProprietaryProducts3D: React.FC<ProprietaryProducts3DProps> = ({ onOpenContact }) => {
  const [payView, setPayView] = useState<'regras' | 'conciliacao' | 'auditoria'>('regras');
  const [queueView, setQueueView] = useState<'painel' | 'totem' | 'prioridades'>('painel');

  const paymentProduct = SWALI_CONFIG.proprietaryProducts[0];
  const presenceProduct = SWALI_CONFIG.proprietaryProducts[1];

  return (
    <section
      id="produtos"
      aria-labelledby="produtos-heading"
      className="relative py-24 sm:py-32 bg-[#0B1224] border-t border-[#F3F5F8]/8 overflow-hidden"
    >
      {/* Subtle depth illumination */}
      <div
        className="pointer-events-none absolute top-1/3 left-0 w-[520px] h-[520px] rounded-full bg-[#245BFF]/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-0 w-[440px] h-[440px] rounded-full bg-[#FF7628]/8 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl space-y-4 mb-20">
          <div className="text-xs font-medium tracking-wide text-[#FF7628]">
            Produtos próprios SWALI
          </div>
          <h2
            id="produtos-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F3F5F8] leading-[1.08]"
          >
            Software próprio desenhado com a mesma engenharia que entregamos.
          </h2>
          <p className="text-base text-[#F3F5F8]/70 leading-relaxed">
            Além de projetos sob medida para empresas, desenvolvemos plataformas próprias para resolver gargalos operacionais reais.
          </p>
        </div>

        {/* Two Interactive 3D Product Showcases */}
        <div className="space-y-20">
          {/* ==============================================================
              PRODUCT 1: PLATAFORMA DE GESTÃO E REPASSE DE PAGAMENTOS
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-[#111D36]/55 border border-[#F3F5F8]/10 p-6 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* 3D Dashboard Mockup */}
              <div className="lg:col-span-7 scene-3d">
                <div
                  className="relative preserve-3d transition-transform duration-500 ease-out"
                  style={{ transform: 'rotateY(10deg) rotateX(6deg)' }}
                >
                  {/* Main Console Device Frame */}
                  <div className="rounded-2xl glass-plane p-5 sm:p-6 border-[#245BFF]/30">
                    {/* Console Top Bar */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#F3F5F8]/10">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF7628]" />
                        <span className="text-xs font-semibold text-[#F3F5F8]">
                          Console de Repasses & Liquidação
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-[#8FB1FF]">
                        Homologação de Arquitetura
                      </span>
                    </div>

                    {/* Interactive Module Switcher inside Mockup */}
                    <div className="flex flex-wrap gap-1.5 mb-5" role="tablist" aria-label="Módulos de gestão de pagamentos">
                      {[
                        { id: 'regras' as const, label: 'Regras de Split' },
                        { id: 'conciliacao' as const, label: 'Conciliação' },
                        { id: 'auditoria' as const, label: 'Trilha de Auditoria' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={payView === tab.id}
                          onClick={() => setPayView(tab.id)}
                          className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                            payView === tab.id
                              ? 'bg-[#245BFF] text-[#F3F5F8]'
                              : 'bg-[#080D1B]/70 text-[#F3F5F8]/65 hover:text-[#F3F5F8]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Dynamic Architectural Mockup Content */}
                    {payView === 'regras' && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div className="p-3.5 rounded-xl bg-[#080D1B]/80 border border-[#F3F5F8]/8">
                            <div className="text-[10px] text-[#F3F5F8]/55">Estabelecimento</div>
                            <div className="text-sm font-bold text-[#F3F5F8] mt-1 font-mono">Retenção Base</div>
                          </div>
                          <div className="p-3.5 rounded-xl bg-[#080D1B]/80 border border-[#245BFF]/30">
                            <div className="text-[10px] text-[#8FB1FF]">Profissional</div>
                            <div className="text-sm font-bold text-[#F3F5F8] mt-1 font-mono">Comissão Líquida</div>
                          </div>
                          <div className="p-3.5 rounded-xl bg-[#080D1B]/80 border border-[#FF7628]/35">
                            <div className="text-[10px] text-[#FF7628]">Gateway API</div>
                            <div className="text-sm font-bold text-[#F3F5F8] mt-1 font-mono">Liquidação Auto</div>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-[#080D1B]/75 border border-[#F3F5F8]/8 space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] text-[#F3F5F8]/70">
                            <span>Fluxo parametrizável de divisão</span>
                            <span className="font-mono text-[#FF7628]">Regra por serviço</span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-[#111D36] overflow-hidden flex">
                            <div className="h-full bg-[#245BFF]" style={{ width: '58%' }} />
                            <div className="h-full bg-[#FF7628]" style={{ width: '32%' }} />
                            <div className="h-full bg-[#F3F5F8]/35" style={{ width: '10%' }} />
                          </div>
                        </div>
                      </div>
                    )}

                    {payView === 'conciliacao' && (
                      <div className="space-y-2.5 text-xs font-mono">
                        {[
                          { item: 'Lote de Atendimentos · Unidade A', status: 'Conciliado' },
                          { item: 'Repasse de Comissões · Prestadores', status: 'Agendado' },
                          { item: 'Integração Bancária · API Gateway', status: 'Sincronizado' },
                        ].map((row) => (
                          <div
                            key={row.item}
                            className="flex items-center justify-between p-3.5 rounded-lg bg-[#080D1B]/80 border border-[#F3F5F8]/8"
                          >
                            <span className="text-[#F3F5F8]/80">{row.item}</span>
                            <span className="text-[#FF7628]">{row.status}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {payView === 'auditoria' && (
                      <div className="p-4 rounded-xl bg-[#080D1B]/85 border border-[#F3F5F8]/8 space-y-2.5 text-[11px] font-mono text-[#F3F5F8]/75">
                        <div className="flex justify-between border-b border-[#F3F5F8]/8 pb-2">
                          <span className="text-[#8FB1FF]">Registro Imutável</span>
                          <span>Rastreabilidade Integral</span>
                        </div>
                        <p className="font-sans text-xs text-[#F3F5F8]/70 leading-relaxed">
                          Cada alteração de taxa, cálculo de retenção e confirmação de liquidação gera histórico auditável para fechamento contábil sem planilhas paralelas.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Subtle 3D Floating Accent Card */}
                  <div
                    className="hidden sm:block absolute -right-4 -bottom-5 px-4 py-3 rounded-xl glass-plane border-[#FF7628]/40"
                    style={{ transform: 'translateZ(36px)' }}
                  >
                    <div className="text-[10px] font-mono text-[#FF7628]">Arquitetura Fintech</div>
                    <div className="text-xs font-semibold text-[#F3F5F8] mt-0.5">
                      Zero planilhas de comissão
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2.5 text-xs text-[#F3F5F8]/55">
                  <span className="text-[#FF7628] font-medium">{paymentProduct.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{paymentProduct.status}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F3F5F8] leading-tight">
                  {paymentProduct.title}
                </h3>

                <p className="text-sm sm:text-base text-[#F3F5F8]/70 leading-relaxed">
                  {paymentProduct.summary}
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-[#F3F5F8]/80">
                  {paymentProduct.architectureHighlights.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#245BFF] font-bold mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap items-center gap-5">
                  <a
                    href={buildSwaliWhatsAppLink(paymentProduct.whatsappInquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Acompanhar evolução</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenContact('sistemas-personalizados')}
                    className="text-xs font-medium text-[#F3F5F8]/65 hover:text-[#F3F5F8] transition-colors cursor-pointer"
                  >
                    Solicitar versão sob medida
                  </button>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ==============================================================
              PRODUCT 2: PLATAFORMA DE GESTÃO DE PRESENÇA E CHAMADAS
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-[#111D36]/55 border border-[#F3F5F8]/10 p-6 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Product Details */}
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                <div className="flex items-center gap-2.5 text-xs text-[#F3F5F8]/55">
                  <span className="text-[#8FB1FF] font-medium">{presenceProduct.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{presenceProduct.status}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F3F5F8] leading-tight">
                  {presenceProduct.title}
                </h3>

                <p className="text-sm sm:text-base text-[#F3F5F8]/70 leading-relaxed">
                  {presenceProduct.summary}
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-[#F3F5F8]/80">
                  {presenceProduct.architectureHighlights.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#FF7628] font-bold mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap items-center gap-5">
                  <a
                    href={buildSwaliWhatsAppLink(presenceProduct.whatsappInquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#F3F5F8] bg-[#245BFF] hover:bg-[#1b4be0] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Acompanhar evolução</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenContact('sistemas-personalizados')}
                    className="text-xs font-medium text-[#F3F5F8]/65 hover:text-[#F3F5F8] transition-colors cursor-pointer"
                  >
                    Solicitar versão sob medida
                  </button>
                </div>
              </div>

              {/* 3D Queue & Totem Mockup */}
              <div className="lg:col-span-7 order-1 lg:order-2 scene-3d">
                <div
                  className="relative preserve-3d transition-transform duration-500 ease-out"
                  style={{ transform: 'rotateY(-10deg) rotateX(6deg)' }}
                >
                  <div className="rounded-2xl glass-plane p-5 sm:p-6 border-[#245BFF]/30">
                    {/* Display Header */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#F3F5F8]/10">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#245BFF]" />
                        <span className="text-xs font-semibold text-[#F3F5F8]">
                          Painel de Presença & Chamadas
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-[#FF7628]">
                        Sincronização Real-Time
                      </span>
                    </div>

                    {/* Interactive Preview Tabs */}
                    <div className="flex flex-wrap gap-1.5 mb-5" role="tablist" aria-label="Telas de gestão de presença">
                      {[
                        { id: 'painel' as const, label: 'Tela de Chamada' },
                        { id: 'totem' as const, label: 'Totem Recepção' },
                        { id: 'prioridades' as const, label: 'Regras de Fila' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={queueView === tab.id}
                          onClick={() => setQueueView(tab.id)}
                          className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                            queueView === tab.id
                              ? 'bg-[#FF7628] text-[#F3F5F8]'
                              : 'bg-[#080D1B]/70 text-[#F3F5F8]/65 hover:text-[#F3F5F8]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {queueView === 'painel' && (
                      <div className="grid grid-cols-12 gap-3.5">
                        {/* Featured Active Call Display */}
                        <div className="col-span-7 rounded-xl bg-[#080D1B]/85 border border-[#245BFF]/40 p-4 flex flex-col justify-between">
                          <div className="text-[10px] font-mono text-[#8FB1FF]">Chamada Atual</div>
                          <div className="my-3">
                            <div className="text-3xl font-display font-extrabold text-[#F3F5F8] tabular-nums tracking-tight">
                              P-014
                            </div>
                            <div className="text-xs font-semibold text-[#FF7628] mt-1">
                              Consultório 03 · Atendimento Prioritário
                            </div>
                          </div>
                          <div className="text-[10px] text-[#F3F5F8]/50">
                            Alerta visual e sonoro sincronizado
                          </div>
                        </div>

                        {/* Upcoming Queue */}
                        <div className="col-span-5 space-y-2">
                          <div className="text-[10px] font-mono text-[#F3F5F8]/55">Próximos na fila</div>
                          {[
                            { code: 'N-042', desk: 'Guichê 01' },
                            { code: 'P-015', desk: 'Sala 02' },
                            { code: 'N-043', desk: 'Triagem' },
                          ].map((q) => (
                            <div
                              key={q.code}
                              className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#080D1B]/75 border border-[#F3F5F8]/8 text-xs font-mono tabular-nums"
                            >
                              <span className="font-bold text-[#F3F5F8]">{q.code}</span>
                              <span className="text-[10px] text-[#F3F5F8]/60">{q.desk}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {queueView === 'totem' && (
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-4 rounded-xl bg-[#080D1B]/85 border border-[#245BFF]/35 space-y-1.5">
                          <div className="font-semibold text-[#F3F5F8]">Check-in Presencial</div>
                          <div className="text-[11px] text-[#F3F5F8]/65">
                            Confirmação rápida de chegada por CPF ou QR Code na recepção.
                          </div>
                        </div>
                        <div className="p-4 rounded-xl bg-[#080D1B]/85 border border-[#FF7628]/35 space-y-1.5">
                          <div className="font-semibold text-[#F3F5F8]">Emissão de Senha</div>
                          <div className="text-[11px] text-[#F3F5F8]/65">
                            Roteamento imediato para fila normal ou prioritária conforme regra local.
                          </div>
                        </div>
                      </div>
                    )}

                    {queueView === 'prioridades' && (
                      <div className="p-4 rounded-xl bg-[#080D1B]/85 border border-[#F3F5F8]/8 space-y-2 text-xs text-[#F3F5F8]/75">
                        <div className="font-mono text-[11px] text-[#8FB1FF]">
                          Controle Operacional Multi-Balcão
                        </div>
                        <p className="leading-relaxed">
                          Balanceamento entre filas prioritárias e convencionais, histórico de espera e visibilidade simultânea para recepção e coordenação.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Floating Companion Device Card */}
                  <div
                    className="hidden sm:block absolute -left-4 -bottom-5 px-4 py-3 rounded-xl glass-plane border-[#245BFF]/45"
                    style={{ transform: 'translateZ(36px)' }}
                  >
                    <div className="text-[10px] font-mono text-[#8FB1FF]">Multi-Tela</div>
                    <div className="text-xs font-semibold text-[#F3F5F8] mt-0.5">
                      Totem, TV e Balcão
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
