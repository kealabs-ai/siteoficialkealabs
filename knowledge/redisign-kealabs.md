# Prompt: implementar o novo design do site da Kealabs

> **Como usar:** cole este prompt na ferramenta de desenvolvimento do projeto e **anexe junto** os arquivos `kealabs-redesign-v3.html` (referência visual e de comportamento) e `og-kealabs.jpg` (imagem de prévia para redes sociais).

---

## Contexto

Você vai implementar o redesign da landing page da **Kealabs** (Business Intelligence e Agentes de IA) no projeto atual, publicado em https://www.kealabs.com.br.

O arquivo anexo `kealabs-redesign-v3.html` é a **referência oficial**: um protótipo autocontido (HTML + CSS + JS num arquivo só) com o layout, os textos, as cores, as animações e os comportamentos aprovados. Seu trabalho é **reproduzir esse resultado fielmente dentro da arquitetura do projeto**, e não colar o HTML como está.

## Antes de escrever código

1. Analise o projeto e me diga: framework (React/Vite, Next.js etc.), como o estilo é feito (Tailwind, CSS Modules, styled-components…), roteamento, onde fica a landing atual e como funcionam a rota `/login` (Área do Cliente) e qualquer integração existente.
2. Apresente um **plano curto**: componentes que vai criar, arquivos que vai alterar e como vai tratar o SEO (item 7). Espere minha aprovação antes de implementar.

## Regras que não podem ser quebradas

- **Não altere** a Área do Cliente (`/login`), autenticação, backend, APIs nem outras rotas existentes. O botão "Área do Cliente" continua levando para `/login`.
- Use o **padrão de estilo que o projeto já usa**. Se for Tailwind, converta os tokens abaixo para o `tailwind.config`.
- **Nada de imagens em base64** (o protótipo usa só para ser portátil). Use arquivos em `public/` ou `src/assets/`.
- Componentize: nada de um único componente gigante.
- **Todos os textos num arquivo de conteúdo** (ex.: `src/content/home.ts`), para facilitar edição futura.
- Zero erros no console. TypeScript estrito, se o projeto usar TS.

## 1. Design tokens

| Token | Valor |
|---|---|
| navy (marca / fundos escuros) | `#0A2540` |
| ink (títulos) | `#0B1B2E` |
| body (texto) | `#3D4F63` |
| muted (texto secundário) | `#566779` |
| soft (legendas) | `#66778C` |
| bg / bg2 | `#FFFFFF` / `#F6F9FC` |
| line (bordas) | `#E3E9F0` |
| green (texto/botões) / green-b (destaques) / green-l (fundo) | `#0E9F73` / `#12B886` / `#E6F8F1` |
| blue / blue-l | `#2459E0` / `#EAF0FF` |
| orange / orange-b / orange-l | `#E8650A` / `#FF7A1A` / `#FFF1E6` |
| violet / violet-l | `#6A4BF0` / `#F1EDFF` |
| yellow / yellow-l | `#B7791F` / `#FFF4D6` |

- **Fontes:** Plus Jakarta Sans (400–800) para tudo; JetBrains Mono (500) para rótulos técnicos em caixa alta. **Hospede no próprio projeto** (ex.: `@fontsource/plus-jakarta-sans`), sem Google Fonts.
- **Raio:** 20px nos cards (24–32px nos blocos grandes); botões em pílula (999px).
- **Sombras:** a leve e a grande do protótipo (`--sh` e `--sh-lg`).
- **Breakpoints:** 1024px (vira menu mobile, grids empilham) e 640px (celular).
- **Ícones:** use `lucide-react` (ou equivalente do framework) com os mesmos ícones do protótipo: plug, monitor, bot, bar-chart, rocket, compass, target, dumbbell, scale, lightbulb, clock, trending-up, star, search, database, shopping-cart, file-text, map-pin, mail, smartphone, message-circle, check, plus, x, menu, arrow-up, pause, play, user.

## 2. Estrutura da página (ordem e componentes)

1. **ScrollProgress**: barra de 3px no topo com o progresso da leitura (gradiente verde → azul).
2. **AnnouncementBar**: "NOVO · Conheça o KeaLex…". Tem botão de fechar e lembra a escolha no `localStorage` (sempre dentro de `try/catch`).
3. **Header** fixo com blur: logo, **MegaMenu** "Soluções" (2 colunas: 5 serviços + "Como trabalhamos" + rodapé "Fale com um consultor") e "Produtos" (3 itens), links Sobre/Dúvidas/Contato, botões "Área do Cliente" e "Fale com um Consultor".
4. **MobileDrawer**: painel lateral com Soluções e Produtos em sanfona, links e os dois botões.
5. **Hero**: selo com o rosto do Kea ("Oi, eu sou o Kea…"), título "Inteligência Artificial que **gera resultados.**" (degradê verde → azul), subtítulo e 2 CTAs.
6. **BentoGrid**: card grande do Kea com balão do agente "digitando" (3 mensagens em ciclo), +40%, 100%, gráfico "Do dado à decisão" e 4 pilares.
7. **Marquee**: faixa de palavras rolando (pausa no hover).
8. **SectionNav**: barra fixa logo abaixo do header, com as seções e a ativa destacada.
9. **ServicesTabs** (`#servicos`): 5 abas à esquerda; painel com texto, benefícios, CTAs e uma ilustração própria por serviço (fluxo, importação de arquivos, chat com o Kea, gráfico de rosca, kanban).
10. **Process** (`#processo`): 4 passos.
11. **Products** (`#produtos`): Consultoria Online em destaque, mais os cases Matheus Personal e KeaLex.
12. **About** (`#sobre`): imagem do Kea, texto, missão em citação e 3 números.
13. **FAQ** (`#faq`): 5 perguntas em sanfona (`<details>`).
14. **Contact** (`#contato`): canais (WhatsApp, e-mail, telefone, localização) + **ContactForm**.
15. **Footer**: 5 colunas, Política de Privacidade e CNPJ.
16. **FloatingWhatsApp** ("Fale com o Kea", aparece só depois do hero) e **BackToTop**.

Copie **todos os textos exatamente** como estão no protótipo.

## 3. Comportamentos (seguir à risca)

**Navegação por âncoras**
- Ao clicar em qualquer link `#secao`, role até que o **topo do bloco de título** (`.sec-head`, ou o bloco equivalente nas seções Sobre, FAQ e Contato) fique **20px abaixo das barras fixas** (header + SectionNav). Calcule a altura real das barras no momento do clique.
- No mobile (≤1024px), se a rolagem for para baixo, considere o header escondido (só a SectionNav visível).
- Desconte o deslocamento da animação de entrada se o bloco ainda não foi revelado.
- Depois de rolar, mova o foco para o `h2` da seção (`tabIndex=-1`, `preventScroll`).
- Atualize a URL com `history.replaceState` **dentro de `try/catch`**, porque falha em iframes e pré-visualizações.

**Header inteligente (mobile)**
- Esconde ao rolar para baixo (após 300px) e reaparece ao rolar para cima. A SectionNav sobe para `top: 0`.
- Durante a rolagem programática das âncoras, trave essa lógica por cerca de 1s.

**Seção ativa**
- Use `IntersectionObserver` (`rootMargin: -45% 0px -50% 0px`) para destacar o item na SectionNav e no menu principal, com `aria-current`. Centralize o item ativo na SectionNav quando ela rolar horizontalmente.

**MegaMenu**
- Abre no hover (só em dispositivos com hover), no clique e com seta para baixo.
- Fecha com Esc (devolvendo o foco ao botão), ao clicar fora e quando o foco sai.
- Mantenha `aria-expanded` e `aria-controls` corretos.

**Abas de serviços** (padrão WAI-ARIA Tabs)
- `role=tablist/tab/tabpanel`, `aria-selected`, `aria-controls`, tabindex roving.
- Setas, Home e End trocam de aba.
- Troca automática a cada 8s, só com a seção visível. A barra de progresso da aba ativa acompanha o tempo.
- A troca automática para quando o usuário clica, foca ou passa o mouse. Há um botão **"Pausar/Retomar troca automática"** com `aria-pressed`.
- Links do mega menu e do rodapé com `data-tab` abrem a aba correspondente.

**CTAs com contexto**
- "Conversar sobre este serviço" abre `https://wa.me/5535984331546?text=` com a mensagem *"Olá! Vim pelo site da Kealabs e quero conversar sobre {serviço}."* em nova aba.
- "Ou peça uma proposta" rola até o formulário, pré-seleciona o serviço e foca o campo Nome.
- Produtos têm mensagens próprias (ver `data-msg` no protótipo).

**Formulário de contato**
- Campos: Nome\*, Empresa, E-mail\*, WhatsApp, Interesse\* (select com serviços, produtos e "Ainda não sei"), Desafio.
- Validação no blur e no envio, mensagem de erro por campo (`aria-invalid`, `aria-describedby`) e foco no primeiro campo inválido.
- Dois botões: **Enviar pelo WhatsApp** (abre `wa.me` com a mensagem formatada) e **Enviar por e-mail** (`mailto:` com assunto "Proposta: {interesse}", dentro de `try/catch`).
- Mensagem de sucesso em `role=status`.
- **Deixe pronto um ponto de integração** (função `submitLead(data)`) para salvarmos o contato num backend/CRM. Se o projeto já tiver backend, me pergunte antes de criar o endpoint.

**Medição**
- Todo CTA com `data-track`. Envie `{event:'cta_click', cta}` e `{event:'form_submit', via, servico}` para `window.dataLayer`, pronto para GA4/Tag Manager.

**Animações**
- Entrada suave dos blocos ao aparecer (fade + 22px), contadores de +40%/100%, digitação do Kea e marquee.
- **Com `prefers-reduced-motion: reduce`, desligue todas** e mostre o texto do Kea estático.

## 4. Acessibilidade (obrigatório)

- Link "Pular para o conteúdo" e `<main id="main">`.
- `:focus-visible` com contorno de 3px azul em tudo que é clicável.
- Área de toque mínima de 44px em botões e links no mobile.
- Contraste AA nos textos. Use os tokens acima, que já foram ajustados.
- Imagens do Kea com `alt` descritivo. Rostos decorativos do Kea com `aria-hidden`.
- Hierarquia de títulos correta: um `h1`, `h2` por seção, `h3` em cards.

## 5. Imagens e arquivos

- **Kea:** use a arte original em alta resolução (vou fornecer, de preferência PNG com fundo transparente). Até lá, extraia as imagens do protótipo e salve como **WebP** em `public/images/` (kea-hero e kea-face).
- `loading="lazy"` fora da primeira dobra, `width`/`height` definidos (sem "pulos" no layout) e `fetchpriority="high"` na imagem do hero.
- Coloque `og-kealabs.jpg` na raiz pública, para ficar acessível em `/og-kealabs.jpg`.

## 6. Página de privacidade

- Crie a rota **`/privacidade`** com um layout simples (header + conteúdo + footer) e um texto **provisório claramente marcado como "TODO: revisar com jurídico"**. Não invente cláusulas legais detalhadas.

## 7. SEO (prioridade alta)

Hoje o site entrega um HTML vazio ("ative o JavaScript") e o Google não lê o conteúdo. Resolva isto:

- Garanta que o **conteúdo da home esteja no HTML inicial**: pré-renderização/SSG (ex.: `vite-plugin-prerender`/`vite-react-ssg` em Vite, ou `output: 'export'`/SSG no Next). Proponha a opção de menor impacto para o projeto.
- `<title>`, meta description, canonical, Open Graph e Twitter Card (copie do protótipo) e o **JSON-LD `ProfessionalService`** do protótipo.
- `robots.txt` e `sitemap.xml` (home + `/privacidade`; `/login` com `noindex`).
- `lang="pt-BR"` e `theme-color` `#0A2540`.

## 8. Critérios de aceite

- [ ] Visual igual ao protótipo em 1366px, 1024px, 768px e 390px.
- [ ] `/login` e demais rotas funcionando como antes.
- [ ] Todos os comportamentos do item 3 funcionando, inclusive pelo teclado.
- [ ] Lighthouse (mobile): Performance ≥ 90, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO = 100.
- [ ] HTML inicial da home contém os textos (verificar com `curl` ou "Exibir código-fonte").
- [ ] Nenhum erro no console. Nenhuma imagem base64. Fontes servidas localmente.
- [ ] Textos centralizados no arquivo de conteúdo.

## 9. Entrega

Ao final, me envie:
1. A lista de arquivos criados e alterados.
2. Como rodar e testar localmente.
3. Os resultados do Lighthouse.
4. **Pendências que dependem de mim**:
   - arte original do Kea;
   - texto da Política de Privacidade;
   - integração do formulário com backend/CRM;
   - ID do GA4/Tag Manager;
   - e-mail com domínio próprio;
   - depoimentos e números reais;
   - revisão dos conteúdos novos (seção "Como trabalhamos", FAQ, benefícios e números ilustrativos dos gráficos).
