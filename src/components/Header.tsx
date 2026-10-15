import React, { useState } from 'react';
import { SWALI_CONFIG } from '../config/company';
import { SwaliLogo } from './SwaliLogo';

export type ActiveView = 'home' | 'services' | 'service-detail' | 'legacy-modernization' | 'about' | 'contact' | 'privacy' | 'terms';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onSelectService?: (serviceId: string) => void;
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
    <header className="sticky top-0 z-50 bg-[#211A2C]/95 backdrop-blur-md border-b border-[#3D3A44]/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Single Brand Element Wordmark & Symbol */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] rounded-sm py-1"
            aria-label="SWALI Tecnologia - Ir para a página inicial"
          >
            <SwaliLogo size="md" />
          </button>

          {/* Zone 2: Navigation Links (Single-Line, Whitespace-Nowrap) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium" aria-label="Navegação Principal">
            <button
              onClick={() => handleNavClick('home')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'home'
                  ? 'text-[#F7F3EB] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FF6B35]'
                  : 'text-[#F7F3EB]/70 hover:text-[#F7F3EB]'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'services' || activeView === 'service-detail'
                  ? 'text-[#F7F3EB] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FF6B35]'
                  : 'text-[#F7F3EB]/70 hover:text-[#F7F3EB]'
              }`}
            >
              Catálogo de Serviços
            </button>
            <button
              onClick={() => handleNavClick('legacy-modernization')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'legacy-modernization'
                  ? 'text-[#F7F3EB] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FF6B35]'
                  : 'text-[#F7F3EB]/70 hover:text-[#F7F3EB]'
              }`}
            >
              Sistemas Legados & Refatoração
            </button>
            <button
              onClick={() => handleNavClick('home', '#produtos-proprios')}
              className="text-[#F7F3EB]/70 hover:text-[#F7F3EB] whitespace-nowrap shrink-0 transition-colors py-1"
            >
              Produtos Próprios
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'about'
                  ? 'text-[#F7F3EB] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FF6B35]'
                  : 'text-[#F7F3EB]/70 hover:text-[#F7F3EB]'
              }`}
            >
              Sobre a SWALI
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                activeView === 'contact'
                  ? 'text-[#F7F3EB] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FF6B35]'
                  : 'text-[#F7F3EB]/70 hover:text-[#F7F3EB]'
              }`}
            >
              Contato
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-white bg-[#FF6B35] hover:bg-[#e85a26] active:bg-[#d44e1d] rounded transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-[#FF6B35]/20"
            >
              Conversar sobre meu projeto
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#F7F3EB]/70 hover:text-white rounded-md hover:bg-[#29272E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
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
        <div className="lg:hidden border-t border-[#3D3A44] bg-[#211A2C] px-4 pt-3 pb-6 space-y-2">
          <button
            onClick={() => handleNavClick('home')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-[#F7F3EB] hover:bg-[#29272E]"
          >
            Início
          </button>
          <button
            onClick={() => handleNavClick('services')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-[#F7F3EB] hover:bg-[#29272E]"
          >
            Catálogo de Serviços
          </button>
          <button
            onClick={() => handleNavClick('legacy-modernization')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-[#F7F3EB] hover:bg-[#29272E]"
          >
            Sistemas Legados & Refatoração
          </button>
          <button
            onClick={() => handleNavClick('home', '#produtos-proprios')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-[#F7F3EB] hover:bg-[#29272E]"
          >
            Produtos SaaS Próprios
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-[#F7F3EB] hover:bg-[#29272E]"
          >
            Sobre a SWALI
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="block w-full text-left py-2.5 px-3 rounded text-sm font-medium text-[#F7F3EB] hover:bg-[#29272E]"
          >
            Falar com a Equipe
          </button>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-2.5 px-4 text-center text-sm font-semibold text-white bg-[#FF6B35] hover:bg-[#e85a26] rounded shadow-md"
            >
              Conversar sobre meu projeto
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
