import React, { useEffect, useRef } from 'react';
import { subnav } from '../../content/home';
import { prefersReducedMotion } from '../lib/scroll';

// Barra fixa logo abaixo do header, com a seção ativa destacada e centralizada
export default function SectionNav({ ativa }) {
  const listaRef = useRef(null);

  useEffect(() => {
    const lista = listaRef.current;
    const ativo = lista?.querySelector('[aria-current="true"]');
    if (!lista || !ativo) return;
    lista.scrollTo({
      left: Math.max(0, ativo.offsetLeft - 40),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [ativa]);

  return (
    <nav
      id="kl-subnav"
      aria-label={subnav.aria}
      className="kl-subnav sticky top-[72px] z-40 border-b border-kl-line bg-white/95 backdrop-blur-[12px] transition-[top] duration-300"
    >
      <div ref={listaRef} className="mx-auto flex w-full max-w-[1200px] gap-1.5 overflow-x-auto px-6 py-2 [scrollbar-width:none]">
        {subnav.itens.map((item) => {
          const on = ativa === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={on ? 'true' : undefined}
              className={`flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                on ? 'bg-kl-navy text-white' : 'text-kl-muted hover:bg-kl-bg2 hover:text-kl-ink'
              }`}
            >
              {item.rotulo}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
