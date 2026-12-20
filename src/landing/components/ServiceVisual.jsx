import React from 'react';
import { Icone, TOM } from '../icons';

// Ilustração de cada serviço (painel ao lado do texto). Decorativa: aria-hidden no contêiner.
function Cabecalho({ esquerda, direita, verde }) {
  return (
    <div className="mb-4 flex items-center justify-between text-kl-soft">
      <span className="kl-mono">{esquerda}</span>
      <span className={`kl-mono ${verde ? 'text-kl-green' : ''}`}>{direita}</span>
    </div>
  );
}

function Fluxo({ v }) {
  return (
    <>
      <Cabecalho esquerda={v.cabecalho} direita={v.status} verde />
      <div className="grid gap-2.5">
        {v.nos.map((n) => (
          <No key={n.texto} icone={n.icone} tom={n.tom} texto={n.texto} tag={n.tag} />
        ))}
        <Seta />
        <No icone={v.destaque.icone} texto={v.destaque.texto} tag={v.destaque.tag} destaque />
        <Seta />
        <No icone={v.final.icone} tom={v.final.tom} texto={v.final.texto} tag={v.final.tag} />
      </div>
    </>
  );
}

function No({ icone, tom, texto, tag, destaque }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 text-sm font-semibold text-kl-ink ${
        destaque ? 'border-kl-green-b bg-kl-green-l' : 'border-kl-line bg-white'
      }`}
    >
      <span className={`grid h-[30px] w-[30px] place-items-center rounded-lg ${destaque ? 'bg-white text-kl-green' : TOM[tom]}`}>
        <Icone nome={icone} className="h-4 w-4" />
      </span>
      {texto}
      <em className="ml-auto not-italic text-xs font-bold text-kl-green">{tag}</em>
    </div>
  );
}

function Seta() {
  return <div className="text-center text-[13px] leading-none text-kl-soft">↓</div>;
}

function Importacao({ v }) {
  return (
    <>
      <Cabecalho esquerda={v.cabecalho} direita={v.status} />
      <div className="grid gap-2.5">
        {v.arquivos.map((a) => (
          <div key={a.nome} className="flex items-center gap-3 rounded-xl border border-kl-line bg-white px-3.5 py-3 text-sm font-semibold text-kl-ink">
            <span className={`grid h-[30px] w-[30px] place-items-center rounded-lg ${TOM[a.tom]}`}>
              <Icone nome="file" className="h-4 w-4" />
            </span>
            {a.nome}
            <em className="ml-auto not-italic text-xs font-bold text-kl-green">{v.tag}</em>
          </div>
        ))}
        <div className="flex items-center justify-center rounded-xl border border-dashed border-kl-line bg-white px-3.5 py-3 text-sm font-semibold text-kl-soft">
          {v.arrastar}
        </div>
      </div>
    </>
  );
}

function Chat({ v }) {
  return (
    <>
      <Cabecalho esquerda={v.cabecalho} direita={v.status} verde />
      <div className="grid gap-2.5 text-sm">
        {v.mensagens.map((m, i) =>
          m.de === 'u' ? (
            <div key={i} className="max-w-[88%] justify-self-end rounded-[14px] rounded-br-[4px] bg-kl-bg2 px-3.5 py-2.5">
              {m.texto}
            </div>
          ) : (
            <div key={i} className="flex max-w-[88%] items-start gap-2.5 rounded-[14px] rounded-bl-[4px] bg-kl-green-l px-3.5 py-2.5 text-[#075E45]">
              <img src="/images/kea-face.webp" alt="" aria-hidden="true" width="24" height="24" decoding="async" className="h-6 w-6 flex-none rounded-full object-cover" />
              <span>{m.texto}</span>
            </div>
          )
        )}
      </div>
    </>
  );
}

function Rosca({ v }) {
  return (
    <>
      <Cabecalho esquerda={v.cabecalho} direita={v.status} />
      <div className="kl-donut mx-auto mb-4 grid h-[120px] w-[120px] place-items-center rounded-full" />
      <div className="grid gap-2 text-[13px]">
        {v.fatias.map((f) => (
          <div key={f.rotulo} className="flex justify-between">
            <span className="flex items-center">
              <b className={`mr-2 inline-block h-2.5 w-2.5 rounded-[3px] ${f.tom === 'green' ? 'bg-kl-green-b' : f.tom === 'blue' ? 'bg-kl-blue' : 'bg-kl-orange-b'}`} />
              {f.rotulo}
            </span>
            <strong>{f.valor}%</strong>
          </div>
        ))}
      </div>
    </>
  );
}

function Kanban({ v }) {
  return (
    <>
      <Cabecalho esquerda={v.cabecalho} direita={v.status} />
      <div className="grid grid-cols-3 gap-2">
        {v.colunas.map((c) => (
          <div key={c.titulo} className="min-h-[150px] rounded-[10px] bg-kl-bg2 p-2">
            <small className="mb-2 block text-xs font-bold text-kl-ink">{c.titulo}</small>
            {Array.from({ length: c.cards }).map((_, i) => (
              <span
                key={i}
                className={`mb-1.5 block h-6 rounded-md border ${c.concluida ? 'border-[#BDEBD9] bg-kl-green-l' : 'border-kl-line bg-white'}`}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default function ServiceVisual({ visual }) {
  const partes = {
    fluxo: Fluxo,
    importacao: Importacao,
    chat: Chat,
    rosca: Rosca,
    kanban: Kanban,
  };
  const Parte = partes[visual.tipo];
  return (
    <div aria-hidden="true" className="self-center rounded-[20px] border border-kl-line bg-white p-[22px] shadow-kl">
      {Parte && <Parte v={visual} />}
    </div>
  );
}
