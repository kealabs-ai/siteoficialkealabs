import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/kealabs_logo_strategic.png';
import { privacidade } from '../content/privacidade';

// Layout simples: header + conteúdo + footer. Texto provisório, a revisar com jurídico.
export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-kl-bg2 font-sans text-kl-body">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-kl-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <header className="border-b border-kl-line bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link to="/" className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline focus-visible:outline-3 focus-visible:outline-kl-blue">
            <img src={logo} alt="Kealabs" width="140" height="40" className="h-10 w-auto" />
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-kl-navy hover:text-kl-green focus-visible:outline focus-visible:outline-3 focus-visible:outline-kl-blue"
          >
            Voltar para o site
          </Link>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-3xl font-extrabold text-kl-ink">{privacidade.titulo}</h1>
        <p className="mt-2 text-sm text-kl-soft">{privacidade.atualizacao}</p>

        <div className="mt-8 rounded-card border border-kl-yellow/30 bg-kl-yellow-l p-4 text-sm font-semibold text-kl-yellow">
          {privacidade.aviso}
        </div>

        <div className="mt-8 space-y-8">
          {privacidade.secoes.map((secao) => (
            <section key={secao.titulo}>
              <h2 className="text-xl font-bold text-kl-ink">{secao.titulo}</h2>
              <p className="mt-3 leading-relaxed">{secao.texto}</p>
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-kl-line bg-white">
        <div className="mx-auto max-w-5xl px-5 py-6 text-sm text-kl-soft">
          <p>&copy; {new Date().getFullYear()} Kealabs. Todos os direitos reservados.</p>
          <p>CNPJ: 15.564.522/0001-93</p>
        </div>
      </footer>
    </div>
  );
}
