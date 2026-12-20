import React from 'react';
import { faq } from '../../content/home';
import { Container, Eyebrow, Reveal, LinkAcao } from './ui';
import { Icone } from '../icons';

// Perguntas frequentes em sanfona (details/summary nativos)
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="h-faq" className="py-[88px] max-[640px]:py-16">
      <Container className="grid grid-cols-[0.8fr_1.2fr] gap-16 max-[1024px]:grid-cols-1">
        <div data-anchor-target>
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <Reveal as="h2" id="h-faq" className="text-[clamp(32px,3.8vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-kl-ink">
            {faq.titulo}
          </Reveal>
          <p className="mt-4 text-kl-muted">
            {faq.naoEncontrou}{' '}
            <LinkAcao href="#contato" seta={false}>
              {faq.linkFaleConosco}
            </LinkAcao>
          </p>
        </div>

        <div>
          {faq.itens.map((item) => (
            <details key={item.pergunta} className="group border-b border-kl-line" open={item === faq.itens[0]}>
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-5 py-[22px] text-lg font-bold text-kl-ink [&::-webkit-details-marker]:hidden">
                {item.pergunta}
                <Icone nome="plus" className="h-[22px] w-[22px] text-kl-soft transition-transform group-open:rotate-45 group-open:text-kl-green" />
              </summary>
              <p className="pb-6 pr-10 text-kl-muted">{item.resposta}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
