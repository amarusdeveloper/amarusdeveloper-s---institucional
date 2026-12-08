/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header, ActiveView } from './components/Header';
import { Hero } from './components/Hero';
import { SolutionsShowcase } from './components/SolutionsShowcase';
import { ProprietaryProducts3D } from './components/ProprietaryProducts3D';
import { ApproachSection } from './components/ApproachSection';
import { ConversionCTA } from './components/ConversionCTA';
import { ServicesDetailView } from './components/ServicesDetailView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { LegalView } from './components/LegalView';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [targetServiceId, setTargetServiceId] = useState<string | undefined>(undefined);

  const handleOpenContact = (serviceId?: string) => {
    setTargetServiceId(serviceId);
    setActiveView('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenServiceDetail = (serviceId?: string) => {
    setTargetServiceId(serviceId);
    setActiveView('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: ActiveView, sectionHash?: string) => {
    setActiveView(view);
    if (sectionHash && view === 'home') {
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080D1B] text-[#F3F5F8] flex flex-col font-sans selection:bg-[#245BFF] selection:text-[#F3F5F8]">
      {/* 1. Header */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        onSelectService={(serviceId) => handleOpenServiceDetail(serviceId)}
        onOpenContact={() => handleOpenContact()}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            {/* 2. Hero */}
            <Hero
              onOpenContact={() => handleOpenContact()}
              onExploreServices={() => {
                const el = document.querySelector('#solucoes');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleNavigate('services');
                }
              }}
            />

            {/* 3. Soluções */}
            <SolutionsShowcase
              onSelectService={(serviceId) => handleOpenContact(serviceId)}
              onViewAllServices={() => handleOpenServiceDetail()}
            />

            {/* 4. Produtos próprios */}
            <ProprietaryProducts3D
              onOpenContact={(serviceId) => handleOpenContact(serviceId)}
            />

            {/* 5. Diferenciais e abordagem */}
            <ApproachSection
              onOpenAbout={() => handleNavigate('about')}
              onSelectService={(serviceId) => handleOpenServiceDetail(serviceId)}
            />

            {/* 6. CTA de contato */}
            <ConversionCTA
              onOpenFullContact={() => handleOpenContact()}
            />
          </>
        )}

        {(activeView === 'services' || activeView === 'service-detail') && (
          <ServicesDetailView
            initialServiceId={targetServiceId}
            onBackToHome={() => handleNavigate('home')}
            onOpenContactWithService={(serviceId) => handleOpenContact(serviceId)}
          />
        )}

        {activeView === 'about' && (
          <AboutView
            onBackToHome={() => handleNavigate('home')}
            onOpenContact={() => handleOpenContact()}
          />
        )}

        {activeView === 'contact' && (
          <ContactView
            initialServiceId={targetServiceId}
            onBackToHome={() => handleNavigate('home')}
          />
        )}

        {activeView === 'privacy' && (
          <LegalView type="privacy" onBackToHome={() => handleNavigate('home')} />
        )}

        {activeView === 'terms' && (
          <LegalView type="terms" onBackToHome={() => handleNavigate('home')} />
        )}
      </main>

      {/* 7. Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectService={(serviceId) => handleOpenServiceDetail(serviceId)}
      />

      {/* Floating WhatsApp Hook */}
      {activeView !== 'contact' && <WhatsAppFloatingButton />}
    </div>
  );
}
