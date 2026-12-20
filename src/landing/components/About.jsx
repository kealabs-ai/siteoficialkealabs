import React from 'react';
import { sobre } from '../../content/home';
import { Container, Reveal } from './ui';
import { Icone } from '../icons';
import useReducedMotion from '../hooks/useReducedMotion';
import useCountUp from '../hooks/useCountUp';

function Numero({ n, reduz }) {
  const [ref, atual] = useCountUp(n.valor ?? 0, reduz);
  if (n.texto !== undefined) {
    return <strong className="block text-5xl font-extrabold leading-none tracking-[-0.04em] text-kl-ink">{n.texto}</strong>;
  }
  return (
    <strong ref={ref} className="block text-5xl font-extrabold leading-none tracking-[-0.04em] text-kl-ink">
      {n.prefixo}
      {atual}
      {n.sufixo}
    </strong>
  );
}

// Sobre a Kealabs: imagem do Kea, texto, missão em citação e 3 números
export default function About() {
  const reduz = useReducedMotion();
  return (
    <section id="sobre" aria-labelledby="h-sobre" className="bg-kl-bg2 py-[88px] max-[640px]:py-16">
      <Container>
        <div data-anchor-target className="grid grid-cols-2 items-center gap-16 max-[1024px]:grid-cols-1">
          <Reveal className="relative aspect-[789/476] overflow-hidden rounded-block shadow-kl-lg">
            <img
              src="/images/kea-hero.webp"
              alt={sobre.imagemAlt}
              width="789"
              height="476"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="absolute left-[18px] top-[18px] flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[13px] font-bold text-kl-ink shadow-kl">
              <Icone nome="pin" className="h-[18px] w-[18px]" />
              {sobre.selo}
            </span>
          </Reveal>

          <div>
            <span className="mb-3.5 inline-flex items-center gap-2 text-sm font-bold text-kl-green before:h-1.5 before:w-1.5 before:rounded-full before:bg-current before:content-['']">
              {sobre.eyebrow}
            </span>
            <Reveal
              as="h2"
              id="h-sobre"
              className="mb-[22px] text-[clamp(32px,3.8vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-kl-ink"
            >
              {sobre.titulo}
            </Reveal>
            <Reveal as="p" className="mb-4 text-[17px]">
              {sobre.p1}
            </Reveal>
            <Reveal as="p" className="my-6 border-l-[3px] border-kl-green-b pl-5 text-[21px] font-semibold leading-snug text-kl-ink">
              {sobre.citacao}
            </Reveal>
            <Reveal as="p" className="mb-4 text-[17px]">
              {sobre.p2}
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-4 max-[640px]:grid-cols-1">
          {sobre.numeros.map((n) => (
            <Reveal key={n.rotulo} className="rounded-card border border-kl-line bg-white p-7">
              <Numero n={n} reduz={reduz} />
              <span className="mt-2 block text-[15px] text-kl-muted">{n.rotulo}</span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
