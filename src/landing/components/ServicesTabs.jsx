import React, { useEffect, useRef, useState } from 'react';
import { servicosSecao, servicos } from '../../content/home';
import { Container, SectionHead, Btn, LinkAcao, Reveal } from './ui';
import { Icone } from '../icons';
import ServiceVisual from './ServiceVisual';
import useReducedMotion from '../hooks/useReducedMotion';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { trackCta } from '../../lib/tracking';
import { isMobile } from '../lib/scroll';

const INTERVALO = 8000;
const TOTAL = servicosSecao.abas.length;

// Abas de serviços (padrão WAI-ARIA Tabs): setas, Home, End; troca automática a cada 8s,
// só com a seção visível; para ao clicar, focar ou passar o mouse; botão de pausar/retomar.
export default function ServicesTabs() {
  const reduz = useReducedMotion();
  const [atual, setAtual] = useState(0);
  const [auto, setAuto] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const [sobMouse, setSobMouse] = useState(false);
  const secRef = useRef(null);
  const tabRefs = useRef([]);

  // Movimento reduzido desliga a troca automática (ajusta quando a preferência muda)
  useEffect(() => {
    setAuto(!reduz);
  }, [reduz]);

  // Só troca com a seção visível
  useEffect(() => {
    const el = secRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Temporizador da troca automática
  useEffect(() => {
    if (!auto || !visivel || sobMouse) return undefined;
    const t = setTimeout(() => setAtual((i) => (i + 1) % TOTAL), INTERVALO);
    return () => clearTimeout(t);
  }, [auto, visivel, sobMouse, atual]);

  // Links do menu e do rodapé com data-tab abrem a aba correspondente
  useEffect(() => {
    const abrir = (e) => {
      setAuto(false);
      setAtual(e.detail);
    };
    window.addEventListener('kl:tab', abrir);
    return () => window.removeEventListener('kl:tab', abrir);
  }, []);

  const selecionar = (i, focar = false) => {
    setAuto(false);
    setAtual(i);
    if (focar) tabRefs.current[i]?.focus();
    if (isMobile()) {
      tabRefs.current[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduz ? 'auto' : 'smooth' });
    }
  };

  const teclado = (e, i) => {
    let j = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % TOTAL;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + TOTAL) % TOTAL;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = TOTAL - 1;
    if (j !== null) {
      e.preventDefault();
      selecionar(j, true);
    }
  };

  return (
    <section
      ref={secRef}
      id="servicos"
      aria-labelledby="h-serv"
      className="scroll-mt-0 py-[88px] max-[640px]:py-16"
    >
      <Container>
        <SectionHead
          eyebrow={servicosSecao.eyebrow}
          titulo={servicosSecao.titulo}
          id="h-serv"
          intro={servicosSecao.intro}
        />

        <div className="grid grid-cols-[380px_1fr] items-start gap-7 max-[1024px]:grid-cols-1">
          <div className="flex min-w-0 flex-col gap-3">
            <div
              role="tablist"
              aria-label={servicosSecao.listaAria}
              onFocus={() => auto && setAuto(false)}
              onMouseEnter={() => setSobMouse(true)}
              onMouseLeave={() => setSobMouse(false)}
              className="flex flex-col gap-1.5 max-[1024px]:flex-row max-[1024px]:overflow-x-auto max-[1024px]:p-1 [scrollbar-width:none]"
            >
              {servicosSecao.abas.map((aba, i) => {
                const sel = i === atual;
                return (
                  <button
                    key={aba.titulo}
                    ref={(el) => (tabRefs.current[i] = el)}
                    type="button"
                    role="tab"
                    id={`tab-${i}`}
                    aria-controls={`panel-${i}`}
                    aria-selected={sel}
                    tabIndex={sel ? 0 : -1}
                    onClick={() => selecionar(i)}
                    onKeyDown={(e) => teclado(e, i)}
                    className={`flex min-h-[64px] items-center gap-4 rounded-2xl border px-[18px] py-4 text-left transition-all max-[1024px]:min-w-0 max-[1024px]:flex-none max-[1024px]:px-3.5 max-[1024px]:py-2.5 ${
                      sel ? 'border-kl-line bg-white shadow-kl' : 'border-transparent hover:bg-kl-bg2'
                    }`}
                  >
                    <span className={`grid h-11 w-11 flex-none place-items-center rounded-xl transition-colors max-[640px]:h-9 max-[640px]:w-9 ${sel ? 'bg-kl-green-l text-kl-green' : 'bg-kl-bg2 text-kl-ink'}`}>
                      <Icone nome={aba.icone} />
                    </span>
                    <span className="min-w-0">
                      <small className="block font-mono text-[11px] text-kl-soft max-[640px]:hidden">0{i + 1}</small>
                      <strong className="block text-base leading-snug text-kl-ink max-[640px]:text-sm">{aba.titulo}</strong>
                      <span
                        aria-hidden="true"
                        className={`mt-2.5 h-0.5 overflow-hidden rounded-sm bg-kl-line max-[1024px]:hidden ${sel ? 'block' : 'hidden'}`}
                      >
                        <i
                          key={sel ? `${atual}-${auto}` : 'off'}
                          className={`block h-full w-0 bg-kl-green-b ${sel && auto ? 'kl-fill' : ''}`}
                        />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={!auto}
              onClick={() => setAuto((a) => !a)}
              className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-kl-line bg-white px-3.5 text-[13px] font-semibold text-kl-muted hover:text-kl-ink"
            >
              <Icone nome={auto ? 'pause' : 'play'} className="h-[18px] w-[18px]" />
              <span>{auto ? servicosSecao.pausar : servicosSecao.retomar}</span>
            </button>
          </div>

          <div className="min-w-0">
            {servicosSecao.abas.map((aba, i) => {
              const sel = i === atual;
              const msg = servicosSecao.mensagemWa(aba.titulo);
              return (
                <div
                  key={aba.titulo}
                  role="tabpanel"
                  id={`panel-${i}`}
                  aria-labelledby={`tab-${i}`}
                  tabIndex={0}
                  hidden={!sel}
                  className={`min-h-[520px] grid-cols-[1.1fr_0.9fr] items-start gap-9 rounded-block border border-kl-line bg-kl-bg2 p-11 max-[1024px]:min-h-0 max-[1024px]:grid-cols-1 max-[1024px]:p-7 ${
                    sel ? 'kl-panel-in' : ''
                  } ${sel ? 'grid' : ''}`}
                >
                  <div>
                    <span className="kl-mono text-kl-green">{aba.kicker}</span>
                    <h3 className="mb-4 mt-2.5 text-[34px] font-extrabold leading-[1.1] tracking-[-0.025em] text-kl-ink">{aba.titulo}</h3>
                    <p className="text-[17px]">{aba.desc}</p>
                    <ul className="my-[26px] mb-[30px] grid list-none gap-3">
                      {aba.beneficios.map((b) => (
                        <li key={b} className="flex items-start gap-3 font-medium text-kl-ink">
                          <span className="grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-kl-green-l p-1 text-kl-green">
                            <Icone nome="check" className="h-3.5 w-3.5" />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2">
                      <Btn
                        href={buildWhatsAppUrl(msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        seta
                        data-track={`servico_wa_${aba.titulo}`}
                        onClick={() => trackCta(`servico_wa_${aba.titulo}`)}
                      >
                        {servicosSecao.ctaWa}
                      </Btn>
                      <LinkAcao
                        href="#contato"
                        onClick={() => {
                          trackCta(`servico_form_${aba.titulo}`);
                          window.dispatchEvent(new CustomEvent('kl:proposta', { detail: { servico: aba.titulo } }));
                        }}
                      >
                        {servicosSecao.ctaProposta}
                      </LinkAcao>
                    </div>
                  </div>
                  <ServiceVisual visual={aba.visual} />
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
