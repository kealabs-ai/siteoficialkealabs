import React, { useEffect, useRef, useState } from 'react';
import { formulario } from '../../content/home';
import { Icone } from '../icons';
import { buildWhatsAppUrl } from '../../lib/whatsapp';
import { track, trackFormSubmit } from '../../lib/tracking';
import { submitLead } from '../../lib/leads';
import { prefersReducedMotion } from '../lib/scroll';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CAMPOS_OBRIGATORIOS = ['nome', 'email', 'interesse'];
const VAZIO = { nome: '', empresa: '', email: '', whatsapp: '', interesse: '', desafio: '' };

function validar(campo, valores) {
  const v = (valores[campo] || '').trim();
  if (campo === 'nome' || campo === 'interesse') return v ? '' : formulario.campos[campo].erro;
  if (campo === 'email') return EMAIL_RE.test(v) ? '' : formulario.campos.email.erro;
  return '';
}

function Campo({ id, nome, label, obrigatorio, erro, className = '', children }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[13.5px] font-bold text-kl-ink">
        {label}
        {obrigatorio && <span className="text-kl-orange"> *</span>}
      </label>
      {children}
      {erro && (
        <span id={`e-${nome}`} className="text-[12.5px] text-[#C0392B]">
          {erro}
        </span>
      )}
    </div>
  );
}

const CLASSE_INPUT =
  'min-h-[48px] w-full rounded-xl border border-[#CFD8E3] bg-white px-3.5 py-3 text-[15px] transition-colors focus:border-kl-blue focus:outline-none focus:ring-4 focus:ring-kl-blue/15 aria-[invalid=true]:border-[#C0392B]';

// Formulário de proposta: validação acessível, envio por WhatsApp ou e-mail e ponto de integração com o backend
export default function ContactForm() {
  const [valores, setValores] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const [enviadoVia, setEnviadoVia] = useState(null);
  const refs = useRef({});

  // Botão "Ou peça uma proposta" dos serviços: pré-seleciona o serviço e foca o nome
  useEffect(() => {
    const ouvir = (e) => {
      const servico = e.detail?.servico;
      if (!servico) return;
      setValores((v) => ({ ...v, interesse: servico }));
      setErros((x) => ({ ...x, interesse: '' }));
      setTimeout(() => refs.current.nome?.focus({ preventScroll: true }), prefersReducedMotion() ? 0 : 700);
    };
    window.addEventListener('kl:proposta', ouvir);
    return () => window.removeEventListener('kl:proposta', ouvir);
  }, []);

  const atualiza = (campo) => (e) => {
    const valor = e.target.value;
    setValores((v) => ({ ...v, [campo]: valor }));
    if (erros[campo]) setErros((x) => ({ ...x, [campo]: validar(campo, { ...valores, [campo]: valor }) }));
  };

  const blur = (campo) => () => {
    if (CAMPOS_OBRIGATORIOS.includes(campo)) {
      setErros((x) => ({ ...x, [campo]: validar(campo, valores) }));
    }
  };

  // O botão clicado (WhatsApp ou e-mail) indica o modo de envio
  const enviar = (e) => {
    e.preventDefault();
    const modo = e.nativeEvent?.submitter?.dataset?.via || 'wa';
    const novos = {};
    CAMPOS_OBRIGATORIOS.forEach((c) => {
      novos[c] = validar(c, valores);
    });
    setErros(novos);
    const primeiroInvalido = CAMPOS_OBRIGATORIOS.find((c) => novos[c]);
    if (primeiroInvalido) {
      refs.current[primeiroInvalido]?.focus();
      return;
    }

    const d = valores;
    const texto =
      `Olá! Vim pelo site da Kealabs.\n\nNome: ${d.nome}` +
      (d.empresa ? `\nEmpresa: ${d.empresa}` : '') +
      `\nE-mail: ${d.email}` +
      (d.whatsapp ? `\nWhatsApp: ${d.whatsapp}` : '') +
      `\nInteresse: ${d.interesse}` +
      (d.desafio ? `\n\nDesafio: ${d.desafio}` : '');

    trackFormSubmit(modo, d.interesse);
    submitLead({ ...d, origem: 'site', via: modo });

    if (modo === 'wa') {
      window.open(buildWhatsAppUrl(texto), '_blank', 'noopener,noreferrer');
    } else {
      const assunto = encodeURIComponent(formulario.assuntoEmail(d.interesse));
      const corpo = encodeURIComponent(texto);
      const mailto = `mailto:kealabs.ai@gmail.com?subject=${assunto}&body=${corpo}`;
      try {
        window.location.href = mailto;
      } catch {
        window.open(mailto, '_blank');
      }
    }
    setEnviadoVia(modo);
    track('form_ok', { via: modo });
  };

  const c = formulario.campos;
  const invalido = (campo) => (erros[campo] ? true : undefined);
  const descreve = (campo) => (erros[campo] ? `e-${campo}` : undefined);

  return (
    <form id="form" noValidate aria-labelledby="f-title" onSubmit={enviar} className="rounded-[22px] bg-white p-8 text-kl-body shadow-kl-lg max-[640px]:p-[22px]">
      <h3 id="f-title" className="mb-1 text-[22px] font-extrabold text-kl-ink">
        {formulario.titulo}
      </h3>
      <p className="mb-[22px] text-[14.5px] text-kl-muted">
        {formulario.sub.split('*')[0]}
        <span className="text-kl-orange">*</span>
        {formulario.sub.split('*')[1]}
      </p>

      <div className="grid grid-cols-2 gap-3.5 max-[640px]:grid-cols-1">
        <Campo id="f-nome" nome="nome" label={c.nome.rotulo} obrigatorio erro={erros.nome}>
          <input
            id="f-nome"
            ref={(el) => (refs.current.nome = el)}
            name="nome"
            autoComplete="name"
            value={valores.nome}
            onChange={atualiza('nome')}
            onBlur={blur('nome')}
            aria-invalid={invalido('nome')}
            aria-describedby={descreve('nome')}
            required
            className={CLASSE_INPUT}
          />
        </Campo>

        <Campo id="f-emp" nome="empresa" label={c.empresa.rotulo}>
          <input id="f-emp" name="empresa" autoComplete="organization" value={valores.empresa} onChange={atualiza('empresa')} className={CLASSE_INPUT} />
        </Campo>

        <Campo id="f-email" nome="email" label={c.email.rotulo} obrigatorio erro={erros.email}>
          <input
            id="f-email"
            ref={(el) => (refs.current.email = el)}
            name="email"
            type="email"
            autoComplete="email"
            value={valores.email}
            onChange={atualiza('email')}
            onBlur={blur('email')}
            aria-invalid={invalido('email')}
            aria-describedby={descreve('email')}
            required
            className={CLASSE_INPUT}
          />
        </Campo>

        <Campo id="f-tel" nome="telefone" label={c.whatsapp.rotulo}>
          <input
            id="f-tel"
            name="telefone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={c.whatsapp.placeholder}
            value={valores.whatsapp}
            onChange={atualiza('whatsapp')}
            className={CLASSE_INPUT}
          />
        </Campo>

        <Campo id="f-serv" nome="interesse" label={c.interesse.rotulo} obrigatorio erro={erros.interesse} className="col-span-full">
          <select
            id="f-serv"
            ref={(el) => (refs.current.interesse = el)}
            name="servico"
            value={valores.interesse}
            onChange={atualiza('interesse')}
            onBlur={blur('interesse')}
            aria-invalid={invalido('interesse')}
            aria-describedby={descreve('interesse')}
            required
            className={CLASSE_INPUT}
          >
            <option value="">{c.interesse.placeholderOpcao}</option>
            {formulario.grupos.map((g, gi) =>
              g.rotulo ? (
                <optgroup key={gi} label={g.rotulo}>
                  {g.opcoes.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </optgroup>
              ) : (
                g.opcoes.map((o) => <option key={o}>{o}</option>)
              )
            )}
          </select>
        </Campo>

        <Campo id="f-msg" nome="desafio" label={c.desafio.rotulo} className="col-span-full">
          <textarea
            id="f-msg"
            name="mensagem"
            placeholder={c.desafio.placeholder}
            value={valores.desafio}
            onChange={atualiza('desafio')}
            className={`${CLASSE_INPUT} min-h-24 resize-y`}
          />
        </Campo>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 min-[641px]:flex-row">
        <button
          type="submit"
          data-via="wa"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-kl-green px-[22px] py-[11px] font-bold text-white hover:bg-[#0B8A63]"
        >
          <Icone nome="chat" className="h-[18px] w-[18px]" />
          {formulario.enviarWa}
        </button>
        <button
          type="submit"
          data-via="mail"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#CFD8E3] bg-white px-[22px] py-[11px] font-bold text-kl-ink hover:border-[#9FB0C3]"
        >
          <Icone nome="mail" className="h-[18px] w-[18px]" />
          {formulario.enviarEmail}
        </button>
      </div>

      <div role="status" aria-live="polite" className={enviadoVia ? 'mt-3.5 rounded-xl bg-kl-green-l px-3.5 py-3 text-sm font-semibold text-[#075E45]' : ''}>
        {enviadoVia && (enviadoVia === 'wa' ? formulario.okWa : formulario.okEmail)}
      </div>
      <p className="mt-3.5 text-[12.5px] text-kl-soft">
        {formulario.nota}{' '}
        <a href="/privacidade" className="underline underline-offset-[3px]">
          {formulario.notaLink}
        </a>
        .
      </p>
    </form>
  );
}
