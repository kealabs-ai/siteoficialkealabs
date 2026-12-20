// Todos os textos da landing page da Kealabs (copiados do protótipo kealabs-redesign-v3.html).
// Para editar um texto, altere apenas este arquivo.

export const site = {
  nome: 'Kealabs',
  url: 'https://www.kealabs.com.br',
  whatsapp: '5535984331546',
  whatsappExibicao: '(35) 98433-1546',
  email: 'kealabs.ai@gmail.com',
  localizacao: 'Passos, Brasil',
  cnpj: '15.564.522/0001-93',
};

export const meta = {
  titulo: 'Kealabs — Business Intelligence e Agentes de IA | Passos, MG',
};

export const announce = {
  pill: 'NOVO',
  antes: 'Conheça o ',
  link: 'KeaLex',
  linkHref: 'https://kealex.com.br/',
  linkTrack: 'announce_kealex',
  depois: ', escritório virtual inteligente para advocacia com IA integrada',
  fechar: 'Fechar aviso',
};

// Serviços usados no menu, no drawer, nas abas e no rodapé.
export const servicos = [
  { id: 0, titulo: 'Integração entre sistemas', curto: 'Integração entre sistemas', icone: 'plug', tom: 'blue' },
  { id: 1, titulo: 'Front-end e Sites Corporativos', curto: 'Front-end e Sites', icone: 'monitor', tom: 'violet' },
  { id: 2, titulo: 'Engenharia de IA', curto: 'Engenharia de IA', icone: 'bot', tom: 'green' },
  { id: 3, titulo: 'Criação de Dashboards', curto: 'Dashboards', icone: 'chart', tom: 'orange' },
  { id: 4, titulo: 'Consultoria de Lean Delivery', curto: 'Lean Delivery', icone: 'rocket', tom: 'yellow' },
];

export const nav = {
  solucoes: {
    rotulo: 'Soluções',
    itens: [
      { tab: 0, titulo: 'Integração entre sistemas', desc: 'Conecte dados para decidir melhor, vender mais e gastar menos.', icone: 'plug', tom: 'blue' },
      { tab: 1, titulo: 'Front-end e Sites Corporativos', desc: 'Telas intuitivas com importação automática de XLS, CSV e PDF.', icone: 'monitor', tom: 'violet' },
      { tab: 2, titulo: 'Engenharia de IA', desc: 'Agentes de IA que otimizam processos e geram análises.', icone: 'bot', tom: 'green' },
      { tab: 3, titulo: 'Criação de Dashboards', desc: 'Acompanhe o desempenho e encontre oportunidades.', icone: 'chart', tom: 'orange' },
      { tab: 4, titulo: 'Consultoria de Lean Delivery', desc: 'Menos desperdício, fluxo de valor mais rápido.', icone: 'rocket', tom: 'yellow' },
    ],
    comoTrabalhamos: { titulo: 'Como trabalhamos', desc: 'Do diagnóstico à melhoria contínua.', href: '#processo', icone: 'compass', tom: 'gray' },
    rodape: { texto: 'Não sabe por onde começar?', link: 'Fale com um consultor', href: '#contato', track: 'mega_consultor' },
  },
  produtos: {
    rotulo: 'Produtos',
    itens: [
      { titulo: 'Consultoria Online', desc: 'Venda consultorias online com checkout integrado.', icone: 'target', tom: 'green', href: '#produtos' },
      { titulo: 'Matheus Personal', desc: 'Case: consultoria esportiva com gestão de alunos e pagamentos.', icone: 'dumbbell', tom: 'orange', href: 'https://matheuspersonal.com.br/' },
      { titulo: 'KeaLex', desc: 'Case: escritório virtual para advocacia com IA.', icone: 'scale', tom: 'blue', href: 'https://kealex.com.br/' },
    ],
  },
  links: [
    { rotulo: 'Sobre', href: '#sobre', ativo: 'sobre' },
    { rotulo: 'Dúvidas', href: '#faq', ativo: 'faq' },
    { rotulo: 'Contato', href: '#contato', ativo: 'contato' },
  ],
  areaCliente: { rotulo: 'Área do Cliente', href: '/login', track: 'area_cliente' },
  consultor: { rotulo: 'Fale com um Consultor', href: '#contato', track: 'nav_consultor' },
  abrirMenu: 'Abrir menu',
  fecharMenu: 'Fechar menu',
  menuLabel: 'Menu',
  principal: 'Principal',
};

export const drawer = {
  solucoes: 'Soluções',
  produtos: 'Produtos',
  links: [
    { rotulo: 'Sobre', href: '#sobre' },
    { rotulo: 'Dúvidas frequentes', href: '#faq' },
    { rotulo: 'Contato', href: '#contato' },
  ],
  areaCliente: { rotulo: 'Área do Cliente', href: '/login', track: 'area_cliente_mobile' },
  consultor: { rotulo: 'Fale com um Consultor', href: '#contato', track: 'drawer_consultor' },
  logoAlt: 'Kealabs, voltar ao início',
};

export const hero = {
  chip: 'Oi, eu sou o Kea. Bem-vindo à Kealabs!',
  titulo: 'Inteligência Artificial que ',
  tituloDestaque: 'gera resultados.',
  lead: 'Business Intelligence, Data Analytics e Agentes de IA para transformar seus dados em decisões inteligentes e fazer seu negócio crescer mais rápido.',
  ctaPrincipal: { rotulo: 'Explorar Soluções', href: '#servicos', track: 'hero_explorar' },
  ctaSecundario: { rotulo: 'Falar com Consultor', href: '#contato', track: 'hero_consultor' },
  keaAlt: 'Kea, mascote da Kealabs, fazendo positivo ao lado de um notebook e painéis de IA',
};

export const bento = {
  mensagensAgente: [
    'Integrei seus sistemas. O dashboard de vendas já está atualizado!',
    'Importei as planilhas e PDFs automaticamente. Zero trabalho manual.',
    'Encontrei uma oportunidade de reduzir custos. Quer ver?',
  ],
  stats: [
    { valor: 40, prefixo: '+', sufixo: '%', rotulo: 'Aumento de Produtividade', icone: 'trend', tom: 'green' },
    { valor: 100, prefixo: '', sufixo: '%', rotulo: 'Satisfação Garantida', icone: 'star', tom: 'orange' },
  ],
  grafico: {
    titulo: 'Do dado à decisão',
    legenda: 'Dashboards que mostram onde otimizar',
    alturas: [30, 42, 38, 55, 50, 64, 72, 80, 88, 100],
    destaqueDesde: 6,
  },
  pilares: [
    { titulo: 'Mais inovação', desc: 'Tecnologia de ponta com suporte especializado.', icone: 'bulb', tom: 'blue' },
    { titulo: 'Mais eficiência', desc: 'Fim do trabalho manual com XLS, CSV e PDF.', icone: 'clock', tom: 'orange' },
    { titulo: 'Mais resultados', desc: 'Resultados mensuráveis, com visão de negócio.', icone: 'target', tom: 'violet' },
    { titulo: 'Agentes de IA', desc: 'Sua equipe livre para focar na estratégia.', icone: 'bot', tom: 'green' },
  ],
};

export const marquee = [
  'Business Intelligence',
  'Data Analytics',
  'Agentes de IA',
  'Integração entre sistemas',
  'Dashboards',
  'Sites Corporativos',
  'Lean Delivery',
  'Prompts Inteligentes',
];

export const subnav = {
  aria: 'Seções da página',
  itens: [
    { rotulo: 'Visão geral', href: '#home' },
    { rotulo: 'Soluções', href: '#servicos' },
    { rotulo: 'Como trabalhamos', href: '#processo' },
    { rotulo: 'Produtos e cases', href: '#produtos' },
    { rotulo: 'Sobre', href: '#sobre' },
    { rotulo: 'Dúvidas', href: '#faq' },
    { rotulo: 'Contato', href: '#contato' },
  ],
};

export const servicosSecao = {
  eyebrow: 'Nossos Serviços',
  titulo: 'Soluções completas em dados e inteligência artificial.',
  intro: 'Cinco frentes que se conectam: integramos seus sistemas, automatizamos com IA, mostramos os números e otimizamos o fluxo.',
  listaAria: 'Serviços',
  pausar: 'Pausar troca automática',
  retomar: 'Retomar troca automática',
  ctaWa: 'Conversar sobre este serviço',
  ctaProposta: 'Ou peça uma proposta',
  mensagemWa: (servico) => `Olá! Vim pelo site da Kealabs e quero conversar sobre ${servico}.`,
  abas: [
    {
      titulo: 'Integração entre sistemas',
      icone: 'plug',
      kicker: '01 / Integração',
      desc: 'Conecte dados do seu sistema de forma simples para tomar decisões inteligentes, otimizar vendas e reduzir custos.',
      beneficios: ['Dados de diferentes sistemas em um só lugar', 'Decisões inteligentes baseadas em dados', 'Vendas otimizadas e custos reduzidos'],
      visual: {
        tipo: 'fluxo',
        cabecalho: 'Fluxo de dados',
        status: '● ao vivo',
        nos: [
          { icone: 'db', tom: 'blue', texto: 'Sistema de gestão', tag: 'conectado' },
          { icone: 'cart', tom: 'orange', texto: 'Vendas', tag: 'conectado' },
        ],
        destaque: { icone: 'plug', texto: 'Kealabs · Integração', tag: 'sincronizado' },
        final: { icone: 'chart', tom: 'violet', texto: 'Decisões inteligentes', tag: 'pronto' },
      },
    },
    {
      titulo: 'Front-end e Sites Corporativos',
      icone: 'monitor',
      kicker: '02 / Front-end',
      desc: 'Crie telas inteligentes e intuitivas. Importe dados de XLS, CSV e PDFs de forma automática, eliminando o trabalho manual e aumentando a produtividade.',
      beneficios: ['Telas inteligentes e intuitivas', 'Importação automática de XLS, CSV e PDF', 'Fim do trabalho manual, mais produtividade'],
      visual: {
        tipo: 'importacao',
        cabecalho: 'Importação',
        status: '3 arquivos',
        arquivos: [
          { nome: 'vendas_dezembro.xlsx', tom: 'green' },
          { nome: 'clientes.csv', tom: 'blue' },
          { nome: 'notas_fiscais.pdf', tom: 'orange' },
        ],
        tag: '✓ importado',
        arrastar: 'Arraste arquivos aqui',
      },
    },
    {
      titulo: 'Engenharia de IA',
      icone: 'bot',
      kicker: '03 / IA',
      desc: 'Otimize processos com agentes de IA. Melhore a comunicação, forneça análises inteligentes e permita que sua equipe foque na estratégia.',
      beneficios: ['Agentes de IA que otimizam processos', 'Comunicação melhor e análises inteligentes', 'Equipe focada no que é estratégico'],
      visual: {
        tipo: 'chat',
        cabecalho: 'Agente Kea',
        status: '● online',
        mensagens: [
          { de: 'u', texto: 'Como foram as vendas desta semana?' },
          { de: 'k', texto: 'Já analisei os dados: houve crescimento em relação à semana anterior. Quer que eu monte o resumo para a reunião?' },
          { de: 'u', texto: 'Sim, por favor!' },
          { de: 'k', texto: 'Pronto, resumo enviado para a equipe. ✅' },
        ],
      },
    },
    {
      titulo: 'Criação de Dashboards',
      icone: 'chart',
      kicker: '04 / BI',
      desc: 'Transforme dados em decisões. Crie dashboards intuitivos para acompanhar o desempenho do seu negócio e identificar oportunidades de otimização.',
      beneficios: ['Dashboards intuitivos', 'Desempenho do negócio sempre à vista', 'Oportunidades de otimização identificadas'],
      visual: {
        tipo: 'rosca',
        cabecalho: 'Receita por canal',
        status: 'exemplo',
        fatias: [
          { rotulo: 'Online', valor: 62, tom: 'green' },
          { rotulo: 'Loja', valor: 22, tom: 'blue' },
          { rotulo: 'Parceiros', valor: 16, tom: 'orange' },
        ],
      },
    },
    {
      titulo: 'Consultoria de Lean Delivery',
      icone: 'rocket',
      kicker: '05 / Lean',
      desc: 'Ajustamos seus processos, eliminamos o desperdício e aceleramos seu fluxo de valor. Comece com o que você tem hoje, entregue melhor amanhã.',
      beneficios: ['Processos ajustados', 'Desperdício eliminado', 'Fluxo de valor acelerado'],
      visual: {
        tipo: 'kanban',
        cabecalho: 'Fluxo de valor',
        status: 'sprint',
        colunas: [
          { titulo: 'A fazer', cards: 2 },
          { titulo: 'Fazendo', cards: 2 },
          { titulo: 'Entregue', cards: 4, concluida: true },
        ],
      },
    },
  ],
};

export const processo = {
  eyebrow: 'Como trabalhamos',
  titulo: 'Comece com o que você tem hoje. Entregue melhor amanhã.',
  intro: 'Um caminho simples, do primeiro contato aos resultados mensuráveis.',
  passos: [
    { titulo: 'Diagnóstico', desc: 'Entendemos seu negócio, seus sistemas e onde estão os gargalos.', icone: 'search', tom: 'blue' },
    { titulo: 'Integração', desc: 'Conectamos os dados que você já tem, sem complicação.', icone: 'plug', tom: 'violet' },
    { titulo: 'Automação e IA', desc: 'Agentes de IA e telas inteligentes eliminam o trabalho manual.', icone: 'bot', tom: 'green' },
    { titulo: 'Resultados', desc: 'Dashboards para acompanhar o desempenho e melhorar sempre.', icone: 'chart', tom: 'orange' },
  ],
};

export const produtosSecao = {
  eyebrow: 'Produtos e cases',
  titulo: 'Soluções inovadoras para impulsionar seu negócio.',
  destaque: {
    tag: 'Produto Kealabs',
    icone: 'target',
    titulo: 'Consultoria Online',
    desc: 'Plataforma completa para vender consultorias online com checkout integrado.',
    recursos: ['Checkout integrado', 'Venda online', 'Gestão de clientes'],
    mock: { rotulo: 'Consultoria · exemplo', valor: 'Plano Premium', botao: 'Comprar' },
    link: 'Quero conhecer a plataforma',
    mensagem: 'Olá! Quero conhecer a plataforma Consultoria Online da Kealabs.',
  },
  cases: [
    {
      tag: 'Case de Sucesso',
      icone: 'dumbbell',
      tom: 'orange',
      titulo: 'Matheus Personal',
      desc: 'Plataforma de consultoria esportiva online com gestão de alunos e pagamentos integrados.',
      link: 'Conhecer o Matheus Personal',
      site: 'https://matheuspersonal.com.br/',
      mensagem: 'Olá! Vi o case Matheus Personal e quero uma plataforma parecida.',
    },
    {
      tag: 'Case de Sucesso',
      icone: 'scale',
      tom: 'blue',
      titulo: 'KeaLex',
      desc: 'Escritório virtual inteligente para advocacia moderna com IA integrada.',
      link: 'Conhecer o KeaLex',
      site: 'https://kealex.com.br/',
      mensagem: 'Olá! Quero saber mais sobre o KeaLex, o escritório virtual para advocacia.',
    },
  ],
};

export const sobre = {
  eyebrow: 'Sobre a Kealabs',
  titulo: 'Transformamos dados em insights estratégicos.',
  p1: 'A Kealabs é uma empresa especializada em Business Intelligence, Data Analytics e Inteligência Artificial. Desenvolvemos soluções personalizadas que transformam dados em insights estratégicos para impulsionar o crescimento do seu negócio.',
  citacao: '“Nossa missão é democratizar o acesso à inteligência de dados, oferecendo tecnologia de ponta com suporte especializado.”',
  p2: 'Combinamos expertise técnica com visão de negócio para entregar resultados mensuráveis.',
  selo: 'Passos, Brasil',
  imagemAlt: 'Kea, mascote da Kealabs',
  numeros: [
    { valor: 40, prefixo: '+', sufixo: '%', rotulo: 'Aumento de Produtividade' },
    { texto: 'IA', rotulo: 'Prompts Inteligentes' },
    { valor: 100, prefixo: '', sufixo: '%', rotulo: 'Satisfação Garantida' },
  ],
};

export const faq = {
  eyebrow: 'Dúvidas frequentes',
  titulo: 'Perguntas que costumamos ouvir.',
  naoEncontrou: 'Não encontrou o que procurava?',
  linkFaleConosco: 'Fale com a gente →',
  itens: [
    {
      pergunta: 'O que a Kealabs faz?',
      resposta: 'Somos especializados em Business Intelligence, Data Analytics e Inteligência Artificial. Integramos sistemas, criamos dashboards, desenvolvemos agentes de IA e sites corporativos, e oferecemos consultoria de Lean Delivery.',
    },
    {
      pergunta: 'Preciso trocar os sistemas que já uso?',
      resposta: 'Não. A ideia é começar com o que você tem hoje: conectamos os dados dos seus sistemas atuais para gerar decisões mais inteligentes.',
    },
    {
      pergunta: 'O que é um agente de IA?',
      resposta: 'É um assistente inteligente que executa tarefas e análises de forma automática, melhorando a comunicação e liberando sua equipe para focar na estratégia.',
    },
    {
      pergunta: 'Vocês automatizam planilhas e PDFs?',
      resposta: 'Sim. Criamos telas que importam dados de XLS, CSV e PDF de forma automática, eliminando o trabalho manual.',
    },
    {
      pergunta: 'Como começo um projeto?',
      resposta: 'Fale com um consultor pelo WhatsApp (35) 98433-1546, pelo e-mail kealabs.ai@gmail.com ou preencha o formulário de contato. Clientes ativos acompanham tudo pela Área do Cliente.',
    },
  ],
};

export const contato = {
  quem: 'Kea',
  quemSub: 'Um consultor de verdade responde você',
  titulo: 'Fale com um Consultor',
  intro: 'Entre em contato e descubra como podemos transformar seus dados em resultados. Escolha o canal que preferir.',
  canais: [
    {
      rotulo: 'WhatsApp · resposta em tempo real',
      valor: site.whatsappExibicao,
      href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Kealabs e quero falar com um consultor.')}`,
      externo: true,
      icone: 'chat',
      track: 'contato_whatsapp',
    },
    { rotulo: 'E-mail', valor: site.email, href: `mailto:${site.email}?subject=Contato%20pelo%20site`, icone: 'mail', track: 'contato_email' },
    { rotulo: 'Telefone', valor: site.whatsappExibicao, href: `tel:+${site.whatsapp}`, icone: 'phone', track: 'contato_telefone' },
    { rotulo: 'Localização', valor: site.localizacao, icone: 'pin' },
  ],
};

export const formulario = {
  titulo: 'Peça uma proposta',
  sub: 'Leva menos de 1 minuto. Campos com * são obrigatórios.',
  campos: {
    nome: { rotulo: 'Nome', obrigatorio: true, erro: 'Informe seu nome.' },
    empresa: { rotulo: 'Empresa' },
    email: { rotulo: 'E-mail', obrigatorio: true, erro: 'Informe um e-mail válido.' },
    whatsapp: { rotulo: 'WhatsApp', placeholder: '(00) 00000-0000' },
    interesse: { rotulo: 'Tenho interesse em', obrigatorio: true, erro: 'Escolha uma opção.', placeholderOpcao: 'Selecione…' },
    desafio: { rotulo: 'Conte um pouco sobre seu desafio', placeholder: 'Ex.: perdemos muito tempo juntando planilhas de vendas todo mês…' },
  },
  grupos: [
    { rotulo: 'Serviços', opcoes: servicos.map((s) => s.titulo) },
    { rotulo: 'Produtos', opcoes: ['Consultoria Online', 'KeaLex'] },
    { rotulo: '', opcoes: ['Ainda não sei, quero orientação'] },
  ],
  enviarWa: 'Enviar pelo WhatsApp',
  enviarEmail: 'Enviar por e-mail',
  okWa: 'Abrimos o WhatsApp com sua mensagem pronta. É só tocar em enviar!',
  okEmail: 'Abrimos seu e-mail com a mensagem pronta. É só enviar!',
  nota: 'Usamos seus dados apenas para responder ao seu contato. Veja a',
  notaLink: 'Política de Privacidade',
  assuntoEmail: (interesse) => `Proposta: ${interesse}`,
};

export const footer = {
  descricao: 'Business Intelligence e Agentes de IA.',
  colunas: [
    {
      titulo: 'Soluções',
      links: [
        { rotulo: 'Integração entre sistemas', href: '#servicos', tab: 0 },
        { rotulo: 'Front-end e Sites', href: '#servicos', tab: 1 },
        { rotulo: 'Engenharia de IA', href: '#servicos', tab: 2 },
        { rotulo: 'Dashboards', href: '#servicos', tab: 3 },
        { rotulo: 'Lean Delivery', href: '#servicos', tab: 4 },
      ],
    },
    {
      titulo: 'Produtos',
      links: [
        { rotulo: 'Consultoria Online', href: '#produtos' },
        { rotulo: 'Matheus Personal', href: 'https://matheuspersonal.com.br/', externo: true },
        { rotulo: 'KeaLex', href: 'https://kealex.com.br/', externo: true },
      ],
    },
    {
      titulo: 'Empresa',
      links: [
        { rotulo: 'Sobre Nós', href: '#sobre' },
        { rotulo: 'Como trabalhamos', href: '#processo' },
        { rotulo: 'Dúvidas', href: '#faq' },
        { rotulo: 'Área do Cliente', href: '/login', rota: true },
      ],
    },
    {
      titulo: 'Contato',
      links: [
        { rotulo: 'WhatsApp', href: `https://wa.me/${site.whatsapp}`, externo: true },
        { rotulo: 'E-mail', href: `mailto:${site.email}` },
        { rotulo: 'Formulário', href: '#form' },
        { rotulo: site.localizacao, href: '#contato' },
      ],
    },
  ],
  direitos: `© ${new Date().getFullYear()} Kealabs. Todos os direitos reservados.`,
  privacidade: { rotulo: 'Política de Privacidade', href: '/privacidade' },
  cnpj: `CNPJ: ${site.cnpj}`,
};

export const flutuantes = {
  whatsapp: {
    rotulo: 'Fale com o Kea',
    ariaLabel: 'Falar com a Kealabs no WhatsApp',
    mensagem: 'Olá! Vim pelo site da Kealabs.',
    track: 'float_whatsapp',
  },
  topo: 'Voltar ao topo',
};
