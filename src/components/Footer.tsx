import React from 'react';
import { COMPANY_CONFIG, buildWhatsAppLink } from '../config/company';
import { ActiveView } from './Header';

interface FooterProps {
  onNavigate: (view: ActiveView, sectionHash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-slate-900 border border-slate-700 flex items-center justify-center font-bold text-blue-500">
                A
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {COMPANY_CONFIG.brandName}
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_CONFIG.tagline}
            </p>

            <div className="pt-2 text-slate-400 space-y-1">
              <div>{COMPANY_CONFIG.contacts.location}</div>
              <div>Horário: {COMPANY_CONFIG.contacts.businessHours}</div>
            </div>
          </div>

          {/* Nav Col 1: Soluções */}
          <div className="space-y-3">
            <div className="font-bold text-white uppercase tracking-wider text-[11px]">
              Soluções & Serviços
            </div>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors text-left"
                >
                  Sites e Presença Digital
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors text-left"
                >
                  Sistemas Sob Medida
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors text-left"
                >
                  Inteligência Artificial & Automação
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors text-left"
                >
                  Atendimento & Filas
                </button>
              </li>
            </ul>
          </div>

          {/* Nav Col 2: Segmentos e Produtos */}
          <div className="space-y-3">
            <div className="font-bold text-white uppercase tracking-wider text-[11px]">
              Setores & Produtos
            </div>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('home', '#segmentos')}
                  className="hover:text-white transition-colors text-left"
                >
                  Clínicas & Consultórios
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('home', '#segmentos')}
                  className="hover:text-white transition-colors text-left"
                >
                  Barbearias & Salões
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('home', '#segmentos')}
                  className="hover:text-white transition-colors text-left"
                >
                  Comércio & Prestadores
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('home', '#produtos-proprios')}
                  className="hover:text-white transition-colors text-left"
                >
                  Plataformas SaaS Próprias
                </button>
              </li>
            </ul>
          </div>

          {/* Nav Col 3: Contatos Diretos */}
          <div className="space-y-3">
            <div className="font-bold text-white uppercase tracking-wider text-[11px]">
              Canais Comerciais
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-blue-400">›</span>
                  <span>WhatsApp: {COMPANY_CONFIG.contacts.whatsappFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_CONFIG.contacts.primaryEmail}`}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-blue-400">›</span>
                  <span>{COMPANY_CONFIG.contacts.primaryEmail}</span>
                </a>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <span className="text-blue-400">›</span>
                  <span>Formulário de Especificação</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <span className="text-blue-400">›</span>
                  <span>Sobre a Amaru</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400">
          <div>
            © {new Date().getFullYear()} {COMPANY_CONFIG.legalName}. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-6">
            <span>Privacidade & Dados respeitados</span>
            <span>·</span>
            <span>Atendimento comercial em todo o território nacional</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
