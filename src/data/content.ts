import {
  Bot, Boxes, ClipboardCheck, ClipboardList, Clock, Croissant, Factory, FileBarChart, Hammer,
  LayoutGrid, LineChart, Printer, RefreshCw, Search, Target, Warehouse, Workflow, Wrench,
  type LucideIcon,
} from 'lucide-react';

export interface IconItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const navItems = [
  { label: 'Problemas', href: '#problemas' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Segmentos', href: '#segmentos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export const problems: IconItem[] = [
  { icon: Clock, title: 'Tempo perdido procurando', text: 'Ferramentas, materiais e informações que ninguém encontra na hora em que precisa.' },
  { icon: Boxes, title: 'Estoque desorganizado', text: 'Falta de padronização no armazenamento, na identificação e na reposição.' },
  { icon: RefreshCw, title: 'Retrabalho e desperdício', text: 'Refazer o que já deveria estar pronto e perder material pelo caminho.' },
  { icon: ClipboardList, title: 'Falta de rotina operacional', text: 'Cada dia funciona de um jeito, e a organização depende de quem está presente.' },
  { icon: Workflow, title: 'Processos pouco eficientes', text: 'Atividades feitas sem padrão, com etapas desnecessárias ou fora de ordem.' },
  { icon: LineChart, title: 'Resultados sem acompanhamento', text: 'Dificuldade em medir o que acontece na operação e em enxergar a evolução.' },
];

export const services: IconItem[] = [
  { icon: Search, title: 'Diagnóstico e análise de processos', text: 'Levantamento de como o trabalho acontece hoje, do pedido à entrega.' },
  { icon: LayoutGrid, title: 'Organização operacional e 5S', text: 'Aplicação dos conceitos de 5S para deixar o ambiente organizado e fácil de manter.' },
  { icon: Target, title: 'Desperdícios e oportunidades de melhoria', text: 'Identificação de perdas de tempo, material e movimentação, e de onde agir primeiro.' },
  { icon: Workflow, title: 'Otimização de fluxos de trabalho', text: 'Reorganização da sequência das atividades para o trabalho fluir com menos interrupções.' },
  { icon: ClipboardCheck, title: 'Padronização de atividades e procedimentos', text: 'Rotinas e instruções simples, que a equipe consegue seguir no dia a dia.' },
  { icon: FileBarChart, title: 'Relatórios, indicadores e planos de ação', text: 'Documentos claros para acompanhar a operação e decidir o que melhorar.' },
  { icon: Bot, title: 'Inteligência artificial como apoio', text: 'Ferramentas de IA para apoiar análises, relatórios e materiais de gestão.' },
];

export interface Segment {
  id: string;
  name: string;
  icon: LucideIcon;
  examples: string[];
}

export const segments: Segment[] = [
  { id: 'oficinas', name: 'Oficinas mecânicas', icon: Wrench, examples: ['Organização de ferramentas e peças em locais definidos', 'Fluxo do veículo da entrada à entrega', 'Checklists padronizados para os serviços'] },
  { id: 'industrias', name: 'Pequenas indústrias', icon: Factory, examples: ['Organização do chão de fábrica e dos postos de trabalho', 'Fluxo entre setores e redução de movimentações desnecessárias', 'Rotinas de acompanhamento da produção'] },
  { id: 'marcenarias', name: 'Marcenarias', icon: Hammer, examples: ['Organização de madeiras, ferragens e ferramentas', 'Sequência de produção por projeto', 'Controle e aproveitamento de sobras'] },
  { id: 'padarias', name: 'Padarias', icon: Croissant, examples: ['Organização de insumos e controle de validade', 'Fluxo de produção entre os turnos', 'Padronização de rotinas de preparo e limpeza'] },
  { id: 'depositos', name: 'Depósitos', icon: Warehouse, examples: ['Endereçamento e identificação do estoque', 'Fluxo de recebimento, separação e expedição', 'Padronização da conferência de mercadorias'] },
  { id: 'comunicacao-visual', name: 'Comunicação visual', icon: Printer, examples: ['Organização de chapas, vinis e materiais de consumo', 'Fluxo do pedido: arte, produção e instalação', 'Padronização de briefing e aprovação de clientes'] },
];

export const processSteps = [
  { title: 'Diagnóstico', text: 'Conhecer a empresa e entender seus principais problemas.' },
  { title: 'Análise', text: 'Identificar falhas, desperdícios e oportunidades de melhoria.' },
  { title: 'Plano de ação', text: 'Definir prioridades e soluções.' },
  { title: 'Implementação', text: 'Auxiliar na organização e implantação das melhorias junto à equipe.' },
  { title: 'Acompanhamento', text: 'Verificar a evolução e orientar os próximos passos.' },
];

export const differentials = [
  { title: 'Visão de produção', text: 'Conhecimento em processos produtivos aplicado à realidade de empresas pequenas.' },
  { title: 'Melhoria contínua', text: 'Melhorias em etapas, com acompanhamento, para a organização se manter.' },
  { title: 'Organização operacional', text: 'Ambiente, materiais e rotinas organizados de forma simples e prática.' },
  { title: 'IA como ferramenta de apoio', text: 'Inteligência artificial para apoiar análises e relatórios. A decisão continua com quem conhece o negócio.' },
];

// TODO: substituir pelo texto definitivo da seção "Sobre mim".
export interface Credential {
  text: string;
  /** 'estudo' mostra o ícone de formatura; 'trabalho' mostra o capacete. */
  kind: 'estudo' | 'trabalho';
}

export const about: { paragraphs: string[]; credentials: Credential[] } = {
  paragraphs: [
  'Tenho formação em Processos de Produção pela FATEC-SP e experiência prática no ambiente industrial, no dia a dia do chão de fábrica.',
  'Uso esse conhecimento, com o apoio de ferramentas de inteligência artificial, para ajudar pequenas empresas a enxergar problemas, organizar a operação e tomar decisões melhores.',
],
  credentials: [
    { text: 'Processos de Produção — FATEC-SP', kind: 'estudo' },
    { text: 'MBA em Gestão de Negócios com IA — CAMPUS HIGIENÓPOLIS - em andamento', kind: 'estudo' },
    { text: 'Experiência prática em ambiente industrial e chão de fábrica', kind: 'trabalho' },
  ],
};