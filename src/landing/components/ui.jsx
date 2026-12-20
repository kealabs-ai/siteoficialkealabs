import React, { useEffect, useRef, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';
import { Icone } from '../icons';

// Contêiner padrão (largura máxima 1200px, com respiro lateral)
export function Container({ className = '', children, ...rest }) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}

// Rótulo de seção com bolinha verde
export function Eyebrow({ children, className = '' }) {
  return (
    <span
      className={`mb-3.5 inline-flex items-center gap-2 text-sm font-bold text-kl-green before:h-1.5 before:w-1.5 before:rounded-full before:bg-current before:content-[''] ${className}`}
    >
      {children}
    </span>
  );
}

// Cabeçalho de seção. `data-anchor-target` marca o bloco que fica 20px abaixo das barras fixas.
export function SectionHead({ eyebrow, titulo, id, intro, centro = false, className = '', children }) {
  return (
    <div data-anchor-target className={`mb-11 max-w-[720px] ${centro ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Reveal
        as="h2"
        id={id}
        className="text-[clamp(34px,4.2vw,52px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-kl-ink"
      >
        {titulo}
      </Reveal>
      {intro && (
        <Reveal as="p" className="mt-4 text-lg text-kl-muted">
          {intro}
        </Reveal>
      )}
      {children}
    </div>
  );
}

// Botão em pílula (dark, green ou line)
const VARIANTES = {
  dark: 'bg-kl-navy text-white hover:bg-[#13355C]',
  green: 'bg-kl-green text-white hover:bg-[#0B8A63]',
  line: 'border border-[#CFD8E3] bg-white text-kl-ink hover:border-[#9FB0C3]',
};

export function Btn({ variante = 'dark', className = '', seta = false, children, ...rest }) {
  return (
    <a
      className={`group inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-[22px] py-[11px] text-[15px] font-bold transition-colors ${VARIANTES[variante]} ${className}`}
      {...rest}
    >
      {children}
      {seta && (
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-[3px]">
          →
        </span>
      )}
    </a>
  );
}

// Link de ação (texto azul)
export function LinkAcao({ className = '', seta = true, children, ...rest }) {
  return (
    <a
      className={`group inline-flex min-h-[44px] items-center gap-1.5 font-bold text-kl-blue ${className}`}
      {...rest}
    >
      {children}
      {seta && (
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-[3px]">
          →
        </span>
      )}
    </a>
  );
}

// Círculo de ícone colorido
export function IconeTom({ nome, tom, className = 'h-10 w-10 rounded-xl', iconeClasse = 'h-[22px] w-[22px]' }) {
  const cores = {
    blue: 'bg-kl-blue-l text-kl-blue',
    violet: 'bg-kl-violet-l text-kl-violet',
    green: 'bg-kl-green-l text-kl-green',
    orange: 'bg-kl-orange-l text-kl-orange',
    yellow: 'bg-kl-yellow-l text-kl-yellow',
    gray: 'bg-kl-bg2 text-kl-ink',
  };
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center ${cores[tom] || cores.gray} ${className}`}>
      <Icone nome={nome} className={iconeClasse} />
    </span>
  );
}

// Revela o conteúdo quando entra na tela (fade + 22px). Com "reduzir movimento", mostra direto.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const reduz = useReducedMotion();
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    if (reduz) {
      setVisto(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduz]);

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`kl-rv ${visto ? 'kl-in' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
