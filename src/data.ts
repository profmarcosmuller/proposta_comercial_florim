// Conteúdo do Ecossistema Florim. Edite textos, ordem e links aqui.

export type FrenteId = 'servicos' | 'representacoes' | 'consultoria' | 'cursos';

export interface Sub {
  titulo: string;
  texto: string;
}

export interface Categoria {
  id: string;
  frente: FrenteId;
  /** Nome curto: crumb, faixa interna da roda e identificação nos scripts. */
  rotulo: string;
  /** Nomenclatura técnica completa: título do cartão e mensagens de contato. */
  nome: string;
  /** Quebra manual do rótulo na roda. */
  linhas?: string[];
  grupo?: string;
  chamada?: string;
  resumo: string;
  subs: Sub[];
  acao: { tipo: 'contato' | 'cursos'; texto: string };
}

// Textos da abertura do ecossistema.
export const textos = {
  subtitulo: 'Um só parceiro, soluções completas.',
  // **texto** fica em negrito.
  apresentacao: 'Engenharia, representações, consultoria e capacitação sob a mesma marca. Mais de **10 anos** entregando projetos 360°.',
};
export const config = {
  // Página pública da Universidade Corporativa Florim (o endereço /AVA/Administrador é o painel interno).
  cursosUrl: 'https://florimengenharia.plataformaead.br.com/',
  certificado: 'R$ 59,90',
  // Somente dígitos, com país e DDD (ex.: 5547999999999). Vazio esconde o botão de contato.
  // Comercial: +55 47 9133-2477.
  whatsapp: '554791332477',
  email: 'comercial2@florimengenharia.com.br',
};

export const frentes: Record<FrenteId, { nome: string; curto: string }> = {
  servicos: { nome: 'Serviços de engenharia', curto: 'Serviços' },
  representacoes: { nome: 'Representações', curto: 'Representações' },
  consultoria: { nome: 'Consultoria', curto: 'Consultoria' },
  cursos: { nome: 'Capacitação SST', curto: 'Capacitação' },
};

const proposta = { tipo: 'contato', texto: 'Solicitar proposta' } as const;

export const categorias: Categoria[] = [
  {
    id: 'agrimensura', frente: 'servicos', rotulo: 'Topografia e Agrimensura', linhas: ['Topografia e', 'Agrimensura'],
    nome: 'Topografia, Agrimensura e Geotecnologias', acao: proposta,
    resumo: 'Levantamentos, georreferenciamento e geotecnologias com precisão de campo e respaldo técnico.',
    subs: [
      { titulo: 'Levantamentos topográficos', texto: 'Levantamentos planialtimétricos e cadastrais, a base segura de qualquer projeto ou regularização.' },
      { titulo: 'Georreferenciamento', texto: 'Georreferenciamento de imóveis rurais e urbanos para registro, planejamento e decisão.' },
      { titulo: 'Aerofotogrametria', texto: 'Levantamentos aéreos que geram ortofotos, modelos do terreno e mapas de grandes áreas.' },
      { titulo: 'Retificação de áreas', texto: 'Medição, peças técnicas e memoriais para corrigir a área e os limites do imóvel na matrícula.' },
      { titulo: 'Locação de obras', texto: 'Marcação em campo de eixos, cotas e elementos do projeto para a obra começar no lugar certo.' },
    ],
  },
  {
    id: 'ambiental', frente: 'servicos', rotulo: 'Engenharia Ambiental', linhas: ['Engenharia', 'Ambiental'],
    nome: 'Engenharia Ambiental e Sanitária', acao: proposta,
    resumo: 'Gestão ambiental e saneamento para o empreendimento operar com segurança técnica e legal.',
    subs: [
      { titulo: 'Gestão ambiental', texto: 'Planos, programas e acompanhamento técnico para o empreendimento cumprir as exigências ambientais.' },
      { titulo: 'Saneamento', texto: 'Soluções de abastecimento de água e esgotamento sanitário para empreendimentos e loteamentos.' },
      { titulo: 'Tratamento de efluentes', texto: 'Projeto de sistemas de tratamento de efluentes sanitários e industriais.' },
      { titulo: 'Gerenciamento de resíduos', texto: 'Planos de gerenciamento de resíduos sólidos e da construção civil.' },
      { titulo: 'Recuperação de áreas degradadas', texto: 'Diagnóstico, plano e acompanhamento da recuperação de áreas degradadas.' },
    ],
  },
  {
    id: 'licenciamento', frente: 'servicos', rotulo: 'Licenciamento Ambiental', linhas: ['Licenciamento', 'Ambiental'],
    nome: 'Licenciamento e Regularização Ambiental', acao: proposta,
    resumo: 'Licenças, autorizações e condicionantes conduzidas do enquadramento à emissão.',
    subs: [
      { titulo: 'LAP, LAI e LAO', texto: 'Licenças prévia, de instalação e de operação: preparação, protocolo e acompanhamento até a emissão.' },
      { titulo: 'LAC e AuA', texto: 'Licença por adesão e compromisso e autorização ambiental para atividades que se enquadram nesses ritos.' },
      { titulo: 'DANC', texto: 'Declaração para atividades que não constam na lista de licenciamento ambiental.' },
      { titulo: 'Estudos ambientais', texto: 'Estudos e laudos exigidos no processo, do estudo simplificado ao EIA/RIMA.' },
      { titulo: 'Condicionantes', texto: 'Acompanhamento das condicionantes para manter a licença válida durante toda a operação.' },
    ],
  },
  {
    id: 'arquitetura', frente: 'servicos', rotulo: 'Arquitetura e Urbanismo', linhas: ['Arquitetura', 'e Urbanismo'],
    nome: 'Arquitetura e Urbanismo', acao: proposta,
    resumo: 'Projetos que unem função, estética e viabilidade, integrados às demais disciplinas desde o início.',
    subs: [
      { titulo: 'Projeto arquitetônico', texto: 'Concepção e projeto completo, pensado para a necessidade real do empreendimento.' },
      { titulo: 'Projeto executivo', texto: 'Detalhamento pronto para orçar e construir, compatibilizado com estrutura e instalações.' },
      { titulo: 'Acessibilidade', texto: 'Projetos e adequações conforme as normas de acessibilidade.' },
      { titulo: 'Estudos de viabilidade', texto: 'O que a legislação permite construir no terreno e o melhor aproveitamento da área.' },
      { titulo: 'Regularização de edificações', texto: 'Levantamento, peças técnicas e memoriais para regularizar edificações, inclusive em REURB.' },
    ],
  },
  {
    id: 'estrutural', frente: 'servicos', rotulo: 'Engenharia Estrutural', linhas: ['Engenharia', 'Estrutural'],
    nome: 'Engenharia Estrutural', acao: proposta,
    resumo: 'Estruturas seguras e econômicas, dimensionadas e detalhadas em sintonia com a arquitetura.',
    subs: [
      { titulo: 'Concreto armado', texto: 'Projeto de estruturas em concreto armado, da concepção ao detalhamento.' },
      { titulo: 'Estruturas metálicas', texto: 'Estruturas em aço para galpões, coberturas, mezaninos e ampliações.' },
      { titulo: 'Pré-moldados', texto: 'Projeto e verificação de estruturas com elementos pré-moldados de concreto.' },
      { titulo: 'Fundações', texto: 'Escolha e dimensionamento da fundação adequada ao solo e às cargas da obra.' },
      { titulo: 'Dimensionamento estrutural', texto: 'Cálculo e detalhamento de cada elemento, com pranchas prontas para orçar e executar.' },
    ],
  },
  {
    id: 'eletrico', frente: 'servicos', grupo: 'Complementares', rotulo: 'Instalações Elétricas', linhas: ['Instalações', 'Elétricas'],
    nome: 'Instalações Elétricas e Sistemas de Energia', acao: proposta,
    resumo: 'Instalações elétricas seguras e eficientes, da entrada de energia à proteção contra descargas.',
    subs: [
      { titulo: 'Projeto elétrico', texto: 'Projeto das instalações elétricas da edificação e dos sistemas associados.' },
      { titulo: 'SPDA e aterramento', texto: 'Proteção contra descargas atmosféricas e sistema de aterramento.' },
      { titulo: 'Iluminação', texto: 'Projeto de iluminação interna e externa, dimensionado para cada ambiente.' },
      { titulo: 'Entrada de energia', texto: 'Padrão de entrada e aprovação junto à concessionária.' },
      { titulo: 'Eficiência energética', texto: 'Soluções para reduzir o consumo e o custo de energia da edificação.' },
    ],
  },
  {
    id: 'hidrossanitario', frente: 'servicos', grupo: 'Complementares', rotulo: 'Instalações Hidrossanitárias', linhas: ['Instalações', 'Hidrossanitárias'],
    nome: 'Instalações Hidrossanitárias', acao: proposta,
    resumo: 'Água, esgoto e águas pluviais projetados para funcionar bem e durar.',
    subs: [
      { titulo: 'Água fria e quente', texto: 'Abastecimento e distribuição dimensionados para o uso real da edificação.' },
      { titulo: 'Esgotamento sanitário', texto: 'Coleta e destinação do esgoto conforme as normas e exigências locais.' },
      { titulo: 'Reservação', texto: 'Reservatórios dimensionados para o consumo e a reserva de incêndio.' },
      { titulo: 'Águas pluviais', texto: 'Captação, drenagem e aproveitamento da água da chuva da edificação e do terreno.' },
    ],
  },
  {
    id: 'ppci', frente: 'servicos', grupo: 'Complementares', rotulo: 'Segurança Contra Incêndio', linhas: ['Segurança', 'Contra Incêndio'],
    nome: 'Segurança Contra Incêndio e Pânico (PPCI)', acao: proposta,
    resumo: 'Projeto preventivo e regularização junto ao Corpo de Bombeiros Militar de Santa Catarina (CBMSC).',
    subs: [
      { titulo: 'Projeto preventivo', texto: 'Classificação da edificação, rotas de fuga, sinalização e sistemas exigidos pelas normas.' },
      { titulo: 'Hidrantes e sprinklers', texto: 'Sistemas de combate a incêndio por hidrantes e chuveiros automáticos.' },
      { titulo: 'Iluminação de emergência e alarmes', texto: 'Iluminação de emergência, detecção e alarme de incêndio.' },
      { titulo: 'Redes de GLP', texto: 'Projeto da central e da rede de distribuição de gás.' },
      { titulo: 'Regularização no CBMSC', texto: 'Protocolo, aprovação e acompanhamento até a vistoria e o atestado do Corpo de Bombeiros.' },
    ],
  },
  {
    id: 'telecom', frente: 'servicos', grupo: 'Complementares', rotulo: 'Telecomunicações e Redes', linhas: ['Telecomunicações', 'e Redes'],
    nome: 'Telecomunicações e Infraestrutura de Redes', acao: proposta,
    resumo: 'Infraestrutura de telecomunicações e redes pronta para a demanda de hoje e de amanhã.',
    subs: [
      { titulo: 'Cabeamento estruturado', texto: 'Projeto de cabeamento estruturado para dados, voz e imagem.' },
      { titulo: 'Redes de comunicação', texto: 'Entrada, prumadas e encaminhamentos de telecomunicações da edificação.' },
      { titulo: 'Infraestrutura lógica', texto: 'Salas técnicas, racks e pontos de rede planejados para o uso da edificação.' },
      { titulo: 'Segurança eletrônica', texto: 'Infraestrutura para CFTV, controle de acesso e alarmes.' },
    ],
  },
  {
    id: 'representacoes', frente: 'representacoes', rotulo: 'Representações', chamada: 'Técnicas e comerciais',
    nome: 'Representações Técnicas e Comerciais',
    acao: { tipo: 'contato', texto: 'Solicitar cotação' },
    resumo: 'Parceiros selecionados e um único ponto de contato: a Florim cuida do atendimento e da proposta.',
    subs: [
      { titulo: 'Sistemas construtivos', texto: 'Blocos e painéis pré-moldados de concreto: obra mais rápida, padronizada e com menos etapas.' },
      { titulo: 'Tecnologias', texto: 'Tecnologias para construção e indústria, apresentadas com o suporte técnico da Florim.' },
      { titulo: 'Equipamentos', texto: 'Equipamentos para obras e indústrias, cotados conforme a aplicação.' },
      { titulo: 'Materiais', texto: 'Agregados minerais e materiais de construção, cotados por especificação, volume e frete.' },
      { titulo: 'Soluções industriais', texto: 'Soluções para a operação industrial, indicadas a partir da necessidade da empresa.' },
    ],
  },
  {
    id: 'consultoria', frente: 'consultoria', rotulo: 'Consultoria', chamada: 'Técnica e empresarial',
    nome: 'Consultoria Técnica e Gestão Empresarial',
    acao: { tipo: 'contato', texto: 'Solicitar análise' },
    resumo: 'Planejamento, gestão e viabilidade para a empresa decidir com base em números e processos claros.',
    subs: [
      { titulo: 'Planejamento estratégico', texto: 'Diagnóstico do negócio, objetivos e plano de ação para chegar lá.' },
      { titulo: 'Gestão financeira', texto: 'Organização de custos, fluxo de caixa e indicadores para decidir com segurança.' },
      { titulo: 'Gestão de processos', texto: 'Mapeamento e melhoria dos processos para a empresa produzir mais com menos retrabalho.' },
      { titulo: 'Recursos humanos', texto: 'Estrutura de cargos, rotinas e desenvolvimento das equipes.' },
      { titulo: 'Viabilidade econômica', texto: 'Premissas, custos, capital, prazos e receitas em cenários comparáveis, antes de investir ou adquirir.' },
    ],
  },
  {
    id: 'cursos', frente: 'cursos', rotulo: 'Capacitação SST', chamada: 'Aulas gratuitas',
    nome: 'Capacitação e Treinamentos em Segurança e Saúde no Trabalho (SST)',
    acao: { tipo: 'cursos', texto: 'Acessar a plataforma' },
    resumo: `Treinamentos em segurança e saúde no trabalho na plataforma EAD da Florim. Aulas gratuitas, certificado por ${config.certificado}.`,
    subs: [
      { titulo: 'Treinamentos normativos', texto: 'Cursos das Normas Regulamentadoras (NRs) exigidas para cada função e atividade.' },
      { titulo: 'Educação corporativa', texto: 'Trilhas de treinamento para as equipes da sua empresa.' },
      { titulo: 'Capacitação profissional', texto: 'Cursos para quem quer se qualificar e crescer na carreira.' },
      { titulo: 'Plataforma EAD', texto: 'Aulas e módulos gratuitos, no seu ritmo, pelo computador ou pelo celular.' },
      { titulo: `Certificado ${config.certificado}`, texto: `Concluiu o curso? Emita seu certificado por ${config.certificado}.` },
    ],
  },
];

/** Divide o texto nos trechos marcados com **negrito**. */
export function negrito(t: string) {
  return t.split(/\*\*(.+?)\*\*/g);
}

export function linkEmail(cat: Categoria, sub?: Sub): string {
  const assunto = `Interesse: ${cat.nome}${sub ? ` · ${sub.titulo}` : ''}`;
  return `mailto:${config.email}?subject=${encodeURIComponent(assunto)}`;
}

export function linkContato(cat: Categoria, sub?: Sub): string | null {
  const tel = config.whatsapp.trim();
  if (!/^[1-9]\d{9,14}$/.test(tel)) return null;
  const interesse = cat.nome + (sub ? ` · ${sub.titulo}` : '');
  return `https://wa.me/${tel}?text=${encodeURIComponent(`Olá! Tenho interesse em ${interesse} com a Florim Engenharia.`)}`;
}
