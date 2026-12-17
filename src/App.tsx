import { useState } from 'react';
import { LangProvider } from '@/i18n/LangContext';
import VideoBackground from '@/components/VideoBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stack from '@/components/Stack';
import Status from '@/components/Status';
import Hours from '@/components/Hours';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LegalPage from '@/components/LegalPage';

type LegalView = 'none' | 'terms' | 'privacy';

function Site() {
  const [legalView, setLegalView] = useState<LegalView>('none');

  const openLegal = (page: 'terms' | 'privacy') => setLegalView(page);
  const closeLegal = () => setLegalView('none');

  if (legalView !== 'none') {
    return (
      <>
        <VideoBackground />
        <Navbar />
        <LegalPage page={legalView} onBack={closeLegal} />
      </>
    );
  }

  return (
    <>
      <VideoBackground />
      <div className="relative z-10">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Stack />
        <Status />
        <Hours />
        <Contact />
      </main>
      <Footer onOpenLegal={openLegal} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}
