import { useEffect, useRef, useState } from 'react';

// Estado do header: borda ao rolar e "esconder ao descer" (mobile, via classe no container).
// `travarRef` impede a troca enquanto uma rolagem programática (âncora) está em andamento.
export default function useHeaderScroll(travarRef, drawerRef) {
  const [rolou, setRolou] = useState(false);
  const [esconder, setEsconder] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setRolou(y > 10);
      if (!travarRef.current && Math.abs(y - lastY.current) > 6) {
        setEsconder(y > lastY.current && y > 300 && !drawerRef.current);
        lastY.current = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [travarRef, drawerRef]);

  return { rolou, esconder, setEsconder };
}
