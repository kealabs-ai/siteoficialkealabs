import React, { useEffect, useState } from 'react';
import { announce } from '../../content/home';
import { Icone } from '../icons';
import { trackCta } from '../../lib/tracking';

const CHAVE = 'kl_announce';

// Faixa do topo. Lembra se foi fechada (localStorage dentro de try/catch).
export default function AnnouncementBar() {
  const [fechado, setFechado] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(CHAVE)) setFechado(true);
    } catch {
      /* sem acesso ao storage: mantém visível */
    }
  }, []);

  if (fechado) return null;

  const fechar = () => {
    setFechado(true);
    try {
      window.localStorage.setItem(CHAVE, 'x');
    } catch {
      /* ignora */
    }
  };

  return (
    <div
      role="region"
      aria-label="Novidade"
      className="relative bg-kl-navy px-12 py-2 text-center text-sm text-[#C9D6E4] max-[640px]:px-11 max-[640px]:py-2 max-[640px]:text-left max-[640px]:text-[13px]"
    >
      <span className="mr-2 rounded-full bg-kl-green-b px-2 py-0.5 text-[11px] font-extrabold text-[#04261B]">
        {announce.pill}
      </span>
      {announce.antes}
      <a
        href={announce.linkHref}
        target="_blank"
        rel="noopener noreferrer"
        data-track={announce.linkTrack}
        onClick={() => trackCta(announce.linkTrack)}
        className="font-bold text-white underline underline-offset-[3px]"
      >
        {announce.link}
      </a>
      {announce.depois}
      <button
        type="button"
        onClick={fechar}
        aria-label={announce.fechar}
        className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-[#C9D6E4] hover:bg-white/10"
      >
        <Icone nome="x" className="h-[18px] w-[18px]" />
      </button>
    </div>
  );
}
