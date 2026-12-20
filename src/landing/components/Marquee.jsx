import React from 'react';
import { marquee } from '../../content/home';

// Faixa de palavras em movimento (o conteúdo é repetido para o loop; a cópia fica oculta para leitores de tela)
export default function Marquee() {
  return (
    <div aria-hidden="true" className="kl-marq mt-[72px] overflow-hidden border-y border-kl-line bg-kl-bg2 py-[22px]">
      <div className="kl-marq-in flex w-max gap-14">
        {[...marquee, ...marquee].map((palavra, i) => (
          <span key={i} className="flex items-center gap-14 whitespace-nowrap text-[17px] font-bold text-[#7D8DA1]">
            {palavra}
          </span>
        ))}
      </div>
    </div>
  );
}
