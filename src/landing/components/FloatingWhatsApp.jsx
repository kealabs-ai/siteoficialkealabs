import React, { useEffect, useState } from 'react';
import { flutuantes } from '../../content/home';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackCta } from '../../lib/tracking';

// Botão flutuante do WhatsApp: aparece depois do hero
export default function FloatingWhatsApp() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const home = document.getElementById('home');
      const limite = (home?.offsetHeight || 0) - 200;
      setVisivel(window.scrollY > limite);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const w = flutuantes.whatsapp;
  return (
    <a
      href={buildWhatsAppUrl(w.mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={w.ariaLabel}
      data-track={w.track}
      onClick={() => trackCta(w.track)}
      className={`fixed bottom-[22px] right-[22px] z-[70] flex items-center gap-2.5 rounded-full border border-kl-line bg-white py-1.5 pl-1.5 pr-[18px] text-sm font-bold text-kl-ink shadow-kl-lg transition duration-300 hover:-translate-y-[3px] max-[640px]:p-1.5 ${
        visivel ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0'
      }`}
    >
      <img src="/images/kea-face.webp" alt="" aria-hidden="true" width="44" height="44" loading="lazy" decoding="async" className="h-11 w-11 rounded-full object-cover" />
      <i aria-hidden="true" className="-ml-[18px] mt-[30px] h-[11px] w-[11px] rounded-full border-[3px] border-white bg-kl-green-b" />
      <span className="max-[640px]:hidden">{w.rotulo}</span>
    </a>
  );
}
