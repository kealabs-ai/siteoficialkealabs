import { useEffect, useState } from 'react';

// Seção ativa (para o menu e a SectionNav). Usa a faixa central da tela, como no protótipo.
export default function useActiveSection() {
  const [ativa, setAtiva] = useState('');
  useEffect(() => {
    const secoes = document.querySelectorAll('main section[id]');
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtiva(`#${e.target.id}`);
        }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secoes.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return ativa;
}
