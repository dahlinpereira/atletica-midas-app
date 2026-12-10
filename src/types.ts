export type EventCategory = 'Treino' | 'Esportivo' | 'Social' | 'Acadêmico';

export type EventFilter = 'todos' | 'Ao vivo' | EventCategory;

export type SportsTab = 'partidas' | 'modalidades' | 'tabelas';

export type RoutineView = 'dia' | 'semana' | 'mes';

export type RoutineCategory = 'Treino' | 'Estudo' | 'Compromisso' | 'Meta Pessoal';

export type RoutineSource = 'manual' | 'event' | 'sports';

export interface EventScheduleStep {
  time: string;
  label: string;
}

export interface SportEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  dateIso: string;
  startTime: string;
  endTime: string;
  weekdayIndex: number;
  dayKey: string;
  location: string;
  mapZone: string;
  participants: number;
  points: number;
  joined: boolean;
  live: boolean;
  image: string;
  description: string;
  schedule: EventScheduleStep[];
}

export interface Modality {
  id: string;
  name: string;
  icon: 'soccer' | 'volleyball' | 'basketball' | 'chess' | 'esports' | 'running' | 'swimming';
  level: string;
  schedule: string;
  interested: boolean;
}

export interface MatchItem {
  id: string;
  statusLabel: string;
  isLiveOrUpcoming: boolean;
  title: string;
  subtitle: string;
  joined: boolean;
  dateIso?: string;
  startTime?: string;
  endTime?: string;
  weekdayIndex?: number;
  location?: string;
  points?: number;
  summary?: {
    scorers: string[];
    mvp: string;
    venue: string;
  };
}

export interface OpenTrainingItem {
  id: string;
  title: string;
  subtitle: string;
  joined: boolean;
  eventId?: string;
  dateIso?: string;
  startTime?: string;
  endTime?: string;
  weekdayIndex?: number;
  location?: string;
  points?: number;
}

export interface StandingRow {
  rank: number;
  course: string;
  played: number;
  wins: number;
  points: number;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PostComment {
  id: string;
  user: string;
  text: string;
}

export interface FeedPost {
  id: string;
  author: string;
  avatar?: string;
  time: string;
  badge: string;
  isOfficialEvent: boolean;
  text: string;
  image?: string;
  likes: number;
  liked: boolean;
  poll?: {
    votedOption: string | null;
    options: PollOption[];
  };
  runStats?: {
    distance: string;
    time: string;
    pace: string;
  };
  inviteJoined?: boolean;
  comments?: PostComment[];
}

export interface RoutineActivity {
  id: string;
  name: string;
  category: RoutineCategory;
  date: string;
  time: string;
  recurrence: 'Hoje' | 'Semanal' | 'Mensal';
  repeatWeekly: boolean;
  weekdays: number[];
  visibility: 'Pública' | 'Privada' | 'Confirmado';
  source?: RoutineSource;
  linkedEventId?: string;
  linkedSourceId?: string;
  location?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  unlocked: boolean;
  icon: 'award' | 'trophy' | 'users' | 'sparkles';
}

export interface ParticipationHistoryItem {
  id: string;
  title: string;
  dateLabel: string;
  kind: 'Evento' | 'Esporte';
  points: number;
  eventId?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  subtitle: string;
  unread: boolean;
}

export interface RewardItem {
  id: string;
  title: string;
  code: string;
  redeemed: boolean;
}

export interface ToastState {
  visible: boolean;
  message: string;
  actionText?: string;
  actionKind?: 'share-external';
}
