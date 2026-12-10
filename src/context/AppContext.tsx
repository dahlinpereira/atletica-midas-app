import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  HOME_FEATURED_POST_ID,
  INITIAL_EVENTS,
  INITIAL_MATCHES,
  INITIAL_MODALITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_OPEN_TRAININGS,
  INITIAL_POSTS,
  INITIAL_REWARDS,
  INITIAL_ROUTINE,
} from '../data/initialData';
import {
  AchievementItem,
  FeedPost,
  MatchItem,
  Modality,
  NotificationItem,
  OpenTrainingItem,
  ParticipationHistoryItem,
  RewardItem,
  RoutineActivity,
  SportEvent,
  ToastState,
} from '../types';

const STORAGE_KEY = 'atletica_midas_pulse_v2';

interface PersistedData {
  darkMode: boolean;
  verificationStep: number;
  events: SportEvent[];
  modalities: Modality[];
  matches: MatchItem[];
  openTrainings: OpenTrainingItem[];
  homeFeaturedPost?: FeedPost;
  posts: FeedPost[];
  routine: RoutineActivity[];
  notifications: NotificationItem[];
  rewards: RewardItem[];
}

function buildEventRoutineActivity(ev: SportEvent): RoutineActivity {
  return {
    id: `ev-${ev.id}`,
    name: ev.title,
    category: ev.category === 'Treino' ? 'Treino' : 'Compromisso',
    date: ev.dateIso,
    time: `${ev.startTime} - ${ev.endTime}`,
    recurrence: ev.date.startsWith('Hoje') ? 'Hoje' : 'Mensal',
    repeatWeekly: false,
    weekdays: [ev.weekdayIndex],
    visibility: 'Confirmado',
    source: 'event',
    linkedEventId: ev.id,
    location: ev.location,
  };
}

function buildOpenTrainingRoutineActivity(item: OpenTrainingItem): RoutineActivity | null {
  if (!item.dateIso || !item.startTime || !item.endTime || typeof item.weekdayIndex !== 'number') {
    return null;
  }
  return {
    id: `sp-tr-${item.id}`,
    name: item.title,
    category: 'Treino',
    date: item.dateIso,
    time: `${item.startTime} - ${item.endTime}`,
    recurrence: item.subtitle.startsWith('Hoje') ? 'Hoje' : 'Mensal',
    repeatWeekly: false,
    weekdays: [item.weekdayIndex],
    visibility: 'Confirmado',
    source: 'sports',
    linkedSourceId: `training:${item.id}`,
    location: item.location,
  };
}

function buildMatchRoutineActivity(match: MatchItem): RoutineActivity | null {
  if (
    !match.dateIso ||
    !match.startTime ||
    !match.endTime ||
    typeof match.weekdayIndex !== 'number'
  ) {
    return null;
  }
  return {
    id: `sp-mt-${match.id}`,
    name: `Torcida: ${match.title}`,
    category: 'Compromisso',
    date: match.dateIso,
    time: `${match.startTime} - ${match.endTime}`,
    recurrence: match.statusLabel.startsWith('HOJE') ? 'Hoje' : 'Mensal',
    repeatWeekly: false,
    weekdays: [match.weekdayIndex],
    visibility: 'Confirmado',
    source: 'sports',
    linkedSourceId: `match:${match.id}`,
    location: match.location,
  };
}

function normalizeAndHydrateState(): {
  darkMode: boolean;
  verificationStep: number;
  events: SportEvent[];
  modalities: Modality[];
  matches: MatchItem[];
  openTrainings: OpenTrainingItem[];
  posts: FeedPost[];
  routine: RoutineActivity[];
  notifications: NotificationItem[];
  rewards: RewardItem[];
} {
  let rawSaved: Partial<PersistedData> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      rawSaved = JSON.parse(raw) as Partial<PersistedData>;
    }
  } catch {
    rawSaved = {};
  }

  // Hydrate events with authoritative scheduling metadata from INITIAL_EVENTS
  const savedEventsMap = new Map(
    (Array.isArray(rawSaved.events) ? rawSaved.events : []).map((e) => [e.id, e])
  );
  const events: SportEvent[] = INITIAL_EVENTS.map((base) => {
    const prev = savedEventsMap.get(base.id);
    if (!prev) return base;
    return {
      ...base,
      joined: Boolean(prev.joined),
      participants:
        typeof prev.participants === 'number' && Number.isFinite(prev.participants)
          ? Math.max(0, prev.participants)
          : base.participants,
    };
  });

  // Hydrate modalities
  const savedModMap = new Map(
    (Array.isArray(rawSaved.modalities) ? rawSaved.modalities : []).map((m) => [m.id, m])
  );
  const modalities: Modality[] = INITIAL_MODALITIES.map((base) => {
    const prev = savedModMap.get(base.id);
    return prev ? { ...base, interested: Boolean(prev.interested) } : base;
  });

  // Hydrate matches
  const savedMatchMap = new Map(
    (Array.isArray(rawSaved.matches) ? rawSaved.matches : []).map((m) => [m.id, m])
  );
  const matches: MatchItem[] = INITIAL_MATCHES.map((base) => {
    const prev = savedMatchMap.get(base.id);
    return prev ? { ...base, joined: Boolean(prev.joined) } : base;
  });

  // Hydrate open trainings
  const savedTrainingMap = new Map(
    (Array.isArray(rawSaved.openTrainings) ? rawSaved.openTrainings : []).map((t) => [t.id, t])
  );
  const openTrainings: OpenTrainingItem[] = INITIAL_OPEN_TRAININGS.map((base) => {
    const prev = savedTrainingMap.get(base.id);
    return prev ? { ...base, joined: Boolean(prev.joined) } : base;
  });

  // Hydrate and unify posts (migrating legacy separate homeFeaturedPost into unified posts)
  const rawPosts = Array.isArray(rawSaved.posts) ? rawSaved.posts : INITIAL_POSTS;
  const postsById = new Map<string, FeedPost>();
  for (const p of rawPosts) {
    if (p && p.id && !postsById.has(p.id)) {
      postsById.set(p.id, p);
    }
  }
  if (rawSaved.homeFeaturedPost && rawSaved.homeFeaturedPost.id) {
    if (!postsById.has(rawSaved.homeFeaturedPost.id)) {
      postsById.set(rawSaved.homeFeaturedPost.id, rawSaved.homeFeaturedPost);
    }
  }
  for (const basePost of INITIAL_POSTS) {
    if (!postsById.has(basePost.id)) {
      postsById.set(basePost.id, basePost);
    }
  }
  const posts = Array.from(postsById.values());

  // Hydrate routine and reconcile linked events & sports activities without duplicating
  const rawRoutine = Array.isArray(rawSaved.routine) ? rawSaved.routine : INITIAL_ROUTINE;
  const seenIds = new Set<string>();
  const seenEventLinks = new Set<string>();
  const seenSourceLinks = new Set<string>();

  const joinedEventIds = new Set(events.filter((e) => e.joined).map((e) => e.id));
  const joinedTrainingIds = new Set(
    openTrainings.filter((t) => t.joined && !t.eventId).map((t) => `training:${t.id}`)
  );
  const joinedMatchIds = new Set(matches.filter((m) => m.joined).map((m) => `match:${m.id}`));

  const routine: RoutineActivity[] = [];
  for (const item of rawRoutine) {
    if (!item || !item.id || seenIds.has(item.id)) continue;

    // Skip stale auto-linked entries whose source was canceled
    if (item.linkedEventId) {
      if (!joinedEventIds.has(item.linkedEventId) || seenEventLinks.has(item.linkedEventId)) {
        continue;
      }
      seenEventLinks.add(item.linkedEventId);
    }
    if (item.linkedSourceId) {
      const validSource =
        joinedTrainingIds.has(item.linkedSourceId) || joinedMatchIds.has(item.linkedSourceId);
      if (!validSource || seenSourceLinks.has(item.linkedSourceId)) {
        continue;
      }
      seenSourceLinks.add(item.linkedSourceId);
    }

    seenIds.add(item.id);
    routine.push({
      ...item,
      source: item.source || (item.linkedEventId ? 'event' : item.linkedSourceId ? 'sports' : 'manual'),
      weekdays: Array.isArray(item.weekdays) && item.weekdays.length > 0 ? item.weekdays : [1],
    });
  }

  // Ensure every joined event has a linked routine activity
  for (const ev of events) {
    if (ev.joined && !seenEventLinks.has(ev.id)) {
      const built = buildEventRoutineActivity(ev);
      if (!seenIds.has(built.id)) {
        routine.unshift(built);
        seenIds.add(built.id);
        seenEventLinks.add(ev.id);
      }
    }
  }

  // Ensure every joined open training / match has a linked routine activity
  for (const t of openTrainings) {
    const key = `training:${t.id}`;
    if (t.joined && !t.eventId && !seenSourceLinks.has(key)) {
      const built = buildOpenTrainingRoutineActivity(t);
      if (built && !seenIds.has(built.id)) {
        routine.unshift(built);
        seenIds.add(built.id);
        seenSourceLinks.add(key);
      }
    }
  }
  for (const m of matches) {
    const key = `match:${m.id}`;
    if (m.joined && !seenSourceLinks.has(key)) {
      const built = buildMatchRoutineActivity(m);
      if (built && !seenIds.has(built.id)) {
        routine.unshift(built);
        seenIds.add(built.id);
        seenSourceLinks.add(key);
      }
    }
  }

  const notifications = Array.isArray(rawSaved.notifications)
    ? rawSaved.notifications
    : INITIAL_NOTIFICATIONS;
  const rewards = Array.isArray(rawSaved.rewards) ? rawSaved.rewards : INITIAL_REWARDS;

  return {
    darkMode: Boolean(rawSaved.darkMode),
    verificationStep:
      typeof rawSaved.verificationStep === 'number' ? rawSaved.verificationStep : 2,
    events,
    modalities,
    matches,
    openTrainings,
    posts,
    routine,
    notifications,
    rewards,
  };
}

interface AppContextValue {
  darkMode: boolean;
  toggleTheme: () => void;
  verificationStep: number;
  cycleVerification: () => void;
  events: SportEvent[];
  toggleEventAttendance: (eventId: string) => void;
  modalities: Modality[];
  toggleModalityInterest: (id: string) => void;
  matches: MatchItem[];
  toggleMatchCheer: (id: string) => void;
  openTrainings: OpenTrainingItem[];
  toggleOpenTraining: (id: string) => void;
  homeFeaturedPost: FeedPost;
  posts: FeedPost[];
  togglePostLike: (postId: string) => void;
  votePoll: (postId: string, optionId: string) => void;
  toggleInviteJoin: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  createPost: (text: string, badge: string) => void;
  routine: RoutineActivity[];
  saveRoutineActivity: (activity: Omit<RoutineActivity, 'id'>, existingId?: string) => void;
  deleteRoutineActivity: (activityId: string) => void;
  notifications: NotificationItem[];
  unreadCount: number;
  markNotificationsRead: () => void;
  rewards: RewardItem[];
  redeemReward: (id: string) => void;
  totalPoints: number;
  monthlyTrainingCount: number;
  achievements: AchievementItem[];
  participationHistory: ParticipationHistoryItem[];
  activeCommentPost: FeedPost | null;
  setActiveCommentPostId: (id: string | null) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  financialModalOpen: boolean;
  setFinancialModalOpen: (open: boolean) => void;
  activeMatchSheet: MatchItem | null;
  setActiveMatchSheet: (match: MatchItem | null) => void;
  activeMapEvent: SportEvent | null;
  setActiveMapEvent: (event: SportEvent | null) => void;
  toast: ToastState;
  showToast: (message: string, actionText?: string, actionKind?: 'share-external') => void;
  shareLink: (url: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const initialState = useMemo(() => normalizeAndHydrateState(), []);

  const [darkMode, setDarkMode] = useState<boolean>(initialState.darkMode);
  const [verificationStep, setVerificationStep] = useState<number>(initialState.verificationStep);
  const [events, setEvents] = useState<SportEvent[]>(initialState.events);
  const [modalities, setModalities] = useState<Modality[]>(initialState.modalities);
  const [matches, setMatches] = useState<MatchItem[]>(initialState.matches);
  const [openTrainings, setOpenTrainings] = useState<OpenTrainingItem[]>(
    initialState.openTrainings
  );
  const [posts, setPosts] = useState<FeedPost[]>(initialState.posts);
  const [routine, setRoutine] = useState<RoutineActivity[]>(initialState.routine);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initialState.notifications
  );
  const [rewards, setRewards] = useState<RewardItem[]>(initialState.rewards);

  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [financialModalOpen, setFinancialModalOpen] = useState(false);
  const [activeMatchSheet, setActiveMatchSheet] = useState<MatchItem | null>(null);
  const [activeMapEvent, setActiveMapEvent] = useState<SportEvent | null>(null);

  const [toast, setToast] = useState<ToastState>({ visible: false, message: '' });

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      const payload: PersistedData = {
        darkMode,
        verificationStep,
        events,
        modalities,
        matches,
        openTrainings,
        posts,
        routine,
        notifications,
        rewards,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    darkMode,
    verificationStep,
    events,
    modalities,
    matches,
    openTrainings,
    posts,
    routine,
    notifications,
    rewards,
  ]);

  useEffect(() => {
    if (!toast.visible) return;
    const timer = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [toast.visible, toast.message]);

  const showToast = useCallback(
    (message: string, actionText?: string, actionKind?: 'share-external') => {
      setToast({ visible: true, message, actionText, actionKind });
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      showToast(
        next ? 'Tema Escuro: Midas Athletic Pulse ativado' : 'Tema Claro: Atlética Universitária ativado'
      );
      return next;
    });
  }, [showToast]);

  const cycleVerification = useCallback(() => {
    setVerificationStep((prev) => {
      const next = (prev + 1) % 3;
      const label =
        next === 0
          ? 'Não verificado'
          : next === 1
            ? 'Verificação pendente'
            : 'Vínculo Verificado ✓';
      showToast(`Status: ${label}`);
      return next;
    });
  }, [showToast]);

  const toggleEventAttendance = useCallback(
    (eventId: string) => {
      const target = events.find((e) => e.id === eventId);
      if (!target) return;
      const joinedNow = !target.joined;

      setEvents((prev) =>
        prev.map((ev) => {
          if (ev.id !== eventId) return ev;
          return {
            ...ev,
            joined: joinedNow,
            participants: Math.max(0, ev.participants + (joinedNow ? 1 : -1)),
          };
        })
      );

      setRoutine((prev) => {
        if (joinedNow) {
          if (prev.some((r) => r.linkedEventId === target.id)) {
            return prev;
          }
          return [buildEventRoutineActivity(target), ...prev];
        }
        return prev.filter((r) => r.linkedEventId !== target.id);
      });

      showToast(
        joinedNow
          ? 'Presença confirmada e adicionada à rotina ✓'
          : 'Inscrição cancelada e removida da rotina'
      );
    },
    [events, showToast]
  );

  const toggleModalityInterest = useCallback(
    (id: string) => {
      const target = modalities.find((m) => m.id === id);
      if (!target) return;
      const interestedNow = !target.interested;
      setModalities((prev) =>
        prev.map((m) => (m.id === id ? { ...m, interested: interestedNow } : m))
      );
      showToast(interestedNow ? 'Interesse registrado ✓' : 'Interesse removido');
    },
    [modalities, showToast]
  );

  const toggleMatchCheer = useCallback(
    (id: string) => {
      const target = matches.find((m) => m.id === id);
      if (!target) return;
      const joinedNow = !target.joined;
      const sourceKey = `match:${target.id}`;

      setMatches((prev) => prev.map((m) => (m.id === id ? { ...m, joined: joinedNow } : m)));

      setRoutine((prev) => {
        if (joinedNow) {
          if (prev.some((r) => r.linkedSourceId === sourceKey)) return prev;
          const built = buildMatchRoutineActivity(target);
          return built ? [built, ...prev] : prev;
        }
        return prev.filter((r) => r.linkedSourceId !== sourceKey);
      });

      showToast(
        joinedNow
          ? 'Presença confirmada na torcida e na rotina ✓'
          : 'Confirmação na torcida removida'
      );
    },
    [matches, showToast]
  );

  const toggleOpenTraining = useCallback(
    (id: string) => {
      const target = openTrainings.find((t) => t.id === id);
      if (!target) return;
      if (target.eventId) {
        toggleEventAttendance(target.eventId);
        return;
      }

      const joinedNow = !target.joined;
      const sourceKey = `training:${target.id}`;

      setOpenTrainings((prev) =>
        prev.map((item) => (item.id === id ? { ...item, joined: joinedNow } : item))
      );

      setRoutine((prev) => {
        if (joinedNow) {
          if (prev.some((r) => r.linkedSourceId === sourceKey)) return prev;
          const built = buildOpenTrainingRoutineActivity(target);
          return built ? [built, ...prev] : prev;
        }
        return prev.filter((r) => r.linkedSourceId !== sourceKey);
      });

      showToast(
        joinedNow ? 'Vaga garantida e adicionada à rotina ✓' : 'Vaga liberada da rotina'
      );
    },
    [openTrainings, toggleEventAttendance, showToast]
  );

  const togglePostLike = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const liked = !p.liked;
        return { ...p, liked, likes: Math.max(0, p.likes + (liked ? 1 : -1)) };
      })
    );
  }, []);

  const votePoll = useCallback(
    (postId: string, optionId: string) => {
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId || !p.poll) return p;
          const prevVote = p.poll.votedOption;
          const nextOptions = p.poll.options.map((o) => {
            let votes = o.votes;
            if (prevVote === o.id) votes = Math.max(0, votes - 1);
            if (o.id === optionId) votes += 1;
            return { ...o, votes };
          });
          return { ...p, poll: { votedOption: optionId, options: nextOptions } };
        })
      );
      showToast('Voto registrado!');
    },
    [showToast]
  );

  const toggleInviteJoin = useCallback(
    (postId: string) => {
      const target = posts.find((p) => p.id === postId);
      if (!target) return;
      const joinedNow = !target.inviteJoined;
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, inviteJoined: joinedNow } : p))
      );
      showToast(joinedNow ? 'Participação confirmada ✓' : 'Participação removida');
    },
    [posts, showToast]
  );

  const addComment = useCallback((postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        return {
          ...p,
          comments: [
            ...(p.comments || []),
            { id: `c-${Date.now()}`, user: 'Lucas Ferreira', text },
          ],
        };
      })
    );
  }, []);

  const createPost = useCallback(
    (text: string, badge: string) => {
      const newPost: FeedPost = {
        id: `post-${Date.now()}`,
        author: 'Lucas Ferreira',
        time: 'agora mesmo • Comunidade',
        badge,
        isOfficialEvent: false,
        text,
        likes: 1,
        liked: true,
        inviteJoined: badge === 'Convite Aberto' ? true : undefined,
      };
      setPosts((prev) => [newPost, ...prev]);
      showToast('Publicação enviada ao feed ✓');
    },
    [showToast]
  );

  const saveRoutineActivity = useCallback(
    (activity: Omit<RoutineActivity, 'id'>, existingId?: string) => {
      if (existingId) {
        setRoutine((prev) =>
          prev.map((r) =>
            r.id === existingId
              ? {
                  ...r,
                  ...activity,
                  id: existingId,
                  source: activity.source ?? r.source ?? 'manual',
                  linkedEventId: activity.linkedEventId ?? r.linkedEventId,
                  linkedSourceId: activity.linkedSourceId ?? r.linkedSourceId,
                  location: activity.location ?? r.location,
                }
              : r
          )
        );
      } else {
        setRoutine((prev) => [
          {
            ...activity,
            id: `r-${Date.now()}`,
            source: activity.source ?? 'manual',
          },
          ...prev,
        ]);
      }
      showToast('Atividade salva na rotina ✓');
    },
    [showToast]
  );

  const deleteRoutineActivity = useCallback(
    (activityId: string) => {
      const target = routine.find((r) => r.id === activityId);
      if (!target) return;

      setRoutine((prev) => prev.filter((r) => r.id !== activityId));

      if (target.linkedEventId) {
        setEvents((prev) =>
          prev.map((ev) =>
            ev.id === target.linkedEventId && ev.joined
              ? { ...ev, joined: false, participants: Math.max(0, ev.participants - 1) }
              : ev
          )
        );
        showToast('Inscrição cancelada e removida da rotina');
        return;
      }

      if (target.linkedSourceId) {
        if (target.linkedSourceId.startsWith('training:')) {
          const trainingId = target.linkedSourceId.replace('training:', '');
          setOpenTrainings((prev) =>
            prev.map((t) => (t.id === trainingId ? { ...t, joined: false } : t))
          );
        } else if (target.linkedSourceId.startsWith('match:')) {
          const matchId = target.linkedSourceId.replace('match:', '');
          setMatches((prev) =>
            prev.map((m) => (m.id === matchId ? { ...m, joined: false } : m))
          );
        }
        showToast('Participação cancelada e removida da rotina');
        return;
      }

      showToast('Atividade removida');
    },
    [routine, showToast]
  );

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    setNotificationsOpen(false);
    showToast('Notificações marcadas como lidas');
  }, [showToast]);

  const redeemReward = useCallback(
    (id: string) => {
      const target = rewards.find((r) => r.id === id);
      if (!target || target.redeemed) return;
      setRewards((prev) => prev.map((r) => (r.id === id ? { ...r, redeemed: true } : r)));
      showToast(`Cupom ${target.code} ativado!`);
    },
    [rewards, showToast]
  );

  const shareLink = useCallback(
    (url: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      showToast(`Link copiado: ${url}`, 'Simular envio', 'share-external');
    },
    [showToast]
  );

  const homeFeaturedPost = useMemo(
    () => posts.find((p) => p.id === HOME_FEATURED_POST_ID) || posts[0],
    [posts]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const monthlyTrainingCount = useMemo(() => {
    const routineTrainings = routine.filter((r) => r.category === 'Treino').length;
    return 8 + routineTrainings;
  }, [routine]);

  const totalPoints = useMemo(() => {
    const eventPts = events.reduce((acc, ev) => (ev.joined ? acc + ev.points : acc), 0);
    const trainingPts = openTrainings.reduce(
      (acc, t) => (!t.eventId && t.joined ? acc + (t.points ?? 20) : acc),
      0
    );
    const matchPts = matches.reduce(
      (acc, m) => (m.joined ? acc + (m.points ?? 15) : acc),
      0
    );
    const communityPts = posts.reduce(
      (acc, p) => acc + (p.poll?.votedOption ? 10 : 0) + (p.inviteJoined ? 10 : 0),
      0
    );
    const initialIds = new Set(INITIAL_ROUTINE.map((r) => r.id));
    const extraManualTrainingPts =
      routine.filter((r) => r.source !== 'event' && r.source !== 'sports' && r.category === 'Treino' && !initialIds.has(r.id)).length * 10;

    return 420 + eventPts + trainingPts + matchPts + communityPts + extraManualTrainingPts;
  }, [events, openTrainings, matches, posts, routine]);

  const achievements: AchievementItem[] = useMemo(() => {
    const joinedEventsCount = events.filter((e) => e.joined).length;
    const voleiModality = modalities.find((m) => m.id === 'volei');
    const voleiEventJoined = events.some(
      (e) => (e.id === 'volei-ao-vivo' || e.id === 'volei-hoje-18h') && e.joined
    );
    const hasCommunityAction =
      posts.some(
        (p) =>
          Boolean(p.poll?.votedOption) ||
          Boolean(p.inviteJoined) ||
          p.author === 'Lucas Ferreira'
      ) || matches.some((m) => m.joined);

    return [
      {
        id: 'freq',
        title: '10 Treinos',
        subtitle: `${monthlyTrainingCount} treinos no mês`,
        unlocked: monthlyTrainingCount >= 10,
        icon: 'award',
      },
      {
        id: 'volei',
        title: 'Vôlei Misto',
        subtitle: voleiEventJoined ? 'Confirmado no treino' : 'Atleta Ativo',
        unlocked: Boolean(voleiModality?.interested) || voleiEventJoined,
        icon: 'trophy',
      },
      {
        id: 'integra',
        title: 'Integração',
        subtitle:
          joinedEventsCount > 0
            ? `${joinedEventsCount} ${joinedEventsCount === 1 ? 'evento' : 'eventos'}`
            : 'Confirme 1 evento',
        unlocked: joinedEventsCount >= 1,
        icon: 'users',
      },
      {
        id: 'community',
        title: 'Comunidade Pulse',
        subtitle: hasCommunityAction ? 'Participação ativa' : 'Interaja no feed',
        unlocked: hasCommunityAction,
        icon: 'sparkles',
      },
    ];
  }, [events, modalities, monthlyTrainingCount, posts, matches]);

  const participationHistory: ParticipationHistoryItem[] = useMemo(() => {
    const items: ParticipationHistoryItem[] = [];
    for (const ev of events) {
      if (ev.joined) {
        items.push({
          id: `hist-ev-${ev.id}`,
          title: ev.title,
          dateLabel: ev.date,
          kind: 'Evento',
          points: ev.points,
          eventId: ev.id,
        });
      }
    }
    for (const tr of openTrainings) {
      if (tr.joined && !tr.eventId) {
        items.push({
          id: `hist-tr-${tr.id}`,
          title: tr.title,
          dateLabel: tr.subtitle,
          kind: 'Esporte',
          points: tr.points ?? 20,
        });
      }
    }
    for (const mt of matches) {
      if (mt.joined) {
        items.push({
          id: `hist-mt-${mt.id}`,
          title: mt.title,
          dateLabel: mt.statusLabel,
          kind: 'Esporte',
          points: mt.points ?? 15,
        });
      }
    }
    return items;
  }, [events, openTrainings, matches]);

  const activeCommentPost = useMemo(
    () => posts.find((p) => p.id === activeCommentPostId) || null,
    [posts, activeCommentPostId]
  );

  const value: AppContextValue = {
    darkMode,
    toggleTheme,
    verificationStep,
    cycleVerification,
    events,
    toggleEventAttendance,
    modalities,
    toggleModalityInterest,
    matches,
    toggleMatchCheer,
    openTrainings,
    toggleOpenTraining,
    homeFeaturedPost,
    posts,
    togglePostLike,
    votePoll,
    toggleInviteJoin,
    addComment,
    createPost,
    routine,
    saveRoutineActivity,
    deleteRoutineActivity,
    notifications,
    unreadCount,
    markNotificationsRead,
    rewards,
    redeemReward,
    totalPoints,
    monthlyTrainingCount,
    achievements,
    participationHistory,
    activeCommentPost,
    setActiveCommentPostId,
    notificationsOpen,
    setNotificationsOpen,
    financialModalOpen,
    setFinancialModalOpen,
    activeMatchSheet,
    setActiveMatchSheet,
    activeMapEvent,
    setActiveMapEvent,
    toast,
    showToast,
    shareLink,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp deve ser usado dentro de AppProvider');
  }
  return ctx;
}
