import React from 'react';
import { produtosSecao } from '../../content/home';
import { Container, SectionHead, Reveal, LinkAcao } from './ui';
import { Icone, TOM } from '../icons';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackCta } from '../../lib/tracking';

// Produtos e cases: Consultoria Online em destaque + Matheus Personal e KeaLex
export default function Products() {
  const d = produtosSecao.destaque;
  return (
    <section id="produtos" aria-labelledby="h-prod" className="py-[88px] max-[640px]:py-16">
      <Container>
        <SectionHead eyebrow={produtosSecao.eyebrow} titulo={produtosSecao.titulo} id="h-prod" />

        <div className="grid grid-cols-[1.3fr_1fr] gap-4 max-[1024px]:grid-cols-1">
          {/* Destaque */}
          <Reveal
            as="article"
            className="kl-prod-glow relative row-span-2 flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[26px] bg-kl-navy p-9 text-[#C9D6E4] shadow-none transition-all hover:-translate-y-1 hover:shadow-kl-lg max-[1024px]:row-auto max-[1024px]:min-h-0"
          >
            <div>
              <div className="flex items-start justify-between">
                <span className="inline-block rounded-full bg-[rgba(18,184,134,0.2)] px-3 py-1.5 text-xs font-bold text-[#6EE7C1]">
                  {d.tag}
                </span>
                <span aria-hidden="true" className="grid h-[54px] w-[54px] place-items-center rounded-2xl bg-white/[0.08] text-[#6EE7C1]">
                  <Icone nome={d.icone} className="h-[26px] w-[26px]" />
                </span>
              </div>
              <h3 className="mb-2.5 mt-[18px] text-[32px] font-extrabold leading-[1.1] tracking-[-0.025em] text-white">{d.titulo}</h3>
              <p className="max-w-[420px] text-[17px]">{d.desc}</p>
              <div className="relative z-[1] mt-[22px] flex flex-wrap gap-2">
                {d.recursos.map((r) => (
                  <span key={r} className="rounded-full border border-white/20 px-3 py-1.5 text-[13px] text-[#E3ECF5]">
                    {r}
                  </span>
                ))}
              </div>
              <div aria-hidden="true" className="relative z-[1] mt-7 grid grid-cols-[1fr_auto] items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm text-white">
                <div>
                  <small className="block text-[#9DB2C7]">{d.mock.rotulo}</small>
                  {d.mock.valor}
                </div>
                <span className="rounded-[10px] bg-kl-green-b px-3.5 py-2 text-[13px] font-bold text-[#04261B]">{d.mock.botao}</span>
              </div>
            </div>
            <LinkAcao
              href={buildWhatsAppUrl(d.mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              data-track="produto_consultoria"
              onClick={() => trackCta('produto_consultoria')}
              className="relative z-[1] mt-7 text-[#6EE7C1]"
            >
              {d.link}
            </LinkAcao>
          </Reveal>

          {produtosSecao.cases.map((c) => (
            <Reveal
              as="article"
              key={c.titulo}
              className={`relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[26px] border border-kl-line p-9 transition-all hover:-translate-y-1 hover:shadow-kl-lg ${
                c.tom === 'orange'
                  ? 'bg-[linear-gradient(160deg,#FFF1E6,#fff_70%)]'
                  : 'bg-[linear-gradient(160deg,#EAF0FF,#fff_70%)]'
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`inline-block rounded-full border px-3 py-1.5 text-xs font-bold bg-white ${
                    c.tom === 'orange' ? 'border-[#FFD9BD] text-[#B34E00]' : 'border-[#CFDBFF] text-[#1E4CC0]'
                  }`}
                >
                  {c.tag}
                </span>
                <span aria-hidden="true" className={`grid h-[54px] w-[54px] place-items-center rounded-2xl ${TOM[c.tom]}`}>
                  <Icone nome={c.icone} className="h-[26px] w-[26px]" />
                </span>
              </div>
              <div>
                <h3 className="mb-2.5 mt-[18px] text-[32px] font-extrabold leading-[1.1] tracking-[-0.025em] text-kl-ink">{c.titulo}</h3>
                <p>{c.desc}</p>
                <LinkAcao
                  href={c.site ?? buildWhatsAppUrl(c.mensagem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track={`produto_${c.titulo}`}
                  onClick={() => trackCta(`produto_${c.titulo}`)}
                  className="mt-3"
                >
                  {c.link}
                </LinkAcao>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
