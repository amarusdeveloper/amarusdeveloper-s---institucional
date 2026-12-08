import React, { useState, useEffect } from 'react';
import { SwaliLogo } from './SwaliLogo';
import { Menu, X } from 'lucide-react';

export type ActiveView = 'home' | 'services' | 'service-detail' | 'legacy-modernization' | 'about' | 'contact' | 'privacy' | 'terms';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onSelectService?: (serviceId: string) => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (view: ActiveView, sectionHash?: string) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    if (sectionHash && view === 'home') {
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080D1B]/90 backdrop-blur-xl border-b border-[#F3F5F8]/8'
          : 'bg-[#080D1B]/65 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between gap-8 h-18 sm:h-20">
          {/* Zone 1: Brand wordmark (single-line) */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7628] rounded-lg py-1"
            aria-label="SWALI Tecnologia — Página inicial"
          >
            <SwaliLogo size="md" />
          </button>

          {/* Zone 2: Minimalist single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-8 text-sm font-medium"
            aria-label="Navegação Principal"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home', '#solucoes')}
              className="whitespace-nowrap shrink-0 text-[#F3F5F8]/75 hover:text-[#F3F5F8] transition-colors py-1"
            >
              Soluções
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', '#produtos')}
              className="whitespace-nowrap shrink-0 text-[#F3F5F8]/75 hover:text-[#F3F5F8] transition-colors py-1"
            >
              Produtos
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', '#abordagem')}
              className="whitespace-nowrap shrink-0 text-[#F3F5F8]/75 hover:text-[#F3F5F8] transition-colors py-1"
            >
              Abordagem
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('services')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
                activeView === 'services' || activeView === 'service-detail'
                  ? 'text-[#F3F5F8] font-semibold'
                  : 'text-[#F3F5F8]/75 hover:text-[#F3F5F8]'
              }`}
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
                activeView === 'about'
                  ? 'text-[#F3F5F8] font-semibold'
                  : 'text-[#F3F5F8]/75 hover:text-[#F3F5F8]'
              }`}
            >
              Sobre
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(255,118,40,0.45)] hover:-translate-y-0.5 cursor-pointer"
            >
              Fale com a SWALI
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F3F5F8] hover:bg-[#111D36] transition-colors"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080D1B]/98 border-t border-[#F3F5F8]/10 px-5 py-6 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('home', '#solucoes')}
            className="block w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#F3F5F8]/85 hover:bg-[#111D36] hover:text-[#F3F5F8]"
          >
            Soluções
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', '#produtos')}
            className="block w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#F3F5F8]/85 hover:bg-[#111D36] hover:text-[#F3F5F8]"
          >
            Produtos
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', '#abordagem')}
            className="block w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#F3F5F8]/85 hover:bg-[#111D36] hover:text-[#F3F5F8]"
          >
            Abordagem
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('services')}
            className="block w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#F3F5F8]/85 hover:bg-[#111D36] hover:text-[#F3F5F8]"
          >
            Catálogo de Serviços
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('about')}
            className="block w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#F3F5F8]/85 hover:bg-[#111D36] hover:text-[#F3F5F8]"
          >
            Sobre a SWALI
          </button>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-3.5 px-5 text-sm font-semibold text-[#F3F5F8] bg-[#FF7628] hover:bg-[#e8651a] rounded-lg transition-colors"
            >
              Fale com a SWALI
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
