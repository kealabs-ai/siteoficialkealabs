import React, { useRef } from 'react';
import { Icone } from '../icons';

const podeHover = () => typeof window !== 'undefined' && window.matchMedia('(hover:hover)').matches;

// Menu suspenso (Soluções / Produtos). Abre no hover (com mouse), no clique e com a seta para baixo.
// O estado (aberto) vem do pai, que garante que só um menu fique aberto por vez.
export default function MegaMenu({ id, rotulo, aberto, onAbrir, onFechar, largura = 'two', rodape, children }) {
  const liRef = useRef(null);
  const btnRef = useRef(null);

  const primeiroLink = () => liRef.current?.querySelector('[role="menuitem"], a');

  return (
    <li
      ref={liRef}
      className="relative"
      onMouseEnter={() => podeHover() && onAbrir(id)}
      onMouseLeave={() => podeHover() && onFechar(id)}
      onBlur={(e) => {
        if (!liRef.current.contains(e.relatedTarget)) onFechar(id);
      }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={aberto}
        aria-controls={`mega-${id}`}
        onClick={(e) => {
          e.stopPropagation();
          aberto ? onFechar(id) : onAbrir(id);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            onAbrir(id);
            setTimeout(() => primeiroLink()?.focus(), 0);
          }
        }}
        className={`flex min-h-[44px] items-center gap-1.5 rounded-[10px] px-3.5 py-2.5 text-[15px] font-semibold text-kl-ink transition-colors hover:bg-kl-bg2 ${aberto ? 'bg-kl-bg2' : ''}`}
      >
        {rotulo}
        <svg
          viewBox="0 0 10 6"
          aria-hidden="true"
          className={`h-2.5 w-2.5 transition-transform ${aberto ? 'rotate-180' : ''}`}
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      </button>

      <div
        id={`mega-${id}`}
        onClick={(e) => {
          // clicar num item do menu fecha o painel
          if (e.target.closest('a')) onFechar(id);
        }}
        className={`absolute left-[-20px] top-[calc(100%+10px)] z-[61] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-[''] grid gap-1 rounded-[18px] border border-kl-line bg-white p-3.5 shadow-kl-lg transition duration-200 ${
          largura === 'two' ? 'w-[640px] grid-cols-2' : 'w-[390px]'
        } ${aberto ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1.5 opacity-0'}`}
      >
        {children}
        {rodape && (
          <div className="col-span-full mt-1.5 flex items-center justify-between rounded-xl bg-kl-bg2 px-3.5 py-2 text-sm">
            {rodape}
          </div>
        )}
      </div>
    </li>
  );
}

// Item de um menu suspenso
export function MegaItem({ href, tab, icone, tom, titulo, desc }) {
  const externo = /^https?:\/\//.test(href || '');
  const cores = {
    blue: 'bg-kl-blue-l text-kl-blue',
    violet: 'bg-kl-violet-l text-kl-violet',
    green: 'bg-kl-green-l text-kl-green',
    orange: 'bg-kl-orange-l text-kl-orange',
    yellow: 'bg-kl-yellow-l text-kl-yellow',
    gray: 'bg-kl-bg2 text-kl-ink',
  };
  return (
    <a
      href={href}
      target={externo ? '_blank' : undefined}
      rel={externo ? 'noopener noreferrer' : undefined}
      data-tab={tab}
      className="flex gap-3.5 rounded-xl p-3 transition-colors hover:bg-kl-bg2 focus-visible:bg-kl-bg2"
    >
      <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-[10px] ${cores[tom] || cores.gray}`}>
        <Icone nome={icone} />
      </span>
      <span>
        <strong className="block text-[14.5px] text-kl-ink">{titulo}</strong>
        <small className="mt-0.5 block text-[13px] leading-snug text-kl-muted">{desc}</small>
      </span>
    </a>
  );
}
