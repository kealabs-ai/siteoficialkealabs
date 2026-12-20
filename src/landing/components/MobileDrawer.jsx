import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { nav, drawer, servicos } from '../../content/home';
import Logo from './Logo';
import { Icone } from '../icons';
import { trackCta } from '../../lib/tracking';

const LINK = 'flex min-h-[46px] items-center gap-3 pl-1 text-[15px] text-kl-body';

// Menu do celular: painel lateral com sanfonas de Soluções e Produtos.
export default function MobileDrawer({ aberto, onFechar }) {
  const painelRef = useRef(null);

  // Trava a rolagem do fundo e move o foco para o painel ao abrir; Esc fecha
  useEffect(() => {
    if (!aberto) return undefined;
    document.body.style.overflow = 'hidden';
    const primeiro = painelRef.current?.querySelector('summary');
    primeiro?.focus();
    const tecla = (e) => {
      if (e.key === 'Escape') onFechar();
    };
    document.addEventListener('keydown', tecla);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', tecla);
    };
  }, [aberto, onFechar]);

  return (
    <div
      id="kl-drawer"
      aria-hidden={!aberto}
      onClick={(e) => {
        if (e.target.id === 'kl-drawer') onFechar();
      }}
      className={`fixed inset-0 z-[90] bg-[rgba(11,27,46,0.45)] transition duration-200 ${
        aberto ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div
        ref={painelRef}
        role="dialog"
        aria-modal="true"
        aria-label={nav.menuLabel}
        onClick={(e) => {
          if (e.target.closest('a')) onFechar();
        }}
        className={`absolute bottom-0 right-0 top-0 w-[min(360px,88vw)] overflow-auto bg-white p-5 px-6 transition-transform duration-300 ${
          aberto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="mb-2 flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={onFechar}
            aria-label={nav.fecharMenu}
            className="grid h-[46px] w-[46px] place-items-center rounded-xl border border-kl-line text-kl-ink"
          >
            <Icone nome="x" />
          </button>
        </div>

        <details className="group border-b border-kl-line open:border-transparent open:pb-2">
          <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between border-b border-kl-line font-bold text-kl-ink group-open:border-transparent [&::-webkit-details-marker]:hidden">
            {drawer.solucoes}
            <Icone nome="plus" className="h-[18px] w-[18px] transition-transform group-open:rotate-45" />
          </summary>
          {servicos.map((s) => (
            <a key={s.id} href="#servicos" data-tab={s.id} className={LINK}>
              <Icone nome={s.icone} className="h-[18px] w-[18px]" />
              {s.titulo}
            </a>
          ))}
          <a href={nav.solucoes.comoTrabalhamos.href} className={LINK}>
            <Icone nome="compass" className="h-[18px] w-[18px]" />
            {nav.solucoes.comoTrabalhamos.titulo}
          </a>
        </details>

        <details className="group border-b border-kl-line open:border-transparent open:pb-2">
          <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between border-b border-kl-line font-bold text-kl-ink group-open:border-transparent [&::-webkit-details-marker]:hidden">
            {drawer.produtos}
            <Icone nome="plus" className="h-[18px] w-[18px] transition-transform group-open:rotate-45" />
          </summary>
          {nav.produtos.itens.map((p) => (
            <a
              key={p.titulo}
              href={p.href}
              target={/^https?:\/\//.test(p.href) ? '_blank' : undefined}
              rel={/^https?:\/\//.test(p.href) ? 'noopener noreferrer' : undefined}
              className={LINK}
            >
              <Icone nome={p.icone} className="h-[18px] w-[18px]" />
              {p.titulo}
            </a>
          ))}
        </details>

        {drawer.links.map((l) => (
          <a key={l.href} href={l.href} className="flex min-h-[54px] items-center border-b border-kl-line font-bold text-kl-ink">
            {l.rotulo}
          </a>
        ))}

        <div className="mt-6 grid gap-2.5">
          <Link
            to={drawer.areaCliente.href}
            data-track={drawer.areaCliente.track}
            onClick={() => trackCta(drawer.areaCliente.track)}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#CFD8E3] bg-white px-[22px] py-[11px] font-bold text-kl-ink"
          >
            <Icone nome="user" className="h-[18px] w-[18px]" />
            {drawer.areaCliente.rotulo}
          </Link>
          <a
            href={drawer.consultor.href}
            data-track={drawer.consultor.track}
            onClick={() => trackCta(drawer.consultor.track)}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-kl-navy px-[22px] py-[11px] font-bold text-white"
          >
            {drawer.consultor.rotulo}
          </a>
        </div>
      </div>
    </div>
  );
}
