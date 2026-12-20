import { useEffect, useState } from 'react';

// Começa como false (igual no servidor) e ajusta depois do mount.
export default function useReducedMotion() {
  const [reduz, setReduz] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const atualiza = () => setReduz(mq.matches);
    atualiza();
    mq.addEventListener?.('change', atualiza);
    return () => mq.removeEventListener?.('change', atualiza);
  }, []);
  return reduz;
}
