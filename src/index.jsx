import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './utils/extensionErrorHandler';

// Fontes hospedadas no próprio projeto (sem Google Fonts).
// Inter continua sendo a fonte do site atual (body em global.css); mesmos pesos que antes (400/600/800).
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/jetbrains-mono/500.css';

const container = document.getElementById('root');
const tree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Páginas pré-renderizadas (ver scripts/prerender.mjs) são hidratadas;
// as demais rotas (ex.: /login) são renderizadas no cliente, sem reaproveitar o HTML da home.
const PRERENDERED_PATHS = ['/', '/privacidade'];
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
const canHydrate =
  container.dataset.ssr === 'true' && PRERENDERED_PATHS.includes(currentPath);

if (canHydrate) {
  ReactDOM.hydrateRoot(container, tree);
} else {
  container.innerHTML = '';
  ReactDOM.createRoot(container).render(tree);
}

// Suprimir erros de console de extensões
const originalError = console.error;
console.error = function(...args) {
  if (
    args[0]?.toString?.().includes('MetaMask') ||
    args[0]?.toString?.().includes('Could not establish connection') ||
    args[0]?.toString?.().includes('Receiving end does not exist')
  ) {
    return;
  }
  originalError.apply(console, args);
};

const originalWarn = console.warn;
console.warn = function(...args) {
  if (
    args[0]?.toString?.().includes('MetaMask') ||
    args[0]?.toString?.().includes('Could not establish connection')
  ) {
    return;
  }
  originalWarn.apply(console, args);
};
