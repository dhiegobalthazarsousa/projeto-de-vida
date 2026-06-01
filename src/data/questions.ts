export type ProfileType = 'tech' | 'human' | 'business' | 'creative';

export interface Option {
  id: string;
  text: string;
  profile: ProfileType;
  icon?: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Em um projeto de grupo na escola, qual papel você normalmente assume?",
    options: [
      { id: "1a", text: "Organizo as tarefas, planilhas e formato a apresentação final.", profile: "tech", icon: "laptop" },
      { id: "1b", text: "Garanto que todos estejam bem e ajudando quem tem dificuldade.", profile: "human", icon: "heart" },
      { id: "1c", text: "Tomo a frente, apresento o trabalho e defino a visão do grupo.", profile: "business", icon: "briefcase" },
      { id: "1d", text: "Fico responsável pelos slides, design e ideias criativas.", profile: "creative", icon: "palette" }
    ]
  },
  {
    id: 2,
    text: "Como você prefere resolver um problema complexo?",
    options: [
      { id: "2a", text: "Pesquiso no Google, leio documentação e testo soluções lógicas.", profile: "tech" },
      { id: "2b", text: "Converto com outras pessoas para entender diferentes perspectivas.", profile: "human" },
      { id: "2c", text: "Delego partes do problema e crio uma estratégia eficiente.", profile: "business" },
      { id: "2d", text: "Tento abordagens fora da caixa, desenhando mapas mentais.", profile: "creative" }
    ]
  },
  {
    id: 3,
    text: "O que mais te atrai em um ambiente de trabalho futuro?",
    options: [
      { id: "3a", text: "Equipamentos de ponta, sistemas avançados e inovação.", profile: "tech" },
      { id: "3b", text: "Contato direto com o público, ajudando a melhorar vidas.", profile: "human" },
      { id: "3c", text: "Ambiente competitivo, metas claras e possibilidade de crescimento rápido.", profile: "business" },
      { id: "3d", text: "Liberdade de horário, estúdio inspirador e autonomia.", profile: "creative" }
    ]
  },
  {
    id: 4,
    text: "Qual destas notícias mais chamaria sua atenção?",
    options: [
      { id: "4a", text: "'Nova Inteligência Artificial promete revolucionar a programação.'", profile: "tech" },
      { id: "4b", text: "'Descoberta médica aumenta a expectativa de vida em 10 anos.'", profile: "human" },
      { id: "4c", text: "'Startup de jovens atinge valor de mercado de 1 bilhão.'", profile: "business" },
      { id: "4d", text: "'Filme independente ganha os principais prêmios de arte mundiais.'", profile: "creative" }
    ]
  },
  {
    id: 5,
    text: "Qual dessas matérias você tem (ou tinha) mais facilidade?",
    options: [
      { id: "5a", text: "Matemática ou Física (Lógica e Números).", profile: "tech" },
      { id: "5b", text: "Biologia ou Sociologia (Vida e Pessoas).", profile: "human" },
      { id: "5c", text: "História ou Geografia (Contexto e Estratégia).", profile: "business" },
      { id: "5d", text: "Artes, Literatura ou Redação (Expressão).", profile: "creative" }
    ]
  },
  {
    id: 6,
    text: "No seu tempo livre, o que é mais provável que você faça?",
    options: [
      { id: "6a", text: "Jogar videogame, mexer no computador ou desmontar coisas.", profile: "tech" },
      { id: "6b", text: "Sair com amigos, ouvir os problemas deles ou fazer trabalho voluntário.", profile: "human" },
      { id: "6c", text: "Acompanhar influenciadores de sucesso, planejar como ganhar dinheiro.", profile: "business" },
      { id: "6d", text: "Ouvir música, desenhar, escrever ou assistir filmes cabeça.", profile: "creative" }
    ]
  },
  {
    id: 7,
    text: "Imagine que você ganhou um prêmio. Como você o utilizaria?",
    options: [
      { id: "7a", text: "Compraria o melhor computador ou gadget do mercado.", profile: "tech" },
      { id: "7b", text: "Faria uma viagem inesquecível com a família ou doaria uma parte.", profile: "human" },
      { id: "7c", text: "Investiria para multiplicar esse dinheiro rapidamente.", profile: "business" },
      { id: "7d", text: "Montaria meu próprio estúdio/oficina para realizar meus projetos.", profile: "creative" }
    ]
  },
  {
    id: 8,
    text: "Como você lida com regras rigorosas?",
    options: [
      { id: "8a", text: "Entendo a lógica por trás e as sigo se fizerem sentido sistêmico.", profile: "tech" },
      { id: "8b", text: "As sigo para manter a harmonia, mas questiono se prejudicarem alguém.", profile: "human" },
      { id: "8c", text: "Uso as regras a meu favor e aprendo como negociar dentro delas.", profile: "business" },
      { id: "8d", text: "Me sinto sufocado. Prefiro criar minhas próprias regras.", profile: "creative" }
    ]
  }
];
