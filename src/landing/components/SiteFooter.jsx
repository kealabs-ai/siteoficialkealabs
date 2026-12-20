import React from 'react';
import { footer } from '../../content/home';
import Logo from './Logo';
import { Link } from 'react-router-dom';
import { Container } from './ui';
import { trackCta } from '../../lib/tracking';

// Rodapé: marca, 4 colunas de links, direitos, política de privacidade e CNPJ
export default function SiteFooter() {
  const linkClasse = 'flex min-h-9 items-center text-[14.5px] text-kl-muted transition-colors hover:text-kl-green';
  return (
    <footer className="mt-[88px] border-t border-kl-line py-[72px] pb-10">
      <Container>
        <div className="grid grid-cols-[1.6fr_repeat(4,1fr)] gap-8 max-[1024px]:grid-cols-2 max-[1024px]:[&>div:first-child]:col-span-full">
          <div>
            <a href="#home" aria-label="Kealabs, voltar ao início" className="mb-3.5 inline-flex rounded-lg">
              <Logo />
            </a>
            <p className="max-w-[280px] text-[15px] text-kl-muted">{footer.descricao}</p>
          </div>

          {footer.colunas.map((col) => (
            <nav key={col.titulo} aria-label={col.titulo}>
              <h2 className="mb-3 text-sm font-extrabold tracking-normal text-kl-ink">{col.titulo}</h2>
              {col.links.map((l) => {
                if (l.rota) {
                  return (
                    <Link key={l.rotulo} to={l.href} className={linkClasse} onClick={() => trackCta('footer_area_cliente')}>
                      {l.rotulo}
                    </Link>
                  );
                }
                return (
                  <a
                    key={l.rotulo}
                    href={l.href}
                    className={linkClasse}
                    {...(l.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {l.rotulo}
                  </a>
                );
              })}
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-kl-line pt-7 text-[13.5px] text-kl-soft">
          <span>
            {footer.direitos} ·{' '}
            <Link to={footer.privacidade.href} className="underline underline-offset-[3px]">
              {footer.privacidade.rotulo}
            </Link>
          </span>
          <span>{footer.cnpj}</span>
        </div>
      </Container>
    </footer>
  );
}
