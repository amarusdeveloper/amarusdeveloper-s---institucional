import React, { useState } from 'react';
import { COMPANY_CONFIG } from '../config/company';

export type ActiveView = 'home' | 'services' | 'about' | 'contact';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: ActiveView, sectionHash?: string) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (sectionHash && view === 'home') {
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Wordmark (Single Text Element) */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
            aria-label="Amaru Tecnologia - Ir para a página inicial"
          >
            <div className="w-9 h-9 rounded bg-slate-900 border border-slate-700 flex items-center justify-center font-bold text-blue-500 shadow-inner group-hover:border-blue-500 transition-colors">
              <span className="text-lg tracking-tighter">A</span>
            </div>
            <div className="whitespace-nowrap shrink-0">
              <span className="text-xl font-bold tracking-tight text-white block">
                {COMPANY_CONFIG.brandName}
              </span>
            </div>
          </button>

          {/* Zone 2: Navigation Links (Single-Line Text Links) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Navegação Principal">
            <button
              onClick={() => handleNavClick('home')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'home'
                  ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-500'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'services'
                  ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-500'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Soluções & Serviços
            </button>
            <button
              onClick={() => handleNavClick('home', '#segmentos')}
              className="text-slate-400 hover:text-slate-200 whitespace-nowrap shrink-0 transition-colors py-1"
            >
              Segmentos
            </button>
            <button
              onClick={() => handleNavClick('home', '#produtos-proprios')}
              className="text-slate-400 hover:text-slate-200 whitespace-nowrap shrink-0 transition-colors py-1"
            >
              Produtos Próprios
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'about'
                  ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-500'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sobre a Amaru
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'contact'
                  ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-500'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Contato
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-900/40"
            >
              Solicitar Proposta
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white rounded-md hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 pt-3 pb-6 space-y-2">
          <button
            onClick={() => handleNavClick('home')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-slate-200 hover:bg-slate-900"
          >
            Início
          </button>
          <button
            onClick={() => handleNavClick('services')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-slate-200 hover:bg-slate-900"
          >
            Soluções & Serviços
          </button>
          <button
            onClick={() => handleNavClick('home', '#segmentos')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-slate-200 hover:bg-slate-900"
          >
            Segmentos Atendidos
          </button>
          <button
            onClick={() => handleNavClick('home', '#produtos-proprios')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-slate-200 hover:bg-slate-900"
          >
            Produtos SaaS Próprios
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-slate-200 hover:bg-slate-900"
          >
            Sobre a Amaru
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-slate-200 hover:bg-slate-900"
          >
            Falar com a Equipe
          </button>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-2.5 px-4 text-center text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded"
            >
              Solicitar Proposta Comercial
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
