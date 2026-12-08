import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers, Monitor, Cpu } from 'lucide-react';

interface SolutionsShowcaseProps {
  onSelectService: (serviceId: string) => void;
  onViewAllServices: () => void;
}

export const SolutionsShowcase: React.FC<SolutionsShowcaseProps> = ({
  onSelectService,
  onViewAllServices,
}) => {
  const [activeLayer01, setActiveLayer01] = useState<number>(2);
  const [activeMode02, setActiveMode02] = useState<'desktop' | 'mobile' | 'seo'>('desktop');
  const [activeNode03, setActiveNode03] = useState<'apis' | 'engine' | 'ai'>('engine');

  return (
    <section
      id="solucoes"
      aria-labelledby="solucoes-heading"
      className="relative py-24 sm:py-32 bg-[#080D1B] border-t border-[#F3F5F8]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl space-y-4">
            <div className="text-xs font-medium tracking-wide text-[#FF7628]">
              O que construímos
            </div>
            <h2
              id="solucoes-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F3F5F8] leading-[1.08]"
            >
              Três frentes de engenharia para transformar operações em software.
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllServices}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F3F5F8]/80 hover:text-[#FF7628] transition-colors whitespace-nowrap self-start lg:self-end pb-1 border-b border-[#F3F5F8]/20 hover:border-[#FF7628] cursor-pointer"
          >
            <span>Explorar catálogo técnico completo</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Three Grand Visual Experiences */}
        <div className="space-y-24 lg:space-y-32">
          {/* ==============================================================
              01 — SISTEMAS E PLATAFORMAS (Layered 3D Translucent Glass Panes)
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
          >
            {/* Copy */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3 text-sm font-mono text-[#F3F5F8]/55 tabular-nums">
                <span className="text-[#245BFF] font-bold">01</span>
                <span aria-hidden="true">—</span>
                <span>Sistemas e plataformas</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F3F5F8] leading-tight">
                Sistemas sob medida e plataformas empresariais.
              </h3>

              <p className="text-base text-[#F3F5F8]/70 leading-relaxed">
                Aplicações web, sistemas personalizados, dashboards e soluções empresariais moldadas à regra do seu negócio — da criação do zero à modernização segura de sistemas legados.
              </p>

              {/* Interactive Layer Selector */}
              <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Camadas de sistemas">
                {[
                  { id: 0, label: 'Banco & Permissões' },
                  { id: 1, label: 'Regras de Negócio' },
                  { id: 2, label: 'Painel Operacional' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeLayer01 === tab.id}
                    onClick={() => setActiveLayer01(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      activeLayer01 === tab.id
                        ? 'bg-[#245BFF] text-[#F3F5F8] shadow-[0_8px_20px_-6px_rgba(36,91,255,0.65)]'
                        : 'bg-[#111D36] text-[#F3F5F8]/70 hover:text-[#F3F5F8] border border-[#F3F5F8]/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onSelectService('sistemas-personalizados')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF7628] hover:text-[#ff8f4f] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Projetar meu sistema</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectService('modernizacao-legados')}
                  className="text-xs font-medium text-[#F3F5F8]/60 hover:text-[#F3F5F8] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Refatoração e modernização →
                </button>
              </div>
            </div>

            {/* 3D Layered Glass Planes Stage */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-[#111D36]/45 border border-[#F3F5F8]/10 p-6 sm:p-10 min-h-[360px] sm:min-h-[430px] flex items-center justify-center overflow-hidden scene-3d">
                {/* Volumetric lighting */}
                <div
                  className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#245BFF]/22 blur-[95px]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-20 -left-12 w-64 h-64 rounded-full bg-[#FF7628]/16 blur-[90px]"
                  aria-hidden="true"
                />

                {/* 3D Isometric Stacked Glass Interface Stack */}
                <div
                  className="relative w-full max-w-[440px] h-[270px] sm:h-[310px] preserve-3d transition-transform duration-500 ease-out"
                  style={{ transform: 'rotateY(-16deg) rotateX(10deg)' }}
                >
                  {/* Back Plane: Database & Access */}
                  <div
                    onClick={() => setActiveLayer01(0)}
                    className={`absolute inset-0 rounded-xl p-5 cursor-pointer transition-all duration-500 ease-out glass-plane ${
                      activeLayer01 === 0 ? 'ring-1 ring-[#FF7628]/70' : 'opacity-75 hover:opacity-95'
                    }`}
                    style={{
                      transform:
                        activeLayer01 === 0
                          ? 'translate3d(-18px, -22px, 56px)'
                          : 'translate3d(-34px, -26px, -45px)',
                      borderColor: activeLayer01 === 0 ? 'rgba(255,118,40,0.65)' : 'rgba(36,91,255,0.28)',
                    }}
                  >
                    <div className="flex items-center justify-between border-b border-[#F3F5F8]/10 pb-3 mb-4">
                      <span className="text-xs font-semibold text-[#F3F5F8]">Camada de Dados & RBAC</span>
                      <Layers className="w-4 h-4 text-[#FF7628]" />
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[11px] font-mono text-[#F3F5F8]/75">
                      <div className="p-3 rounded-lg bg-[#080D1B]/70 border border-[#F3F5F8]/8">
                        <div className="text-[#245BFF] font-semibold mb-1">Perfis</div>
                        <div>Gestão · Operação · Auditoria</div>
                      </div>
                      <div className="p-3 rounded-lg bg-[#080D1B]/70 border border-[#F3F5F8]/8">
                        <div className="text-[#FF7628] font-semibold mb-1">Integridade</div>
                        <div>Logs rastreáveis por evento</div>
                      </div>
                    </div>
                  </div>

                  {/* Middle Plane: Business Rules Engine */}
                  <div
                    onClick={() => setActiveLayer01(1)}
                    className={`absolute inset-0 rounded-xl p-5 cursor-pointer transition-all duration-500 ease-out glass-plane ${
                      activeLayer01 === 1 ? 'ring-1 ring-[#245BFF]/80' : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      transform:
                        activeLayer01 === 1
                          ? 'translate3d(0px, 0px, 60px)'
                          : 'translate3d(-10px, -6px, 0px)',
                      borderColor: activeLayer01 === 1 ? 'rgba(36,91,255,0.8)' : 'rgba(243,245,248,0.14)',
                    }}
                  >
                    <div className="flex items-center justify-between border-b border-[#F3F5F8]/10 pb-3 mb-4">
                      <span className="text-xs font-semibold text-[#F3F5F8]">Fluxo & Regras de Negócio</span>
                      <span className="text-[11px] font-mono text-[#8FB1FF]">Arquitetura Modular</span>
                    </div>
                    <div className="space-y-2.5">
                      {[
                        { label: 'Validação de pedidos e aprovações', width: '88%', color: '#245BFF' },
                        { label: 'Faturamento e conciliação de repasses', width: '74%', color: '#FF7628' },
                        { label: 'Relatórios operacionais exportáveis', width: '66%', color: '#8FB1FF' },
                      ].map((row) => (
                        <div key={row.label} className="space-y-1.5">
                          <div className="text-[11px] text-[#F3F5F8]/75">{row.label}</div>
                          <div className="h-1.5 rounded-full bg-[#080D1B]/80 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: row.width, backgroundColor: row.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Front Plane: Operational Dashboard */}
                  <div
                    onClick={() => setActiveLayer01(2)}
                    className={`absolute inset-0 rounded-xl p-5 cursor-pointer transition-all duration-500 ease-out glass-plane ${
                      activeLayer01 === 2 ? 'ring-1 ring-[#245BFF]/85' : 'opacity-70 hover:opacity-95'
                    }`}
                    style={{
                      transform:
                        activeLayer01 === 2
                          ? 'translate3d(24px, 24px, 68px)'
                          : 'translate3d(28px, 26px, -25px)',
                      borderColor: activeLayer01 === 2 ? 'rgba(36,91,255,0.85)' : 'rgba(243,245,248,0.12)',
                    }}
                  >
                    <div className="flex items-center justify-between border-b border-[#F3F5F8]/10 pb-3 mb-4">
                      <span className="text-xs font-semibold text-[#F3F5F8]">Painel de Gestão</span>
                      <span className="text-[11px] font-mono text-[#FF7628]">Interface Web</span>
                    </div>

                    {/* Visual Analytical Bars & Curves (Pure structural UI demonstration) */}
                    <div className="grid grid-cols-12 gap-3 items-end h-[135px] sm:h-[155px] pt-2">
                      <div className="col-span-7 h-full rounded-lg bg-[#080D1B]/75 border border-[#F3F5F8]/8 p-3 flex flex-col justify-between">
                        <div className="text-[10px] font-mono text-[#F3F5F8]/55">Fluxo Operacional</div>
                        <svg viewBox="0 0 200 72" className="w-full h-20" aria-hidden="true">
                          <defs>
                            <linearGradient id="curveFill01" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#245BFF" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#245BFF" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 58 C 30 52, 48 34, 78 38 C 108 42, 130 16, 162 20 C 180 22, 190 10, 200 8 L 200 72 L 0 72 Z"
                            fill="url(#curveFill01)"
                          />
                          <path
                            d="M0 58 C 30 52, 48 34, 78 38 C 108 42, 130 16, 162 20 C 180 22, 190 10, 200 8"
                            fill="none"
                            stroke="#245BFF"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                          <circle cx="162" cy="20" r="4" fill="#FF7628" />
                        </svg>
                      </div>

                      <div className="col-span-5 h-full rounded-lg bg-[#080D1B]/75 border border-[#F3F5F8]/8 p-3 flex flex-col justify-between">
                        <div className="text-[10px] font-mono text-[#F3F5F8]/55">Módulos</div>
                        <div className="flex items-end justify-between gap-1.5 h-20 pt-2">
                          {[44, 68, 54, 86, 62, 94].map((h, i) => (
                            <div
                              key={i}
                              className="w-full rounded-t"
                              style={{
                                height: `${h}%`,
                                background: i === 5 ? '#FF7628' : 'rgba(36, 91, 255, 0.72)',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ==============================================================
              02 — EXPERIÊNCIAS DIGITAIS (3D Editorial Viewport & Performance)
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
          >
            {/* 3D Interactive Viewport Composition (Left on Desktop for editorial rhythm) */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="relative rounded-2xl bg-[#111D36]/45 border border-[#F3F5F8]/10 p-6 sm:p-10 min-h-[360px] sm:min-h-[430px] flex items-center justify-center overflow-hidden scene-3d">
                <div
                  className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full bg-[#FF7628]/16 blur-[100px]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-24 right-0 w-72 h-72 rounded-full bg-[#245BFF]/22 blur-[100px]"
                  aria-hidden="true"
                />

                <div
                  className="relative w-full max-w-[460px] preserve-3d transition-transform duration-500 ease-out"
                  style={{
                    transform:
                      activeMode02 === 'mobile'
                        ? 'rotateY(12deg) rotateX(6deg)'
                        : activeMode02 === 'seo'
                        ? 'rotateY(4deg) rotateX(14deg)'
                        : 'rotateY(16deg) rotateX(8deg)',
                  }}
                >
                  {/* Primary Desktop Editorial Frame */}
                  <div className="rounded-xl glass-plane p-5 border-[#F3F5F8]/14">
                    {/* Browser Chrome */}
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#F3F5F8]/10">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F3F5F8]/20" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F3F5F8]/20" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF7628]/80" />
                      </div>
                      <span className="text-[10px] font-mono text-[#F3F5F8]/50">
                        arquitetura-digital.swali
                      </span>
                      <Monitor className="w-3.5 h-3.5 text-[#245BFF]" />
                    </div>

                    {activeMode02 === 'seo' ? (
                      <div className="space-y-3 py-1 font-mono text-[11px]">
                        <div className="p-3 rounded-lg bg-[#080D1B]/80 border border-[#245BFF]/30">
                          <div className="text-[#8FB1FF] mb-1">HTML Semântico & Schema.org</div>
                          <div className="text-[#F3F5F8]/70">
                            Estrutura indexável para buscadores e motores de IA.
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2.5 text-center">
                          {[
                            { label: 'LCP', value: '< 2,5s' },
                            { label: 'CLS', value: '0.00' },
                            { label: 'A11y', value: 'AA' },
                          ].map((m) => (
                            <div
                              key={m.label}
                              className="p-2.5 rounded-lg bg-[#080D1B]/80 border border-[#F3F5F8]/10"
                            >
                              <div className="text-[10px] text-[#F3F5F8]/50">{m.label}</div>
                              <div className="text-sm font-bold text-[#FF7628] tabular-nums mt-0.5">
                                {m.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-7 space-y-3">
                          <div className="h-2 w-20 rounded-full bg-[#FF7628]/80" />
                          <div className="space-y-1.5">
                            <div className="h-3.5 w-full rounded bg-[#F3F5F8]/85" />
                            <div className="h-3.5 w-4/5 rounded bg-[#F3F5F8]/60" />
                          </div>
                          <div className="space-y-1 pt-1">
                            <div className="h-2 w-full rounded bg-[#F3F5F8]/20" />
                            <div className="h-2 w-5/6 rounded bg-[#F3F5F8]/20" />
                          </div>
                          <div className="pt-2 flex gap-2">
                            <div className="h-7 w-24 rounded-md bg-[#FF7628]" />
                            <div className="h-7 w-20 rounded-md border border-[#F3F5F8]/20" />
                          </div>
                        </div>
                        <div className="col-span-5 h-32 rounded-lg bg-gradient-to-br from-[#245BFF]/30 via-[#111D36] to-[#FF7628]/25 border border-[#F3F5F8]/12 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full border-2 border-[#245BFF]/70 flex items-center justify-center">
                            <div className="w-7 h-7 rounded-full border-2 border-[#FF7628]" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Floating Companion Mobile Frame in 3D foreground */}
                  <div
                    className={`hidden sm:block absolute -right-6 -bottom-8 w-36 rounded-xl glass-plane p-3.5 border-[#245BFF]/45 transition-all duration-500 ${
                      activeMode02 === 'mobile' ? 'scale-110 ring-1 ring-[#FF7628]/70' : ''
                    }`}
                    style={{ transform: 'translateZ(52px)' }}
                  >
                    <div className="w-8 h-1 rounded-full bg-[#F3F5F8]/25 mx-auto mb-3" />
                    <div className="space-y-2">
                      <div className="h-1.5 w-12 rounded bg-[#FF7628]" />
                      <div className="h-2.5 w-full rounded bg-[#F3F5F8]/80" />
                      <div className="h-2.5 w-3/4 rounded bg-[#F3F5F8]/55" />
                      <div className="h-12 w-full rounded-md bg-gradient-to-tr from-[#245BFF]/35 to-[#FF7628]/25 border border-[#F3F5F8]/10 mt-2" />
                      <div className="h-5 w-full rounded bg-[#245BFF]/85" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <div className="flex items-center gap-3 text-sm font-mono text-[#F3F5F8]/55 tabular-nums">
                <span className="text-[#FF7628] font-bold">02</span>
                <span aria-hidden="true">—</span>
                <span>Experiências digitais</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F3F5F8] leading-tight">
                Sites profissionais e interfaces digitais memoráveis.
              </h3>

              <p className="text-base text-[#F3F5F8]/70 leading-relaxed">
                Sites profissionais, landing pages e interfaces digitais de alta qualidade — com arquitetura editorial, carregamento veloz, responsividade absoluta e SEO técnico real.
              </p>

              {/* Interactive Viewport Switcher */}
              <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Modos de visualização">
                {[
                  { id: 'desktop' as const, label: 'Editorial Web' },
                  { id: 'mobile' as const, label: 'Mobile First' },
                  { id: 'seo' as const, label: 'Performance & SEO' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeMode02 === tab.id}
                    onClick={() => setActiveMode02(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      activeMode02 === tab.id
                        ? 'bg-[#FF7628] text-[#F3F5F8] shadow-[0_8px_20px_-6px_rgba(255,118,40,0.6)]'
                        : 'bg-[#111D36] text-[#F3F5F8]/70 hover:text-[#F3F5F8] border border-[#F3F5F8]/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onSelectService('desenvolvimento-sites')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF7628] hover:text-[#ff8f4f] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Criar experiência digital</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectService('auditoria-revisao-sites')}
                  className="text-xs font-medium text-[#F3F5F8]/60 hover:text-[#F3F5F8] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Auditoria técnica de site →
                </button>
              </div>
            </div>
          </motion.article>

          {/* ==============================================================
              03 — AUTOMAÇÃO E INTELIGÊNCIA (Spatial 3D Pipeline & AI Nodes)
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
          >
            {/* Copy */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3 text-sm font-mono text-[#F3F5F8]/55 tabular-nums">
                <span className="text-[#245BFF] font-bold">03</span>
                <span aria-hidden="true">—</span>
                <span>Automação e inteligência</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F3F5F8] leading-tight">
                Integrações, APIs e inteligência artificial aplicada.
              </h3>

              <p className="text-base text-[#F3F5F8]/70 leading-relaxed">
                Integrações, APIs, automações inteligentes e aplicações de IA para conectar ferramentas, eliminar retrabalho manual e dar escala real à sua operação.
              </p>

              {/* Node Focus Selector */}
              <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Camadas de automação">
                {[
                  { id: 'apis' as const, label: 'APIs & Webhooks' },
                  { id: 'engine' as const, label: 'Orquestração' },
                  { id: 'ai' as const, label: 'IA Aplicada' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeNode03 === tab.id}
                    onClick={() => setActiveNode03(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      activeNode03 === tab.id
                        ? 'bg-[#245BFF] text-[#F3F5F8] shadow-[0_8px_20px_-6px_rgba(36,91,255,0.65)]'
                        : 'bg-[#111D36] text-[#F3F5F8]/70 hover:text-[#F3F5F8] border border-[#F3F5F8]/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onSelectService('automacoes-integracoes')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF7628] hover:text-[#ff8f4f] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Automatizar minha operação</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* 3D Spatial Pipeline Matrix */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-[#111D36]/45 border border-[#F3F5F8]/10 p-6 sm:p-10 min-h-[360px] sm:min-h-[430px] flex items-center justify-center overflow-hidden scene-3d">
                <div
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#245BFF]/20 blur-[105px]"
                  aria-hidden="true"
                />

                <div
                  className="relative w-full max-w-[460px] preserve-3d transition-transform duration-500 ease-out"
                  style={{ transform: 'rotateX(14deg) rotateY(-10deg)' }}
                >
                  {/* Connecting SVG Conduits */}
                  <svg
                    viewBox="0 0 460 260"
                    className="w-full h-auto block"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="pipeBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#245BFF" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#245BFF" stopOpacity="1" />
                        <stop offset="100%" stopColor="#FF7628" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>
                    {/* Base Isometric Grid Lines */}
                    <path
                      d="M40 210 L230 245 L420 210 L230 175 Z"
                      fill="rgba(17,29,54,0.65)"
                      stroke="rgba(36,91,255,0.28)"
                      strokeWidth="1"
                    />
                    {/* Signal Lines */}
                    <path
                      d="M95 128 C 145 128, 155 128, 198 128"
                      fill="none"
                      stroke="url(#pipeBlue)"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                    />
                    <path
                      d="M262 128 C 305 128, 315 128, 365 128"
                      fill="none"
                      stroke="url(#pipeBlue)"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                    />
                  </svg>

                  {/* 3 Floating Spatial Nodes Overlaid on the Isometric Stage */}
                  <div className="absolute inset-0 flex items-center justify-between gap-3 sm:gap-4 px-1 sm:px-3">
                    {/* Node 1: APIs */}
                    <button
                      type="button"
                      onClick={() => setActiveNode03('apis')}
                      className={`w-[30%] rounded-xl p-3.5 sm:p-4 text-left glass-plane transition-all duration-300 cursor-pointer ${
                        activeNode03 === 'apis'
                          ? 'ring-1 ring-[#245BFF] -translate-y-2'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-[#8FB1FF] mb-1.5">Entrada</div>
                      <div className="text-xs sm:text-sm font-bold text-[#F3F5F8] leading-snug">
                        APIs & CRM
                      </div>
                      <div className="text-[10px] text-[#F3F5F8]/60 mt-1.5 hidden sm:block">
                        ERP, pagamentos e WhatsApp
                      </div>
                    </button>

                    {/* Node 2: Central Orchestration Core */}
                    <button
                      type="button"
                      onClick={() => setActiveNode03('engine')}
                      className={`w-[34%] rounded-xl p-4 sm:p-5 text-left glass-plane transition-all duration-300 cursor-pointer ${
                        activeNode03 === 'engine'
                          ? 'ring-1 ring-[#FF7628] -translate-y-3 shadow-[0_20px_45px_-12px_rgba(255,118,40,0.35)]'
                          : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono text-[#FF7628]">Núcleo</span>
                        <Cpu className="w-4 h-4 text-[#FF7628]" />
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#F3F5F8] leading-snug">
                        Orquestração
                      </div>
                      <div className="text-[10px] text-[#F3F5F8]/65 mt-1.5 hidden sm:block">
                        Filas, validações e reprocessamento seguro
                      </div>
                    </button>

                    {/* Node 3: Applied AI */}
                    <button
                      type="button"
                      onClick={() => setActiveNode03('ai')}
                      className={`w-[30%] rounded-xl p-3.5 sm:p-4 text-left glass-plane transition-all duration-300 cursor-pointer ${
                        activeNode03 === 'ai'
                          ? 'ring-1 ring-[#245BFF] -translate-y-2'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-[#8FB1FF] mb-1.5">Saída</div>
                      <div className="text-xs sm:text-sm font-bold text-[#F3F5F8] leading-snug">
                        IA Aplicada
                      </div>
                      <div className="text-[10px] text-[#F3F5F8]/60 mt-1.5 hidden sm:block">
                        Extração, triagem e resposta automática
                      </div>
                    </button>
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
