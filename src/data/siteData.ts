export const SITE_URL = "https://beatrizalcacas.com.br";
export const WHATSAPP_NUMBER = "5511949296883";
export const INSTAGRAM_URL = "https://instagram.com/psi.beatrizalcacas";
export const INSTAGRAM_HANDLE = "@psi.beatrizalcacas";

export interface EmpathyPoint {
  id: "pensamentos" | "emocoes" | "vinculos" | "cansaco" | "reencontro";
  badge: string;
  title: string;
  quote: string;
  empathy: string;
  care: string;
  accent: "wine" | "olive";
}

export const EMPATHY_POINTS: Record<EmpathyPoint["id"], EmpathyPoint> = {
  pensamentos: {
    id: "pensamentos",
    badge: "Ansiedade & Sobrecarga",
    title: "Quando a mente não encontra descanso",
    quote: "“Às vezes, estamos tão ocupados tentando antecipar o que pode acontecer que deixamos de perceber o que está acontecendo conosco agora.”",
    empathy:
      "A preocupação constante com o que ainda não aconteceu pode tornar o presente um lugar difícil de habitar. Entre expectativas, cobranças e possibilidades, podemos perder de vista nossas próprias necessidades e a maneira como estamos vivendo.",
    care: "Buscamos compreender o que essa ansiedade representa em sua experiência, quais sentidos ela assume em sua vida e como você tem se relacionado com suas próprias cobranças, expectativas e possibilidades.",
    accent: "wine",
  },
  emocoes: {
    id: "emocoes",
    badge: "Angústia, Tristeza & Luto",
    title: "Emoções à flor da pele",
    quote: "“Nem sempre precisamos encontrar uma razão para sentir. Mas podemos nos permitir compreender o que cada sentimento revela sobre nós.”",
    empathy:
      "Há momentos em que as emoções parecem ocupar todo o espaço. Tristeza, frustração, angústia ou a sensação de estar prestes a transbordar podem tornar difícil compreender o que se passa consigo mesmo.",
    care: "Na perspectiva fenomenológico-existencial, buscamos compreender sua experiência emocional a partir da sua história e da maneira como você se relaciona com o mundo. Um espaço onde sentir não precisa ser justificado ou reprimido, mas pode ser acolhido e elaborado.",
    accent: "olive",
  },
  vinculos: {
    id: "vinculos",
    badge: "Relacionamentos & Rejeição",
    title: "Vínculos, limites e solidão",
    quote: "“Encontrar o outro sem precisar desaparecer para caber na relação.”",
    empathy:
      "Nossas relações também dizem muito sobre como nos percebemos e nos colocamos no mundo. Medo de abandono, insegurança, dificuldade em estabelecer limites ou a sensação de solidão mesmo na presença de outras pessoas podem atravessar a maneira como construímos nossos vínculos.",
    care: "Buscamos compreender como você tem vivido suas relações, os sentidos que atribui a elas e as tensões que surgem entre suas próprias necessidades e o encontro com o outro. Um espaço para reconhecer sua singularidade e construir maneiras mais autênticas de se relacionar.",
    accent: "wine",
  },
  cansaco: {
    id: "cansaco",
    badge: "Exaustão Emocional & Estresse",
    title: "Cansaço que o sono não resolve",
    quote: "“Às vezes, o que nos cansa não é apenas o que fazemos, mas a maneira como temos vivido e sustentado tantas coisas.”",
    empathy:
      "A sensação de estar sempre precisando dar conta de tudo, corresponder às expectativas e não poder falhar pode tornar a rotina um espaço de constante exigência. Mesmo nos momentos de pausa, a mente parece não encontrar descanso.",
    care: "Buscamos compreender o que tem tornado sua experiência cotidiana tão desgastante, os sentidos que você atribui às próprias responsabilidades e as expectativas que atravessam sua maneira de viver. Um espaço para reconhecer suas necessidades e explorar outras formas de se relacionar consigo mesmo e com a vida.",
    accent: "olive",
  },
  reencontro: {
    id: "reencontro",
    badge: "Autoconhecimento, Autoestima & Escolhas",
    title: "Reencontro com quem você é",
    quote: "“Quem sou eu quando paro de tentar corresponder apenas ao que esperam de mim?”",
    empathy:
      "Entre expectativas, papéis e definições construídas ao longo da vida, podemos nos distanciar daquilo que reconhecemos como próprio. Nem sempre é fácil compreender os próprios desejos, reconhecer o que faz sentido ou perceber até que ponto nossas escolhas refletem quem somos.",
    care: "Construímos um espaço de escuta e reflexão para que você possa olhar para sua história, reconhecer os sentidos que orientam suas escolhas e explorar maneiras mais próprias e autênticas de existir.",
    accent: "wine",
  },
};

export const SCHEDULER_TOPICS = [
  "Quando a mente não encontra descanso",
  "Emoções à flor da pele",
  "Vínculos, limites e solidão",
  "Cansaço que o sono não resolve",
  "Reencontro com quem você é",
  "Primeira vez na terapia",
  "Outro assunto",
];

export const FAQS = [
  {
    question: "Como funciona o atendimento psicológico online?",
    answer:
      "As sessões acontecem por videochamada em plataforma segura, com duração de 50 minutos. Você precisa apenas de um espaço reservado, conexão estável com a internet e, se preferir, fones de ouvido para garantir sua privacidade e conforto.",
  },
  {
    question: "Como funciona a primeira sessão?",
    answer:
      "O primeiro encontro é um momento para nos conhecermos e começarmos a construir nosso espaço terapêutico. Você poderá compartilhar o que o trouxe até a terapia, suas expectativas ou simplesmente falar sobre o que tem vivido.\n\nNão é necessário chegar com tudo organizado ou saber exatamente por onde começar. Vamos construir esse caminho juntos, respeitando seu tempo, sua história e aquilo que fizer sentido trazer para cada encontro.",
  },
  {
    question: "Como funciona o sigilo profissional?",
    answer:
      "Todo o conteúdo compartilhado nas sessões é rigorosamente protegido pelo sigilo ético previsto no Art. 9º do Código de Ética Profissional do Psicólogo (Resolução CFP nº 010/2005), assegurando um espaço confidencial para você se expressar livremente.",
  },
  {
    question: "Com qual frequência acontecem as sessões?",
    answer:
      "A frequência pode ser conversada e ajustada de acordo com suas necessidades, seu momento de vida e as particularidades do processo. Afinal, cada experiência é singular e o acompanhamento deve respeitar esse percurso.",
  },
];

export const TIMELINE_ITEMS = [
  {
    tag: "Graduação • 2024",
    institution: "Universidade Anhembi Morumbi",
    title: "Graduação em Psicologia",
    description:
      "Formação clínica voltada para adolescentes e adultos, ética profissional e escuta empática.",
    accent: "wine" as const,
  },
  {
    tag: "Pós-Graduação / MBA • 2026",
    institution: "Universidade Anhanguera",
    title: "Pós-Graduação / MBA em Psicologia Clínica",
    description:
      "Aprofundamento na prática clínica contemporânea e condução de processos psicoterapêuticos.",
    accent: "olive" as const,
  },
  {
    tag: "Formação Complementar • 2026",
    institution: "Casa do Saber",
    title: "Curso: Amor e Solidão",
    description:
      "Reflexão filosófica e psicológica sobre os vínculos afetivos, a experiência da solidão e o encontro com o outro.",
    accent: "wine" as const,
  },
  {
    tag: "Formação Complementar • 2026",
    institution: "Casa do Saber",
    title: "Curso: Luto, Rejeição e Abandono",
    description:
      "Compreensão delicada das perdas, rupturas afetivas e processos de elaboração emocional.",
    accent: "olive" as const,
  },
  {
    tag: "Especialização • 2026",
    institution: "Anglo",
    title: "Curso: Psicologia Humanista",
    description:
      "Aprofundamento nos fundamentos fenomenológico-existenciais, empatia clínica e autonomia do sujeito.",
    accent: "wine" as const,
  },
];
