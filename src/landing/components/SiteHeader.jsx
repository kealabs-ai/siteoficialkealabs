import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { nav } from '../../content/home';
import Logo from './Logo';
import MegaMenu, { MegaItem } from './MegaMenu';
import { Icone } from '../icons';
import { trackCta } from '../../lib/tracking';

const CLASSE_LINK_NAV =
  'flex min-h-[44px] items-center rounded-[10px] px-3.5 py-2.5 text-[15px] font-semibold text-kl-ink transition-colors hover:bg-kl-bg2';

// Header fixo com blur, menus suspensos e botões. "ativa" vem da seção atual (aria-current).
export default function SiteHeader({ rolou, ativa, menuAberto, onAbrirMenu }) {
  const [aberto, setAberto] = useState(null);

  // Clique fora fecha; Esc fecha e devolve o foco ao botão do menu
  useEffect(() => {
    const fora = () => setAberto(null);
    const tecla = (e) => {
      if (e.key === 'Escape' && aberto) {
        const botao = document.querySelector(`[aria-controls="mega-${aberto}"]`);
        setAberto(null);
        botao?.focus();
      }
    };
    document.addEventListener('click', fora);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('click', fora);
      document.removeEventListener('keydown', tecla);
    };
  }, [aberto]);

  const ativoLink = (ancora) => ativa === ancora;

  return (
    <header
      id="kl-header"
      className={`kl-header sticky top-0 z-[60] border-b bg-white/90 backdrop-blur-[16px] transition-transform duration-300 [backdrop-filter:saturate(180%)_blur(16px)] ${
        rolou ? 'border-kl-line' : 'border-transparent'
      }`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <nav aria-label={nav.principal} className="flex h-[72px] items-center gap-10 max-[1024px]:justify-between">
          <Link to="/" aria-label="Kealabs, voltar ao início" className="rounded-lg">
            <Logo />
          </Link>

          <ul className="flex flex-1 list-none gap-1 max-[1024px]:hidden">
            <MegaMenu
              id="sol"
              rotulo={nav.solucoes.rotulo}
              aberto={aberto === 'sol'}
              onAbrir={setAberto}
              onFechar={(id) => setAberto((a) => (a === id ? null : a))}
              largura="two"
              rodape={
                <>
                  <span className="text-kl-muted">{nav.solucoes.rodape.texto}</span>
                  <a
                    href={nav.solucoes.rodape.href}
                    data-track={nav.solucoes.rodape.track}
                    onClick={() => trackCta(nav.solucoes.rodape.track)}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 font-bold text-kl-blue"
                  >
                    {nav.solucoes.rodape.link} <span aria-hidden="true">→</span>
                  </a>
                </>
              }
            >
              {nav.solucoes.itens.map((s) => (
                <MegaItem key={s.tab} href="#servicos" tab={s.tab} icone={s.icone} tom={s.tom} titulo={s.titulo} desc={s.desc} />
              ))}
              <MegaItem
                href={nav.solucoes.comoTrabalhamos.href}
                icone={nav.solucoes.comoTrabalhamos.icone}
                tom={nav.solucoes.comoTrabalhamos.tom}
                titulo={nav.solucoes.comoTrabalhamos.titulo}
                desc={nav.solucoes.comoTrabalhamos.desc}
              />
            </MegaMenu>

            <MegaMenu
              id="prod"
              rotulo={nav.produtos.rotulo}
              aberto={aberto === 'prod'}
              onAbrir={setAberto}
              onFechar={(id) => setAberto((a) => (a === id ? null : a))}
              largura="one"
            >
              {nav.produtos.itens.map((p) => (
                <MegaItem key={p.titulo} href="#produtos" icone={p.icone} tom={p.tom} titulo={p.titulo} desc={p.desc} />
              ))}
            </MegaMenu>

            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-nav
                  aria-current={ativoLink(l.href) ? 'true' : undefined}
                  className={`${CLASSE_LINK_NAV} ${ativoLink(l.href) ? 'text-kl-green' : ''}`}
                >
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 max-[1024px]:hidden">
            <Link
              to={nav.areaCliente.href}
              data-track={nav.areaCliente.track}
              onClick={() => trackCta(nav.areaCliente.track)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#CFD8E3] bg-white px-[22px] py-[11px] text-[15px] font-bold text-kl-ink hover:border-[#9FB0C3] max-[1024px]:hidden"
            >
              <Icone nome="user" className="h-[18px] w-[18px]" />
              {nav.areaCliente.rotulo}
            </Link>
            <a
              href={nav.consultor.href}
              data-track={nav.consultor.track}
              onClick={() => trackCta(nav.consultor.track)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-kl-navy px-[22px] py-[11px] text-[15px] font-bold text-white hover:bg-[#13355C] max-[640px]:hidden"
            >
              {nav.consultor.rotulo}
            </a>
          </div>

          <button
            type="button"
            className="hidden h-[46px] w-[46px] place-items-center rounded-xl border border-kl-line text-kl-ink max-[1024px]:grid"
            aria-label={nav.abrirMenu}
            aria-controls="kl-drawer"
            aria-expanded={menuAberto}
            onClick={onAbrirMenu}
          >
            <Icone nome="menu" />
          </button>
        </nav>
      </div>
    </header>
  );
}
