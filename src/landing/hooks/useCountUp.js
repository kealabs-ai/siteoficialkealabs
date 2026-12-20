import { useEffect, useRef, useState } from 'react';

// Conta de 0 até `alvo` quando o elemento entra na tela. Sem movimento: mostra o valor final.
export default function useCountUp(alvo, reduz) {
  const ref = useRef(null);
  const [valor, setValor] = useState(alvo);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduz) return undefined;
    let frame;
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        io.disconnect();
        const inicio = performance.now();
        const passo = (t) => {
          const k = Math.min((t - inicio) / 1300, 1);
          setValor(Math.round(alvo * (1 - Math.pow(1 - k, 3))));
          if (k < 1) frame = requestAnimationFrame(passo);
        };
        setValor(0);
        frame = requestAnimationFrame(passo);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [alvo, reduz]);

  return [ref, valor];
}
