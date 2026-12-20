import React from 'react';
import { contato } from '../../content/home';
import { Container, Reveal, IconeTom } from './ui';
import ContactForm from './ContactForm';
import { trackCta } from '../../lib/tracking';
import { Icone } from '../icons';

// Contato: bloco escuro com canais (WhatsApp, e-mail, telefone, localização) e o formulário
export default function Contact() {
  return (
    <section id="contato" aria-labelledby="h-cont" className="pb-[88px] max-[640px]:pb-16">
      <Container>
        <Reveal className="kl-cta-glow relative grid grid-cols-[0.9fr_1.1fr] items-start gap-12 overflow-hidden rounded-[32px] bg-kl-navy p-14 text-[#C9D6E4] max-[1024px]:grid-cols-1 max-[1024px]:p-9 max-[640px]:p-6">
          <div data-anchor-target className="relative">
            <div className="mb-[22px] flex items-center gap-3.5">
              <img src="/images/kea-face.webp" alt="" aria-hidden="true" width="56" height="56" loading="lazy" decoding="async" className="h-14 w-14 rounded-full object-cover shadow-[0_0_0_3px_rgba(255,255,255,0.2)]" />
              <div>
                <strong className="block text-white">{contato.quem}</strong>
                <small className="text-[#9DB2C7]">{contato.quemSub}</small>
              </div>
            </div>
            <h2 id="h-cont" className="text-[clamp(32px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-white">
              {contato.titulo}
            </h2>
            <p className="my-4 mb-7 text-[17px]">{contato.intro}</p>

            <div className="grid gap-2.5">
              {contato.canais.map((canal) => {
                const conteudo = (
                  <>
                    <span aria-hidden="true" className="grid h-10 w-10 flex-none place-items-center rounded-[10px] bg-white/10 text-white">
                      <Icone nome={canal.icone} />
                    </span>
                    <span>
                      <small className="block text-[12.5px] text-[#9DB2C7]">{canal.rotulo}</small>
                      <strong className="font-bold text-white">{canal.valor}</strong>
                    </span>
                  </>
                );
                const base = 'flex min-h-[60px] items-center gap-3.5 rounded-[14px] border border-white/10 bg-white/[0.06] px-4 py-3.5 transition-colors';
                return canal.href ? (
                  <a
                    key={canal.rotulo}
                    href={canal.href}
                    className={`${base} hover:bg-white/10`}
                    data-track={canal.track}
                    onClick={() => trackCta(canal.track)}
                    {...(canal.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {conteudo}
                  </a>
                ) : (
                  <div key={canal.rotulo} className={base}>
                    {conteudo}
                  </div>
                );
              })}
            </div>
          </div>

          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
