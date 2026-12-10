import {
  FeedPost,
  MatchItem,
  Modality,
  NotificationItem,
  OpenTrainingItem,
  RewardItem,
  RoutineActivity,
  SportEvent,
  StandingRow,
} from '../types';

export const IMAGES = {
  lucasAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBMBwvcT28i475cFbG7T3eMBvVTSa43zEBGqD2-BXS181z4wESQHC-cZxuY7UMNJwRcO8OPsW8lMckD4PFjL7MkXf8FO7g463Ix4ciDXqIRzgSMe-2eIkisGd_ulMjbQQOyP7Xn9Nva4Q8kKALJoqERikEqzWdexUKFK-ALiVrg2TeFeUQQ1sxxCsQXVuVr4PAeBcRL-IN-ZlOR_y09mAjYRuezkz4SAi4nOe84iq0',
  participant1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC_5GZJbL2Jfl8OqIf9gg8pSUY-pJRZY5NWRr_GZZIe3B5R0mq5hTmNv3e2G3430IkUF16nsGhgRaU4CBbNsGqSUk6wzS6rd54t298HGlsbN2RaQv79slKzkUs1wJNkgTvLUWUV7rSpjEIKX1oORd27boE76dXgKS8DOX7d8C9n3AFvnxMo_s6GvUmPloGGNSqrhBZ9Df7qb1DZiAUMvlkm2Kw3imtX1US6wXEotFQ',
  participant2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBOaiRfKNRYeVTRdfvWK9CIh9l-DqFMly7du3qqI8XAB_Q5X_zU8owKCpoFRAPeORaMImUUM79SjRecjYmJTPMVW7xRqTu2NrgM_phEbounGz9li7rxZdnvU7yuN5yOLSHTRtEBqqHQyL_QJ6w78fMgDx0DMyKRkgoDm5q04MTUEtyOje7HAnvgMY11PCqz8sxKf0X5kxAPidr39hbj7fLehTaxIs7jqv6crCQUnqs',
  participant3:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuClf23dRLJJQxgOcTOZO0KufTBUW54LmDjb0YnGHis56scmHv8qjVfMMS3ultvYPk9WBgnxQHhQjZdUJVmsKw0OsDsnzGnJw39hapSDOsqEtEAdrU60Kt_rQ8-qGb_xx5B__RoSTJrFXET_WHikrCqqQTPpxGd8wkvaZbAOw4WY9FwRV-WlSiZ6mSQW3hxgoY8N1jblZCDGXwBRCsjplFBNfgHfZu7-9DphCs-OuYQ',
  athlete1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBjc5qARYBvxl3PdwoktNRXEsj11odbyyOu56PlT5LNurMm3RJO47WAWyUkb2jItPFJ4ccYDQ0btnwa_jP-Njpz7tW-8P4w4K-OSrLoEIrMqJ_95jNcFiaPk_BRdiz7r0HSWYaC8g5O3b_2kOQckhzAVCbNGB3URPFFQINenaPGgEuFNaT2XjUo78GRHBOqNFy9AEVoDfqVHYaOoZkIGX4dDu43_nztXm5W8OK-730',
  athlete2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB7wLKmuAWz_ECMDQd1yb3fCCko4eU-E3xveZp_qtp1Ub1wwwUJiaVhEZ6HNLGBOlC8Fhzvur3jP4gN6_9X1ZagOTCCzfJ0BzNLw4YwPkPJ56Cs98U9AAmpm35q_1cOpRczSDc-0bquY7MeU9ZCG_mD4mBVYHhxeytg8ltMQS47YlCMxXmZfaDl_JxqX2dXGXcAv91sRjO6P2lsVnjF8HNp5NH-NnBwT_3_5vp6oFQ',
  athlete3:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCtbcM8FetY8ZLlykzdyI3DVz85VQjB-FiYGyb1lWj0ZXfWAt11i6vpAOlINlFJmxo3HmYAZrz1zU-0u4X-AHawSmWcwaDFxzLokBIgO6Xi742OFo3nK4gLAzzs1GxEKexY_x8dscrjTP8cfowSYG8-Xe4rzNPhNJbDcnSqrDpT8V24IuM3rFKnXSRqUgkruYHiWDqXhsZZS34ZsMQIfWwVp-CZCbRxZCecImKcI80',
  marinaAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDrMUuRcsKSkwpp24-fdsyWz-lTWEuuEFkMMjMkuzacGGKJT_zortDSKtFqACLjzjigVYFGC3J3tDKQ-C3mgL28Ssbg2Y5dUi_a5iRE4fE0UUrFj786RyrSxlAiclVPdyi1SywMjrhlxbpCtQEbJp2PvRKnQAlfZIqS3KgB72ZT48gTSmUsKIhhObFTzf7msdlmcl5H4ztakhuNCdvxFsFa7PuJAhHvaImhkyYyiBQ',
  basketballGame:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBk3us3uEtII3BHu7GEl--40dDuN14he0d_i4u_Wzy0i8a-VwEQIjrxsaNWG0ssI629Civ7U1y2Dexv2e4Et-FkZ3xebjBXQ82TC_ppq-L0WPt0CCYsUbnzggdPZoNXyCkE9m9ksCMCuW6hbUJJX5hkEJzpg6-n6pUOkRFrxDJlFfCa_OuVfB0oqpinHwYzUDTKtOrkWlglVY-u4haPbgNlnxkoixTSJRdaoediZE4',
  volleyballCourt:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAHR4A1e8YDkjfw8PpVh1DfX_iUnevLpzcrnVEm7DXKJXIscYwWhFlvovnhxsR7bPkHR4ZhwHdwc-5qiMSR5d0DbRXxrlnGBHKVvZhhVyuJEzGbsWUw-Tyz_33DJxVXJ1-ibTk8bn7u3TG7Wx1ARePJlQUlDWZkg2mvYkNL8zhpHxYn8aEJW4njGHA-2zm-X6TGisGXUUji-ZhY381P4v0u95ysPpGNcIju-QQYeR4',
  churrascoSocial:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDpjTD4jT9Xn4gJ-24VQjjxW18P-LuU1Ndk2pC4BN9KmBnBDUUAvCqeHQ4smSFjQ0INFJ2a9ui8YofC78J8gS7mSgVOyoaFaldVeejiKx5EhwqEzdudiZ2biIlH3EVwvTa2DYBAjv7uDh0AzbPoxsLyUrBS99OvgwXijiM05TPw_GBi3uA0NnUIma9-HCqOs95LvObe_E_vQnDyzsE7ki9H4MP9bGwDxO7GMW57GV4',
  tableTennis:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAO1T7hhFaX8ZV5Lr6trWP4J3kSZpHGCRLnNFNf9rAnXBFIqI8rx_s1bYYq3r5oqLg7ivQD6eDn6bK5JiFnke1n-l7tcOiBeM2CNgaxdN3mXSE-lT0_dpKpMhfbAUL2Vn0Bp4XZuOVN7ZJUjxBgES8s0PIrOTTIRt9mYLRRjmbnLQpUby-sSa4bi3ZnmF3nZX_6VSAzkV6HHNRAHAxcehqNClokI7vS8-57mQCxj48',
};

export const HOME_FEATURED_POST_ID = 'post-1';

export const INITIAL_EVENTS: SportEvent[] = [
  {
    id: 'volei-ao-vivo',
    title: 'Treino Aberto de Vôlei Misto',
    category: 'Treino',
    date: 'Hoje • 18:00 - 19:30',
    dateIso: '2025-05-12',
    startTime: '18:00',
    endTime: '19:30',
    weekdayIndex: 1,
    dayKey: 'Seg',
    location: 'Quadra Poliesportiva',
    mapZone: 'Bloco C • Ala Esportiva Sul',
    participants: 14,
    points: 30,
    joined: false,
    live: true,
    image: IMAGES.volleyballCourt,
    description:
      'Treino aberto para todos os níveis! Venha se divertir, melhorar seus fundamentos e fazer novas amizades na quadra poliesportiva.',
    schedule: [
      { time: '18:00', label: 'Aquecimento coletivo e fundamentos' },
      { time: '18:30', label: 'Jogos em rodízio com equipes mistas' },
      { time: '19:15', label: 'Alongamento final e integração' },
    ],
  },
  {
    id: 'copa-futsal',
    title: 'Copa Intercursos de Futsal',
    category: 'Esportivo',
    date: 'Sáb, 24 Mai • 14:00',
    dateIso: '2025-05-24',
    startTime: '14:00',
    endTime: '17:00',
    weekdayIndex: 6,
    dayKey: 'Sáb',
    location: 'Ginásio Principal',
    mapZone: 'Complexo Esportivo • Entrada Norte',
    participants: 42,
    points: 50,
    joined: false,
    live: false,
    image: IMAGES.volleyballCourt,
    description:
      'O maior campeonato de futsal do campus! Times dos cursos de Engenharia, ADS, Administração e Biologia disputam o troféu.',
    schedule: [
      { time: '09:00', label: 'Credenciamento' },
      { time: '10:00', label: 'Fase de Grupos' },
      { time: '15:00', label: 'Finais e Premiação' },
    ],
  },
  {
    id: 'churrasco-integracao',
    title: 'Churrasco de Integração',
    category: 'Social',
    date: 'Dom, 25 Mai • 12:30',
    dateIso: '2025-05-25',
    startTime: '12:30',
    endTime: '17:00',
    weekdayIndex: 0,
    dayKey: 'Dom',
    location: 'Área de Convivência',
    mapZone: 'Praça Central • Quiosque 2',
    participants: 68,
    points: 30,
    joined: false,
    live: false,
    image: IMAGES.churrascoSocial,
    description:
      'Momento de descontração para calouros e veteranos! Música ao vivo, jogos de mesa e churrasco comunitário.',
    schedule: [
      { time: '12:30', label: 'Recepção de calouros e veteranos' },
      { time: '14:00', label: 'Música ao vivo e jogos de mesa' },
      { time: '17:00', label: 'Encerramento e foto oficial' },
    ],
  },
  {
    id: 'seletiva-tenis',
    title: 'Seletiva de Tênis de Mesa',
    category: 'Esportivo',
    date: 'Ter, 27 Mai • 17:00',
    dateIso: '2025-05-27',
    startTime: '17:00',
    endTime: '19:00',
    weekdayIndex: 2,
    dayKey: 'Ter',
    location: 'Salão de Jogos',
    mapZone: 'Centro Acadêmico • Térreo',
    participants: 19,
    points: 30,
    joined: false,
    live: false,
    image: IMAGES.tableTennis,
    description:
      'Seletiva oficial para definir os representantes da Atlética nos Jogos Universitários Regionais.',
    schedule: [
      { time: '17:00', label: 'Aquecimento livre nas mesas' },
      { time: '17:30', label: 'Chave eliminatória melhor de 5 sets' },
      { time: '19:00', label: 'Divulgação da equipe classificada' },
    ],
  },
  {
    id: 'volei-hoje-18h',
    title: 'Vamos jogar vôlei hoje às 18h',
    category: 'Treino',
    date: 'Qua, 14 Mai • 18:00',
    dateIso: '2025-05-14',
    startTime: '18:00',
    endTime: '19:30',
    weekdayIndex: 3,
    dayKey: 'Qua',
    location: 'Quadra 2 • Nível recreativo',
    mapZone: 'Quadras Externas • Setor Leste',
    participants: 8,
    points: 30,
    joined: false,
    live: false,
    image: IMAGES.volleyballCourt,
    description:
      'Partida recreativa organizada pelos alunos. Faltam apenas 4 pessoas para fechar os dois times!',
    schedule: [
      { time: '18:00', label: 'Divisão das equipes na quadra 2' },
      { time: '18:15', label: 'Início dos sets recreativos' },
    ],
  },
  {
    id: 'workshop-nutricao',
    title: 'Roda de Conversa: Nutrição & Esporte',
    category: 'Acadêmico',
    date: 'Sex, 16 Mai • 16:00',
    dateIso: '2025-05-16',
    startTime: '16:00',
    endTime: '17:30',
    weekdayIndex: 5,
    dayKey: 'Sex',
    location: 'Auditório B',
    mapZone: 'Prédio Acadêmico • 2º Andar',
    participants: 27,
    points: 25,
    joined: false,
    live: false,
    image: IMAGES.basketballGame,
    description:
      'Estratégias práticas de hidratação, alimentação pré-treino e recuperação muscular para atletas universitários.',
    schedule: [
      { time: '16:00', label: 'Abertura com equipe de saúde' },
      { time: '16:30', label: 'Perguntas abertas e guia prático' },
    ],
  },
];

export const INITIAL_MODALITIES: Modality[] = [
  {
    id: 'futsal',
    name: 'Futsal',
    icon: 'soccer',
    level: 'Competitivo & Recreativo',
    schedule: 'Terças e Quintas • 19:00',
    interested: false,
  },
  {
    id: 'volei',
    name: 'Vôlei',
    icon: 'volleyball',
    level: 'Aberto a todos',
    schedule: 'Segundas e Quartas • 18:00',
    interested: true,
  },
  {
    id: 'basquete',
    name: 'Basquete',
    icon: 'basketball',
    level: 'Intermediário',
    schedule: 'Sextas • 17:30',
    interested: false,
  },
  {
    id: 'xadrez',
    name: 'Xadrez',
    icon: 'chess',
    level: 'Todos os níveis',
    schedule: 'Quartas • 12:30',
    interested: false,
  },
  {
    id: 'esports',
    name: 'E-Sports',
    icon: 'esports',
    level: 'Competitivo',
    schedule: 'Sábados • 15:00',
    interested: false,
  },
  {
    id: 'atletismo',
    name: 'Atletismo',
    icon: 'running',
    level: 'Aberto a todos',
    schedule: 'Terças e Sextas • 07:30',
    interested: false,
  },
  {
    id: 'natacao',
    name: 'Natação',
    icon: 'swimming',
    level: 'Iniciante & Avançado',
    schedule: 'Quintas • 16:00',
    interested: false,
  },
];

export const INITIAL_MATCHES: MatchItem[] = [
  {
    id: 'm1',
    statusLabel: 'FINALIZADO',
    isLiveOrUpcoming: false,
    title: 'Engenharia 3 x 2 Computação',
    subtitle: 'Futsal • Ginásio Principal',
    joined: false,
    summary: {
      scorers: [
        "Rafael Souza (12', 28')",
        "Pedro Lima (35')",
        "Lucas Ferreira (18')",
        "Bruno Dias (31')",
      ],
      mvp: 'Rafael Souza (Engenharia)',
      venue: 'Ginásio Principal • Público estimado: 110 pessoas',
    },
  },
  {
    id: 'm2',
    statusLabel: 'HOJE • 19:30',
    isLiveOrUpcoming: true,
    title: 'Atlética vs Medicina',
    subtitle: 'Basquete • Ginásio Principal',
    joined: false,
    dateIso: '2025-05-12',
    startTime: '19:30',
    endTime: '21:00',
    weekdayIndex: 1,
    location: 'Ginásio Principal',
    points: 15,
  },
];

export const INITIAL_OPEN_TRAININGS: OpenTrainingItem[] = [
  {
    id: 'ot1',
    title: 'Rachão de Basquete',
    subtitle: 'Sexta • 17:30 • Quadra 1',
    joined: false,
    dateIso: '2025-05-16',
    startTime: '17:30',
    endTime: '19:00',
    weekdayIndex: 5,
    location: 'Quadra 1',
    points: 20,
  },
  {
    id: 'ot2',
    title: 'Treino Aberto de Vôlei',
    subtitle: 'Hoje • 18:00 • Quadra Poliesportiva',
    joined: false,
    eventId: 'volei-ao-vivo',
  },
];

export const INITIAL_STANDINGS: StandingRow[] = [
  { rank: 1, course: 'Engenharia', played: 3, wins: 3, points: 9 },
  { rank: 2, course: 'ADS', played: 3, wins: 2, points: 6 },
  { rank: 3, course: 'Administração', played: 3, wins: 1, points: 3 },
];

export const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'post-enquete',
    author: 'Atlética Oficial',
    time: 'há 15 min • Enquete Aberta',
    badge: 'Enquete',
    isOfficialEvent: false,
    text: 'Qual horário vocês preferem para o treino aberto de vôlei?',
    likes: 24,
    liked: false,
    poll: {
      votedOption: null,
      options: [
        { id: 'opt1', label: '18:00 às 19:30', votes: 28 },
        { id: 'opt2', label: '19:30 às 21:00', votes: 19 },
        { id: 'opt3', label: 'Sábado às 10:00', votes: 13 },
      ],
    },
  },
  {
    id: 'post-oficial-1',
    author: 'Atlética Oficial',
    time: 'há 1 hora • Comunicado Oficial',
    badge: 'Atlética 4 x 2 Engenharia',
    isOfficialEvent: true,
    text: 'Vitória gigante na estreia da Copa Intercursos! Obrigado a toda a torcida que lotou o ginásio.',
    image: IMAGES.basketballGame,
    likes: 58,
    liked: false,
    comments: [
      { id: 'c1', user: 'Lucas Ferreira', text: 'Engenharia deu trabalho, mas a vitória veio! 🔥' },
      { id: 'c2', user: 'Marina Costa', text: 'Vai ser épico!' },
    ],
  },
  {
    id: HOME_FEATURED_POST_ID,
    author: 'Marina Costa',
    avatar: IMAGES.marinaAvatar,
    time: 'há 2 horas • Basquete Feminino',
    badge: 'Vitória 64 - 52',
    isOfficialEvent: false,
    text: 'Vitória gigante da nossa equipe hoje no Ginásio! Obrigado a toda a torcida que compareceu e empurrou o time até o último quarto.',
    image: IMAGES.basketballGame,
    likes: 42,
    liked: false,
  },
  {
    id: 'post-strava',
    author: 'Mariana Silva',
    time: 'há 3 horas • Corrida no Campus',
    badge: 'Atividade',
    isOfficialEvent: false,
    text: 'Treino matinal concluído antes da aula! Quem anima correr na sexta?',
    runStats: { distance: '5,02 km', time: '26m 14s', pace: '5\'13"/km' },
    likes: 31,
    liked: false,
  },
  {
    id: 'post-invite',
    author: 'Lucas Mendes',
    time: 'há 4 horas • Convite Aberto',
    badge: 'Xadrez',
    isOfficialEvent: false,
    text: 'Vamos jogar xadrez no intervalo às 12h30?',
    inviteJoined: false,
    likes: 12,
    liked: false,
  },
];

export const INITIAL_ROUTINE: RoutineActivity[] = [
  {
    id: 'r1',
    name: 'Aula de Algoritmos',
    category: 'Estudo',
    date: '2025-05-12',
    time: '18:00 - 19:40',
    recurrence: 'Hoje',
    repeatWeekly: false,
    weekdays: [1],
    visibility: 'Privada',
    source: 'manual',
  },
  {
    id: 'r2',
    name: 'Treino de Vôlei',
    category: 'Treino',
    date: '2025-05-12',
    time: '18:00 - 19:30',
    recurrence: 'Semanal',
    repeatWeekly: true,
    weekdays: [1, 3],
    visibility: 'Pública',
    source: 'manual',
  },
  {
    id: 'r3',
    name: 'Corrida Leve no Campus',
    category: 'Treino',
    date: '2025-05-16',
    time: '07:30 - 08:30',
    recurrence: 'Semanal',
    repeatWeekly: true,
    weekdays: [5],
    visibility: 'Pública',
    source: 'manual',
  },
  {
    id: 'r4',
    name: 'Integração Atlética',
    category: 'Compromisso',
    date: '2025-05-17',
    time: '19:30 - 21:00',
    recurrence: 'Mensal',
    repeatWeekly: false,
    weekdays: [6],
    visibility: 'Confirmado',
    source: 'manual',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Treino de Vôlei Misto começou!',
    subtitle: 'Quadra Poliesportiva • Agora',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Copa Intercursos: inscrições abertas',
    subtitle: 'Sábado, 24 Mai • 14:00',
    unread: true,
  },
];

export const INITIAL_REWARDS: RewardItem[] = [
  { id: 'rw1', title: 'Desconto na cantina 15%', code: 'CANTINA15', redeemed: false },
  { id: 'rw2', title: 'Acesso prioritário em treinos', code: 'PRIORIDADE25', redeemed: false },
];

export const CALENDAR_WEEK_DAYS = [
  { d: 'Seg', n: '12', dateIso: '2025-05-12', weekdayIndex: 1, dotColor: 'primary', hasEvent: true },
  { d: 'Ter', n: '13', dateIso: '2025-05-13', weekdayIndex: 2, dotColor: 'blue', hasEvent: false },
  { d: 'Qua', n: '14', dateIso: '2025-05-14', weekdayIndex: 3, dotColor: 'primary', hasEvent: true },
  { d: 'Qui', n: '15', dateIso: '2025-05-15', weekdayIndex: 4, dotColor: 'none', hasEvent: false },
  { d: 'Sex', n: '16', dateIso: '2025-05-16', weekdayIndex: 5, dotColor: 'emerald', hasEvent: true },
  { d: 'Sáb', n: '17', dateIso: '2025-05-17', weekdayIndex: 6, dotColor: 'amber', hasEvent: true },
  { d: 'Dom', n: '18', dateIso: '2025-05-18', weekdayIndex: 0, dotColor: 'none', hasEvent: true },
] as const;

export const FINANCIAL_REPORT = {
  month: 'Maio 2025',
  income: 2410,
  expenses: 1850,
  balance: 560,
  entries: [
    { label: 'Mensalidades e adesões', amount: '+ R$ 1.480', type: 'in' as const },
    { label: 'Rifa Copa Intercursos', amount: '+ R$ 930', type: 'in' as const },
    { label: 'Bolas e redes (Vôlei/Futsal)', amount: '- R$ 820', type: 'out' as const },
    { label: 'Arbitragem Jogos Regionais', amount: '- R$ 650', type: 'out' as const },
    { label: 'Hidratação e primeiros socorros', amount: '- R$ 380', type: 'out' as const },
  ],
};
