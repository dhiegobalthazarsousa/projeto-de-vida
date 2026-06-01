import type { ProfileType } from './questions';

export interface ProfileResult {
  id: ProfileType;
  title: string;
  description: string;
  traits: string[];
  courses: { name: string; type: string }[];
  companies: string[];
  nextSteps: string[];
}

export const profiles: Record<ProfileType, ProfileResult> = {
  tech: {
    id: 'tech',
    title: 'O Inovador Tecnológico 💻',
    description: 'Você tem uma mente analítica, adora resolver problemas complexos e é fascinado por como as coisas funcionam. O futuro digital é o seu playground.',
    traits: ['Lógico', 'Analítico', 'Curioso', 'Focado'],
    courses: [
      { name: 'Ciência da Computação', type: 'Graduação' },
      { name: 'Engenharia de Software', type: 'Graduação' },
      { name: 'Análise e Desenvolvimento de Sistemas', type: 'Tecnólogo' },
      { name: 'Bootcamp de Programação Fullstack', type: 'Curso Livre' }
    ],
    companies: ['Google', 'Microsoft', 'Nubank', 'Startups de Tecnologia Locais'],
    nextSteps: [
      'Faça um curso gratuito de introdução à programação (ex: Python ou JavaScript).',
      'Participe de um Hackathon para estudantes ou iniciantes.',
      'Acompanhe canais no YouTube sobre tecnologia e desenvolvimento.',
      'Crie um perfil no GitHub e suba seus primeiros projetos.'
    ]
  },
  human: {
    id: 'human',
    title: 'O Cuidador Empático 🤝',
    description: 'Você tem um talento natural para entender os outros. Sua empatia e desejo de ajudar tornam você ideal para carreiras focadas no bem-estar humano.',
    traits: ['Empático', 'Comunicativo', 'Paciente', 'Altruísta'],
    courses: [
      { name: 'Psicologia', type: 'Graduação' },
      { name: 'Medicina ou Enfermagem', type: 'Graduação' },
      { name: 'Serviço Social', type: 'Graduação' },
      { name: 'Técnico em Enfermagem', type: 'Técnico' }
    ],
    companies: ['Hospitais (Einstein, Sírio-Libanês)', 'ONGs e Instituições Sociais', 'Clínicas Particulares', 'Escolas e Universidades'],
    nextSteps: [
      'Seja voluntário em alguma ONG ou projeto social da sua cidade.',
      'Converse com profissionais da saúde ou assistência para entender a rotina.',
      'Leia livros sobre inteligência emocional e comportamento humano.',
      'Busque estágios ou jovem aprendiz em ambientes de atendimento direto.'
    ]
  },
  business: {
    id: 'business',
    title: 'O Líder Estratégico 📈',
    description: 'Você tem visão, gosta de influenciar pessoas e sabe como organizar recursos para atingir grandes metas. O mundo dos negócios e da gestão te chama.',
    traits: ['Persuasivo', 'Organizado', 'Ambicioso', 'Comunicativo'],
    courses: [
      { name: 'Administração de Empresas', type: 'Graduação' },
      { name: 'Economia', type: 'Graduação' },
      { name: 'Marketing', type: 'Graduação' },
      { name: 'Gestão Financeira', type: 'Tecnólogo' }
    ],
    companies: ['Ambev', 'Itaú', 'Agências de Publicidade', 'Grandes Consultorias (McKinsey, Bain)'],
    nextSteps: [
      'Abra uma conta no LinkedIn e comece a seguir líderes do mercado.',
      'Leia livros clássicos de negócios (ex: "Pai Rico, Pai Pobre" ou "O Poder do Hábito").',
      'Tente criar um pequeno projeto empreendedor, mesmo que seja vender algo na escola.',
      'Pesquise sobre as tendências do mercado financeiro e marketing digital.'
    ]
  },
  creative: {
    id: 'creative',
    title: 'O Visionário Criativo 🎨',
    description: 'Você vê o mundo de forma diferente. Sua imaginação, sensibilidade e habilidade de expressão o tornam perfeito para carreiras criativas e artísticas.',
    traits: ['Imaginativo', 'Sensível', 'Original', 'Inovador'],
    courses: [
      { name: 'Design Gráfico / Produto', type: 'Graduação' },
      { name: 'Arquitetura e Urbanismo', type: 'Graduação' },
      { name: 'Cinema e Audiovisual', type: 'Graduação' },
      { name: 'Comunicação Social / Publicidade', type: 'Graduação' }
    ],
    companies: ['Agências de Design', 'Estúdios de Animação e Games', 'Produtoras de Vídeo', 'Empresas de Mídia (Globo, Netflix)'],
    nextSteps: [
      'Monte um portfólio digital (Behance, Instagram) com suas criações.',
      'Aprenda a usar ferramentas padrão da indústria (Adobe Creative Cloud, Figma).',
      'Consuma muita referência: vá a museus, assista filmes clássicos, estude história da arte.',
      'Faça freelas de design ou redação para amigos e pequenos negócios.'
    ]
  }
};
