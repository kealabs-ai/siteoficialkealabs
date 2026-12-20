import React, { useEffect, useRef, useState } from 'react';
import './landing.css';
import useActiveSection from './hooks/useActiveSection';
import useHeaderScroll from './hooks/useHeaderScroll';
import useReducedMotion from './hooks/useReducedMotion';
import { calcularDestino, replaceHash } from './lib/scroll';
import ScrollProgress from './components/ScrollProgress';
import AnnouncementBar from './components/AnnouncementBar';
import SiteHeader from './components/SiteHeader';
import MobileDrawer from './components/MobileDrawer';
import Hero from './components/Hero';
import SectionNav from './components/SectionNav';
import ServicesTabs from './components/ServicesTabs';
import Process from './components/Process';
import Products from './components/Products';
import About from './components/About';
import Faq from './components/Faq';
import Contact from './components/Contact';
import SiteFooter from './components/SiteFooter';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';

// Landing page pública (rota "/"). Ordem e comportamentos conforme o protótipo kealabs-redesign-v3.html.
export default function LandingPage() {
  const reduz = useReducedMotion();
  const [pronto, setPronto] = useState(false); // ativa a revelação ao rolar (kl-js)
  const [menuAberto, setMenuAberto] = useState(false);
  const travarRef = useRef(false); // trava o "esconder header" durante a rolagem por âncora
  const menuRef = useRef(false);
  const timerTravaRef = useRef(null);

  const ativa = useActiveSection();
  const { rolou, esconder, setEsconder } = useHeaderScroll(travarRef, menuRef);

  useEffect(() => {
    setPronto(true);
    return () => clearTimeout(timerTravaRef.current);
  }, []);

  useEffect(() => {
    menuRef.current = menuAberto;
  }, [menuAberto]);

  // Links internos (#secao): rolagem com compensação das barras fixas, foco no título, URL atualizada
  const aoClicarLink = (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');

    if (href === '#main') {
      e.preventDefault();
      document.getElementById('main')?.focus();
      return;
    }
    if (href.length < 2) return;

    e.preventDefault();
    if (menuAberto) setMenuAberto(false);

    // Links do menu e do rodapé com data-tab abrem a aba de serviço correspondente
    if (a.dataset.tab !== undefined) {
      window.dispatchEvent(new CustomEvent('kl:tab', { detail: Number(a.dataset.tab) }));
    }

    if (href === '#home') {
      setEsconder(false);
      window.scrollTo({ top: 0, behavior: reduz ? 'auto' : 'smooth' });
      replaceHash('#home');
      return;
    }

    const destino = calcularDestino(href);
    if (!destino) return;

    travarRef.current = true;
    setEsconder(destino.esconderHeader);
    clearTimeout(timerTravaRef.current);
    timerTravaRef.current = setTimeout(() => {
      travarRef.current = false;
    }, 1000);

    const titulo = destino.alvo.querySelector('h2') || destino.alvo.querySelector('h3');
    if (titulo) {
      titulo.tabIndex = -1;
      setTimeout(() => titulo.focus({ preventScroll: true }), reduz ? 0 : 600);
    }

    window.scrollTo({ top: destino.y, behavior: reduz ? 'auto' : 'smooth' });
    replaceHash(href);
  };

  return (
    <div
      className={`kl-landing isolate min-h-screen bg-white font-sans leading-[1.6] text-kl-body ${pronto ? 'kl-js' : ''} ${esconder ? 'kl-hd-hide' : ''}`}
      onClick={aoClicarLink}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-kl-navy focus:px-4 focus:py-3 focus:font-bold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <ScrollProgress />
      <AnnouncementBar />
      <SiteHeader rolou={rolou} ativa={ativa} menuAberto={menuAberto} onAbrirMenu={() => setMenuAberto(true)} />
      <MobileDrawer aberto={menuAberto} onFechar={() => setMenuAberto(false)} />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <SectionNav ativa={ativa} />
        <ServicesTabs />
        <Process />
        <Products />
        <About />
        <Faq />
        <Contact />
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
      <BackToTop />
    </div>
  );
}
