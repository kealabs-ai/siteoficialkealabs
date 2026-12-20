import React from 'react';
import { processo } from '../../content/home';
import { Container, SectionHead, Reveal } from './ui';
import { IconeTom } from './ui';

// "Como trabalhamos": 4 passos
export default function Process() {
  return (
    <section id="processo" aria-labelledby="h-proc" className="bg-kl-bg2 py-[88px] max-[640px]:py-16">
      <Container>
        <SectionHead eyebrow={processo.eyebrow} titulo={processo.titulo} id="h-proc" intro={processo.intro} centro />
        <ol className="grid list-none grid-cols-4 gap-4 max-[1024px]:grid-cols-2 max-[640px]:grid-cols-1">
          {processo.passos.map((p, i) => (
            <Reveal
              as="li"
              key={p.titulo}
              className="relative rounded-card border border-kl-line bg-white p-7"
            >
              <div className="absolute right-[22px] top-[22px]">
                <IconeTom nome={p.icone} tom={p.tom} className="h-10 w-10 rounded-xl" />
              </div>
              <span aria-hidden="true" className="font-mono text-[13px] font-medium text-kl-green">
                {`0${i + 1}`}
              </span>
              <h3 className="mb-2 mt-4 text-[19px] font-extrabold text-kl-ink">{p.titulo}</h3>
              <p className="text-[15px] text-kl-muted">{p.desc}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
