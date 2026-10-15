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
    <footer className="bg-[#211A2C] text-[#F7F3EB]/70 border-t border-[#3D3A44]/60 py-16 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#3D3A44]/60">
          
          {/* Brand Column (Col Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <SwaliLogo size="md" />

            <p className="text-[#F7F3EB]/80 leading-relaxed max-w-sm mt-3">
              {SWALI_CONFIG.institutionalDescription}
            </p>

            <div className="pt-2 text-[#F7F3EB]/60 space-y-1 font-mono text-[11px]">
              <div>{SWALI_CONFIG.contacts.location}</div>
              <div>Horário: {SWALI_CONFIG.contacts.businessHours}</div>
              <div className="text-[#B7A5FF]">{SWALI_CONFIG.contacts.responseSLA}</div>
            </div>
          </div>

          {/* Col 1: Principais Serviços */}
          <div className="space-y-3">
            <div className="font-bold font-mono text-[#F7F3EB] uppercase tracking-wider text-[11px]">
              Serviços de Tecnologia
            </div>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => {
                    onNavigate('service-detail');
                    onSelectService?.('desenvolvimento-sites');
                  }}
                  className="hover:text-[#FF6B35] transition-colors text-left"
                >
                  Desenvolvimento de Sites
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    onNavigate('service-detail');
                    onSelectService?.('sistemas-personalizados');
                  }}
                  className="hover:text-[#FF6B35] transition-colors text-left"
                >
                  Sistemas Personalizados
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    onNavigate('service-detail');
                    onSelectService?.('refatoracao-codigo');
                  }}
                  className="hover:text-[#FF6B35] transition-colors text-left"
                >
                  Refatoração de Código
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    onNavigate('service-detail');
                    onSelectService?.('auditoria-revisao-sites');
                  }}
                  className="hover:text-[#FF6B35] transition-colors text-left"
                >
                  Auditoria Técnica de Sites
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('legacy-modernization')}
                  className="hover:text-[#FF6B35] transition-colors text-left text-[#B7A5FF]"
                >
                  Modernização de Legados →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Empresa & Produtos */}
          <div className="space-y-3">
            <div className="font-bold font-mono text-[#F7F3EB] uppercase tracking-wider text-[11px]">
              Empresa & Produtos
            </div>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#FF6B35] transition-colors text-left"
                >
                  Sobre a SWALI
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('home', '#produtos-proprios')}
                  className="hover:text-[#FF6B35] transition-colors text-left"
                >
                  Produtos SaaS Próprios
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('home', '#faq')}
                  className="hover:text-[#FF6B35] transition-colors text-left"
                >
                  Perguntas Frequentes (FAQ)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#FF6B35] transition-colors text-left text-[#F7F3EB]/60"
                >
                  Política de Privacidade
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#FF6B35] transition-colors text-left text-[#F7F3EB]/60"
                >
                  Termos de Uso
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contatos Diretos */}
          <div className="space-y-3">
            <div className="font-bold font-mono text-[#F7F3EB] uppercase tracking-wider text-[11px]">
              Canais Diretos
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href={buildSwaliWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF6B35] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-[#FF6B35]">›</span>
                  <span>WhatsApp: {SWALI_CONFIG.contacts.whatsappFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SWALI_CONFIG.contacts.primaryEmail}`}
                  className="hover:text-[#FF6B35] transition-colors flex items-center gap-1.5"
                >
                  <span className="text-[#B7A5FF]">›</span>
                  <span>{SWALI_CONFIG.contacts.primaryEmail}</span>
                </a>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#FF6B35] transition-colors text-left flex items-center gap-1.5"
                >
                  <span className="text-[#FF6B35]">›</span>
                  <span>Formulário de Proposta</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#F7F3EB]/50 font-mono text-[11px]">
          <div>
            © {new Date().getFullYear()} SWALI Tecnologia. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <span>Privacidade & LGPD respeitadas</span>
            <span>·</span>
            <span>Atendimento comercial em todo o território nacional</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
