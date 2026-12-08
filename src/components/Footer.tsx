import React from 'react';
import { SWALI_CONFIG, buildSwaliWhatsAppLink } from '../config/company';
import { ActiveView } from './Header';
import { SwaliLogo } from './SwaliLogo';

interface FooterProps {
  onNavigate: (view: ActiveView, sectionHash?: string) => void;
  onSelectService?: (serviceId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectService }) => {
  return (
    <footer className="bg-[#060A15] text-[#F3F5F8]/65 border-t border-[#F3F5F8]/8 py-16 text-xs">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#F3F5F8]/8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <SwaliLogo size="md" />

            <p className="text-[#F3F5F8]/70 leading-relaxed max-w-sm">
              {SWALI_CONFIG.institutionalDescription}
            </p>

            <div className="pt-1 text-[#F3F5F8]/55 space-y-1 font-mono text-[11px]">
              <div>{SWALI_CONFIG.contacts.location}</div>
              <div>{SWALI_CONFIG.contacts.businessHours}</div>
              <div className="text-[#8FB1FF]">{SWALI_CONFIG.contacts.responseSLA}</div>
            </div>
          </div>

          {/* Soluções */}
          <div className="space-y-3">
            <div className="font-semibold text-[#F3F5F8] text-xs">
              Soluções
            </div>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('services');
                    onSelectService?.('sistemas-personalizados');
                  }}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Sistemas e plataformas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('services');
                    onSelectService?.('desenvolvimento-sites');
                  }}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Experiências digitais
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('services');
                    onSelectService?.('automacoes-integracoes');
                  }}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Automação e inteligência
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('services');
                    onSelectService?.('modernizacao-legados');
                  }}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Modernização de legados
                </button>
              </li>
            </ul>
          </div>

          {/* Institucional */}
          <div className="space-y-3">
            <div className="font-semibold text-[#F3F5F8] text-xs">
              Empresa
            </div>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', '#produtos')}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Produtos próprios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Sobre a SWALI
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Catálogo técnico completo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Política de privacidade
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#FF7628] transition-colors text-left cursor-pointer"
                >
                  Termos de uso
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-3">
            <div className="font-semibold text-[#F3F5F8] text-xs">
              Contato
            </div>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={buildSwaliWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF7628] hover:text-[#ff9152] font-medium transition-colors"
                >
                  WhatsApp: {SWALI_CONFIG.contacts.whatsappFormatted}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SWALI_CONFIG.contacts.primaryEmail}`}
                  className="hover:text-[#F3F5F8] transition-colors"
                >
                  {SWALI_CONFIG.contacts.primaryEmail}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#F3F5F8] transition-colors text-left cursor-pointer"
                >
                  Solicitar avaliação técnica
                </button>
              </li>
              <li>
                <a
                  href="/ask"
                  className="hover:text-[#F3F5F8] transition-colors"
                >
                  Central factual (/ask)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Legal & Freshness Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F3F5F8]/45">
          <div>
            © {new Date().getFullYear()} SWALI Tecnologia. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-3">
            <span>
              Atualizado em <time dateTime="2026-12-08">08/12/2026</time>
            </span>
            <span aria-hidden="true">·</span>
            <span>Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
