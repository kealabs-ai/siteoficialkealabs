// Pré-renderiza as páginas públicas no build, para que o HTML inicial tenha o conteúdo
// (SEO). As demais rotas (ex.: /login) continuam sendo SPA: o shell é salvo em app-shell.html
// e o .htaccess/servidor usam esse arquivo como fallback.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const BUILD = path.join(ROOT, 'build');
const SSR_ENTRY = path.join(ROOT, '.ssr', 'entry-server.js');
const SITE = 'https://www.kealabs.com.br';

const pages = [
  {
    url: '/',
    file: 'index.html',
    head: null, // mantém o head padrão do index.html
  },
  {
    url: '/privacidade',
    file: path.join('privacidade', 'index.html'),
    head: {
      title: 'Política de Privacidade | Kealabs',
      description: 'Como a Kealabs trata dados pessoais. Documento provisório, em revisão.',
      path: '/privacidade',
      robots: 'index, follow',
    },
  },
];

function applyHead(html, head) {
  if (!head) return html;
  const url = `${SITE}${head.path}`;
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${head.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${head.description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${head.title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${head.description}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${head.title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${head.description}$2`)
    .replace(/<meta name="robots"[^>]*>\s*/, '')
    .replace('</head>', `  <meta name="robots" content="${head.robots}" />\n  </head>`);
}

async function main() {
  const shellPath = path.join(BUILD, 'index.html');
  const shell = await fs.readFile(shellPath, 'utf8');

  if (!shell.includes('<div id="root">')) {
    throw new Error('prerender: <div id="root"> não encontrado no index.html gerado pelo Vite.');
  }

  // 1) Shell da SPA: mesmo HTML, com a raiz vazia. Usado por rotas não pré-renderizadas.
  await fs.writeFile(path.join(BUILD, 'app-shell.html'), shell.replace(/<div id="root">[\s\S]*?<\/div>/, '<div id="root"></div>'));

  // 2) Páginas pré-renderizadas
  const { render } = await import(pathToFileURL(SSR_ENTRY).href);

  for (const page of pages) {
    const appHtml = render(page.url);
    let html = applyHead(shell, page.head).replace(
      /<div id="root">[\s\S]*?<\/div>/,
      `<div id="root" data-ssr="true">${appHtml}</div>`
    );
    const out = path.join(BUILD, page.file);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, html);
    console.log(`[prerender] ${page.url} -> build/${page.file.replace(/\\/g, '/')} (${appHtml.length} chars)`);
  }
}

main().catch((err) => {
  console.error('[prerender] falhou:', err);
  process.exit(1);
});
