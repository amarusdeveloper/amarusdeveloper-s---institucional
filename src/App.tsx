/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header, ActiveView } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { ServicesBento } from './components/ServicesBento';
import { SegmentSolutions } from './components/SegmentSolutions';
import { SaaSProducts } from './components/SaaSProducts';
import { WorkProcess } from './components/WorkProcess';
import { ServicesDetailView } from './components/ServicesDetailView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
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

  const handleNavigate = (view: ActiveView, sectionHash?: string) => {
    setActiveView(view);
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
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Bar Header with 3-Zone Contract */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenContact={() => handleOpenContact()}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <Hero
              onOpenContact={() => handleOpenContact()}
              onExploreServices={() => {
                const el = document.querySelector('#servicos');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleNavigate('services');
                }
              }}
            />

            <ProblemSection onSelectService={(serviceId) => handleOpenContact(serviceId)} />

            <ServicesBento
              onViewAllServices={() => handleNavigate('services')}
              onSelectService={(serviceId) => handleOpenContact(serviceId)}
              onOpenContactWithService={(serviceId) => handleOpenContact(serviceId)}
            />

            <SegmentSolutions />

            <SaaSProducts />

            <WorkProcess onOpenContact={() => handleOpenContact()} />
          </>
        )}

        {activeView === 'services' && (
          <ServicesDetailView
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
      </main>

      {/* Corporate Quiet Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Discrete Floating Conversion Hook */}
      {activeView !== 'contact' && <WhatsAppFloatingButton />}
    </div>
  );
}
