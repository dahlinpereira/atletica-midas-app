import { Clock, Heart, MapPin, Rss, Share2, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/initialData';

export function HomePage() {
  const navigate = useNavigate();
  const {
    events,
    homeFeaturedPost,
    toggleEventAttendance,
    togglePostLike,
    shareLink,
  } = useApp();

  const liveEvent = events.find((e) => e.id === 'volei-ao-vivo') || events[0];
  const featuredHighlight = events.find((e) => e.id === 'volei-hoje-18h') || events[4];
  const carouselEvents = events.slice(1, 4);

  return (
    <div className="space-y-8 animate-screen-in">
      {/* Saudação Amigável */}
      <section className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/perfil')}
            aria-label="Abrir perfil de Lucas"
            className="rounded-full"
          >
            <SmartImage
              src={IMAGES.lucasAvatar}
              alt="Lucas"
              className="w-12 h-12 rounded-full object-cover ring-2 ring-surface-container-lowest dark:ring-midas-amber/40 shadow-sm cursor-pointer"
            />
          </button>
          <div>
            <p className="text-[13px] leading-[18px] text-on-surface-variant dark:text-slate-400">
              Bem-vindo de volta
            </p>
            <h1 className="text-[28px] leading-[34px] md:text-[24px] md:leading-[32px] tracking-[-0.02em] font-bold text-on-surface dark:text-white">
              Olá, Lucas
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('/eventos')}
          className="hidden sm:flex items-center gap-1 bg-surface-container-lowest dark:bg-midas-card px-3 py-1.5 rounded-full shadow-sm border border-outline-variant/30 dark:border-white/10 hover:opacity-90 transition"
        >
          <MapPin className="w-[16px] h-[16px] text-primary dark:text-midas-amber" />
          <span className="text-[12px] font-semibold text-on-surface-variant dark:text-slate-300">
            Campus Central
          </span>
        </button>
      </section>

      {/* Seção 1: Acontecendo Agora */}
      {liveEvent && (
        <section aria-labelledby="section-live">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="section-live"
              className="text-[18px] leading-[24px] font-semibold text-on-surface dark:text-white"
            >
              Acontecendo Agora
            </h2>
            <button
              type="button"
              onClick={() => navigate('/eventos')}
              className="text-[11px] font-medium text-primary dark:text-midas-amber hover:underline"
            >
              1 treino ativo →
            </button>
          </div>
          <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 shadow-[0_4px_16px_rgba(17,24,39,0.04)] border border-outline-variant/25 dark:border-white/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div
                className="space-y-2 flex-1 cursor-pointer"
                onClick={() => navigate(`/eventos/${liveEvent.id}`)}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed dark:bg-red-500/20 text-on-tertiary-fixed dark:text-red-300 text-[11px] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary dark:bg-red-400 animate-pulse" />
                    Ao vivo
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber text-[11px] font-medium">
                    Aberto a todos
                  </span>
                </div>
                <h3 className="text-[20px] leading-[28px] font-semibold text-on-surface dark:text-white">
                  {liveEvent.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant dark:text-slate-400 text-[13px]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-[15px] h-[15px]" />
                    18:00 - 19:30
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="w-[15px] h-[15px]" />
                    {liveEvent.location}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-4 pt-2 md:pt-0 border-t md:border-t-0 border-surface-container dark:border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <SmartImage
                      src={IMAGES.participant1}
                      alt="Participante 1"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-lowest dark:ring-midas-card"
                    />
                    <SmartImage
                      src={IMAGES.participant2}
                      alt="Participante 2"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-lowest dark:ring-midas-card"
                    />
                    <SmartImage
                      src={IMAGES.participant3}
                      alt="Participante 3"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-lowest dark:ring-midas-card"
                    />
                  </div>
                  <span className="text-[12px] font-semibold text-on-surface-variant dark:text-slate-300 tabular-nums">
                    {liveEvent.participants} confirmados
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleEventAttendance(liveEvent.id)}
                  className={`min-h-[44px] px-5 py-2.5 rounded-full text-[14px] font-semibold active:scale-95 transition-all duration-200 ${
                    liveEvent.joined
                      ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                      : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg hover:opacity-90 shadow-sm'
                  }`}
                >
                  {liveEvent.joined ? 'Confirmado ✓' : 'Participar'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seção 2: Próximos Eventos */}
      <section aria-labelledby="section-events">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="section-events"
            className="text-[18px] leading-[24px] font-semibold text-on-surface dark:text-white"
          >
            Próximos Eventos
          </h2>
          <button
            type="button"
            onClick={() => navigate('/eventos')}
            className="text-[14px] font-semibold text-primary dark:text-midas-amber hover:underline"
          >
            Ver todos
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3">
          {carouselEvents.map((ev) => (
            <article
              key={ev.id}
              className="min-w-[280px] sm:min-w-[300px] md:min-w-0 bg-surface-container-lowest dark:bg-midas-card rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(17,24,39,0.04)] border border-outline-variant/25 dark:border-white/10 flex flex-col"
            >
              <div
                className="relative h-40 w-full cursor-pointer"
                onClick={() => navigate(`/eventos/${ev.id}`)}
              >
                <SmartImage
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/85 dark:bg-midas-bg/85 backdrop-blur-md text-on-surface dark:text-white text-[11px] font-medium">
                  {ev.category}
                </span>
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div
                  className="space-y-1 cursor-pointer"
                  onClick={() => navigate(`/eventos/${ev.id}`)}
                >
                  <p className="text-[12px] font-semibold text-primary dark:text-midas-amber">
                    {ev.date}
                  </p>
                  <h3 className="text-[16px] leading-[22px] font-semibold text-on-surface dark:text-white">
                    {ev.title}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant dark:text-slate-400 flex items-center gap-1">
                    <MapPin className="w-[14px] h-[14px] shrink-0" />
                    {ev.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleEventAttendance(ev.id)}
                  className={`w-full min-h-[44px] rounded-full text-[14px] font-semibold active:scale-95 transition-all duration-200 ${
                    ev.joined
                      ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                      : 'bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white border border-outline-variant/40 dark:border-white/10'
                  }`}
                >
                  {ev.joined ? 'Presença confirmada ✓' : 'Tenho interesse'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Grid Inferior */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Seção 3: Atividades em Destaque */}
        {featuredHighlight && (
          <section aria-labelledby="section-activities" className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2
                id="section-activities"
                className="text-[18px] leading-[24px] font-semibold text-on-surface dark:text-white"
              >
                Atividades em Destaque
              </h2>
              <button
                type="button"
                onClick={() => navigate('/esportes')}
                className="text-[14px] font-semibold text-primary dark:text-midas-amber hover:underline"
              >
                Explorar
              </button>
            </div>
            <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 shadow-[0_4px_16px_rgba(17,24,39,0.04)] border border-outline-variant/25 dark:border-white/10 space-y-4">
              <div
                className="flex items-start gap-4 cursor-pointer"
                onClick={() => navigate(`/eventos/${featuredHighlight.id}`)}
              >
                <div className="w-12 h-14 rounded-lg bg-surface-container-low dark:bg-midas-elevated flex flex-col items-center justify-center shrink-0">
                  <span className="text-[11px] font-medium text-on-surface-variant dark:text-slate-400">
                    HOJE
                  </span>
                  <span className="text-[18px] font-semibold text-primary dark:text-midas-amber tabular-nums">
                    18h
                  </span>
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="text-[16px] leading-[22px] font-semibold text-on-surface dark:text-white">
                    Vamos jogar vôlei hoje às 18h - faltam{' '}
                    {Math.max(1, 12 - featuredHighlight.participants)} pessoas
                  </h3>
                  <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
                    {featuredHighlight.location}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container dark:border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <SmartImage
                      src={IMAGES.athlete1}
                      alt="Atleta 1"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-lowest dark:ring-midas-card"
                    />
                    <SmartImage
                      src={IMAGES.athlete2}
                      alt="Atleta 2"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-lowest dark:ring-midas-card"
                    />
                    <SmartImage
                      src={IMAGES.athlete3}
                      alt="Atleta 3"
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-lowest dark:ring-midas-card"
                    />
                  </div>
                  <span className="text-[12px] font-semibold text-on-surface-variant dark:text-slate-300 tabular-nums">
                    {featuredHighlight.participants}/12 vagas
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleEventAttendance(featuredHighlight.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-[14px] font-semibold active:scale-95 transition-all duration-200 ${
                    featuredHighlight.joined
                      ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                      : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg hover:opacity-90'
                  }`}
                >
                  {featuredHighlight.joined ? 'Confirmado ✓' : 'Tenho interesse'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Seção 4: Feed Resumido */}
        <section aria-labelledby="section-feed" className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="section-feed"
              className="text-[18px] leading-[24px] font-semibold text-on-surface dark:text-white"
            >
              Feed Resumido
            </h2>
            <button
              type="button"
              onClick={() => navigate('/feed')}
              className="text-[14px] font-semibold text-primary dark:text-midas-amber hover:underline"
            >
              Ver feed
            </button>
          </div>
          <article className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 shadow-[0_4px_16px_rgba(17,24,39,0.04)] border border-outline-variant/25 dark:border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SmartImage
                  src={homeFeaturedPost.avatar || IMAGES.marinaAvatar}
                  alt={homeFeaturedPost.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-[14px] font-semibold text-on-surface dark:text-white">
                    {homeFeaturedPost.author}
                  </p>
                  <p className="text-[11px] font-medium text-on-surface-variant dark:text-slate-400">
                    {homeFeaturedPost.time}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber text-[11px] font-medium">
                {homeFeaturedPost.badge}
              </span>
            </div>
            <p className="text-[14px] leading-[20px] text-on-surface dark:text-slate-200">
              {homeFeaturedPost.text}
            </p>
            {homeFeaturedPost.image && (
              <div className="relative rounded-lg overflow-hidden h-48 w-full">
                <SmartImage
                  src={homeFeaturedPost.image}
                  alt="Jogo universitário de basquete"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => togglePostLike(homeFeaturedPost.id)}
                  className={`inline-flex items-center gap-1.5 transition-colors duration-200 min-h-[44px] ${
                    homeFeaturedPost.liked
                      ? 'text-tertiary dark:text-midas-amber'
                      : 'text-on-surface-variant dark:text-slate-400 hover:text-tertiary dark:hover:text-midas-amber'
                  }`}
                >
                  <Heart
                    className="w-[18px] h-[18px]"
                    fill={homeFeaturedPost.liked ? 'currentColor' : 'none'}
                  />
                  <span className="text-[12px] font-semibold tabular-nums">
                    {homeFeaturedPost.likes}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/feed')}
                  className="inline-flex items-center gap-1.5 text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white transition-colors duration-200 min-h-[44px]"
                >
                  <Rss className="w-[18px] h-[18px]" />
                  <span className="text-[12px] font-semibold">Ver no Feed</span>
                </button>
              </div>
              <button
                type="button"
                aria-label="Compartilhar"
                onClick={() => shareLink('https://midas.ifsp.edu.br/feed/basquete-vitoria')}
                className="inline-flex items-center justify-center text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white min-h-[44px] min-w-[44px]"
              >
                <Share2 className="w-[18px] h-[18px]" />
              </button>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
