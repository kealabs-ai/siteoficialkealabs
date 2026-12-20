import React, { useEffect, useState } from 'react';
import { bento, hero } from '../../content/home';
import { Icone, TOM } from '../icons';
import { Reveal } from './ui';
import useReducedMotion from '../hooks/useReducedMotion';
import useCountUp from '../hooks/useCountUp';

// Contador animado (+40%, 100%) — mostra o valor final se "reduzir movimento" estiver ativo
function Contador({ valor, prefixo = '', sufixo = '', reduz }) {
  const [ref, atual] = useCountUp(valor, reduz);
  return (
    <strong ref={ref} className="block text-[52px] font-extrabold leading-none tracking-[-0.04em] text-kl-ink max-[640px]:text-[38px]">
      {prefixo}
      {atual}
      {sufixo}
    </strong>
  );
}

// Balão do agente Kea digitando (3 mensagens em ciclo)
function AgenteDigitando({ reduz }) {
  const mensagens = bento.mensagensAgente;
  const [indice, setIndice] = useState(0);
  const [texto, setTexto] = useState(mensagens[0]);
  const [digitando, setDigitando] = useState(false);

  useEffect(() => {
    if (reduz) return undefined;
    let intervalo;
    let pausa;
    let i = 0;
    const m = mensagens[indice];
    setTexto('');
    setDigitando(true);
    intervalo = setInterval(() => {
      i += 1;
      setTexto(m.slice(0, i));
      if (i >= m.length) {
        clearInterval(intervalo);
        setDigitando(false);
        pausa = setTimeout(() => setIndice((n) => (n + 1) % mensagens.length), 2600);
      }
    }, 30);
    return () => {
      clearInterval(intervalo);
      clearTimeout(pausa);
    };
  }, [indice, reduz, mensagens]);

  return (
    <div aria-hidden="true" className="absolute bottom-4 left-4 right-4 flex min-h-[56px] items-center gap-3 rounded-[14px] bg-white/95 px-3.5 py-3 text-sm font-semibold text-kl-ink shadow-kl backdrop-blur-[10px]">
      <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-lg bg-kl-green font-extrabold text-white">K</span>
      <span className={digitando && !reduz ? 'kl-caret' : ''}>{texto}</span>
    </div>
  );
}

export default function BentoGrid() {
  const reduz = useReducedMotion();
  const { grafico } = bento;

  return (
    <div className="mt-16 grid auto-rows-[minmax(150px,auto)] grid-cols-4 gap-4 max-[1024px]:grid-cols-2 max-[640px]:gap-3">
      {/* Card grande do Kea */}
      <Reveal
        role="img"
        aria-label={hero.keaAlt}
        className="relative col-span-2 row-span-2 min-h-[320px] overflow-hidden rounded-card border border-kl-line bg-[#EAF3FB] shadow-kl transition-all hover:-translate-y-[3px] hover:shadow-kl-lg max-[640px]:col-span-2 max-[640px]:min-h-[300px]"
      >
        <img
          src="/images/kea-hero.webp"
          alt=""
          aria-hidden="true"
          width="789"
          height="476"
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <AgenteDigitando reduz={reduz} />
      </Reveal>

      {bento.stats.map((s) => (
        <Reveal
          key={s.rotulo}
          className="relative overflow-hidden rounded-card border border-kl-line bg-white p-6 shadow-kl transition-all hover:-translate-y-[3px] hover:shadow-kl-lg max-[640px]:p-[18px]"
        >
          <span aria-hidden="true" className={`absolute right-[18px] top-[18px] grid h-[38px] w-[38px] place-items-center rounded-[10px] max-[640px]:hidden ${TOM[s.tom]}`}>
            <Icone nome={s.icone} className="h-[18px] w-[18px]" />
          </span>
          <Contador valor={s.valor} prefixo={s.prefixo} sufixo={s.sufixo} reduz={reduz} />
          <span className="text-sm text-kl-muted">{s.rotulo}</span>
        </Reveal>
      ))}

      <Reveal className="relative col-span-2 overflow-hidden rounded-card border border-kl-line bg-white p-6 shadow-kl transition-all hover:-translate-y-[3px] hover:shadow-kl-lg max-[640px]:col-span-2">
        <h3 className="text-[15px] font-extrabold text-kl-ink">{grafico.titulo}</h3>
        <small className="text-kl-muted">{grafico.legenda}</small>
        <div aria-hidden="true" className="mt-4 flex h-[78px] items-end gap-[7px]">
          {grafico.alturas.map((h, i) => (
            <i
              key={i}
              style={{ height: `${h}%`, animationDelay: reduz ? undefined : `${i * 40}ms` }}
              className={`kl-bar flex-1 rounded-[5px_5px_2px_2px] ${
                i >= grafico.destaqueDesde ? 'bg-gradient-to-b from-kl-green-b to-[#7BE3C3]' : 'bg-kl-blue-l'
              }`}
            />
          ))}
        </div>
      </Reveal>

      {bento.pilares.map((p) => (
        <Reveal
          key={p.titulo}
          className="flex flex-col justify-between gap-3.5 overflow-hidden rounded-card border border-kl-line bg-white p-6 shadow-kl transition-all hover:-translate-y-[3px] hover:shadow-kl-lg max-[640px]:p-[18px]"
        >
          <span aria-hidden="true" className={`grid h-11 w-11 place-items-center rounded-xl ${TOM[p.tom]}`}>
            <Icone nome={p.icone} />
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-kl-ink max-[640px]:text-base">{p.titulo}</h3>
            <p className="text-sm text-kl-muted">{p.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
