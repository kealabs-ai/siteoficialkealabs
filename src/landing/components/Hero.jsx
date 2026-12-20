import React from 'react';
import { hero } from '../../content/home';
import { Container, Reveal, Btn } from './ui';
import BentoGrid from './BentoGrid';
import Marquee from './Marquee';
import { trackCta } from '../../lib/tracking';

// Pares de nós da rede decorativa (coordenadas em viewBox 1200×700)
const NOS = [
  [90, 120], [230, 260], [160, 430], [340, 90], [420, 300], [520, 160], [600, 470], [760, 90],
  [820, 320], [930, 160], [1030, 420], [1120, 200], [980, 560], [260, 600], [680, 600],
];
const LIGACOES = [
  [0, 1], [1, 2], [0, 3], [1, 4], [3, 5], [4, 5], [4, 6], [5, 7], [6, 8], [7, 9],
  [8, 9], [8, 10], [9, 11], [10, 12], [6, 14], [2, 13], [13, 14], [12, 14], [11, 10], [3, 4],
];

// Fundo de IA: grade, manchas de cor, rede de nós com fluxo e feixe de varredura. Decorativo (aria-hidden).
function AiBackground() {
  return (
    <div aria-hidden="true" className="kl-ai-bg">
      <div className="kl-ai-grid" />
      <div className="kl-ai-blob kl-ai-blob-1" />
      <div className="kl-ai-blob kl-ai-blob-2" />
      <div className="kl-ai-blob kl-ai-blob-3" />
      <svg className="kl-ai-net" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="kl-ai-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#12B886" />
            <stop offset="100%" stopColor="#2459E0" />
          </linearGradient>
        </defs>
        {LIGACOES.map(([a, b], i) => (
          <line
            key={`l${i}`}
            className="kl-ai-edge"
            x1={NOS[a][0]}
            y1={NOS[a][1]}
            x2={NOS[b][0]}
            y2={NOS[b][1]}
            style={{ animationDelay: `${(i % 7) * -0.9}s` }}
          />
        ))}
        {NOS.map(([x, y], i) => (
          <circle
            key={`n${i}`}
            className={`kl-ai-node${i % 3 === 1 ? ' kl-ai-node-b' : ''}`}
            cx={x}
            cy={y}
            r={i % 4 === 0 ? 6 : 4}
            style={{ animationDelay: `${(i % 5) * -0.6}s` }}
          />
        ))}
      </svg>
      <div className="kl-ai-scan" />
    </div>
  );
}

// Topo do hero: selo do Kea, título com degradê, subtítulo e 2 CTAs. Abaixo, bento e marquee.
export default function Hero() {
  return (
    <section id="home" aria-labelledby="h-hero" className="kl-hero-glow relative overflow-hidden pt-10 max-[640px]:pt-7">
      <AiBackground />
      <Container>
        <div className="mx-auto max-w-[880px] text-center">
          <Reveal className="inline-flex items-center gap-2.5 rounded-full border border-kl-line bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-kl-ink shadow-kl">
            <img src="/images/kea-face.webp" alt="" aria-hidden="true" width="28" height="28" decoding="async" className="h-7 w-7 flex-none rounded-full object-cover" />
            {hero.chip}
          </Reveal>

          <Reveal
            as="h1"
            id="h-hero"
            className="mb-[22px] mt-[26px] text-[clamp(42px,7vw,84px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-kl-ink"
          >
            {hero.titulo}
            <span className="kl-grad">{hero.tituloDestaque}</span>
          </Reveal>

          <Reveal as="p" className="mx-auto max-w-[640px] text-xl leading-[1.6] text-kl-muted">
            {hero.lead}
          </Reveal>

          <Reveal className="mt-[34px] flex flex-wrap justify-center gap-3">
            <Btn
              href={hero.ctaPrincipal.href}
              data-track={hero.ctaPrincipal.track}
              onClick={() => trackCta(hero.ctaPrincipal.track)}
              seta
              className="min-h-[52px] px-[26px] py-3.5 text-base"
            >
              {hero.ctaPrincipal.rotulo}
            </Btn>
            <Btn
              variante="line"
              href={hero.ctaSecundario.href}
              data-track={hero.ctaSecundario.track}
              onClick={() => trackCta(hero.ctaSecundario.track)}
              className="min-h-[52px] px-[26px] py-3.5 text-base"
            >
              {hero.ctaSecundario.rotulo}
            </Btn>
          </Reveal>
        </div>

        <BentoGrid />
      </Container>

      <Marquee />
    </section>
  );
}
