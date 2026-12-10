import { CalendarX2, Search, Share2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { CALENDAR_WEEK_DAYS } from '../data/initialData';
import { EventFilter } from '../types';

const FILTER_OPTIONS: { id: EventFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'Ao vivo', label: 'Acontecendo agora' },
  { id: 'Esportivo', label: 'Esportivos' },
  { id: 'Social', label: 'Sociais' },
  { id: 'Acadêmico', label: 'Acadêmicos' },
  { id: 'Treino', label: 'Treinos Abertos' },
];

export function EventsPage() {
  const navigate = useNavigate();
  const { events, toggleEventAttendance, shareLink } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<EventFilter>('todos');
  const [selectedCalDay, setSelectedCalDay] = useState<string | null>(null);

  const q = searchQuery.trim().toLowerCase();

  const filteredEvents = events.filter((ev) => {
    if (activeFilter === 'Ao vivo' && !ev.live) return false;
    if (activeFilter !== 'todos' && activeFilter !== 'Ao vivo' && ev.category !== activeFilter) {
      return false;
    }
    if (selectedCalDay && ev.dayKey !== selectedCalDay) {
      return false;
    }
    if (
      q &&
      !ev.title.toLowerCase().includes(q) &&
      !ev.location.toLowerCase().includes(q) &&
      !ev.category.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-4 animate-screen-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-[24px] leading-[32px] font-bold text-on-surface dark:text-white">
            Eventos da Atlética
          </h1>
          <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
            Campeonatos, treinos abertos e integração
          </p>
        </div>
        {selectedCalDay && (
          <button
            type="button"
            onClick={() => setSelectedCalDay(null)}
            className="self-start sm:self-auto text-xs font-semibold text-primary dark:text-midas-amber hover:underline"
          >
            Dia selecionado: {selectedCalDay} · Mostrar toda a semana
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar eventos, esportes ou locais..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-lowest dark:bg-midas-card border border-outline-variant/30 dark:border-white/10 text-[14px] text-on-surface dark:text-white placeholder:text-on-surface-variant/70 dark:placeholder:text-slate-500 focus:outline-none focus:border-primary dark:focus:border-midas-amber focus:ring-1 focus:ring-primary dark:focus:ring-midas-amber"
        />
      </div>

      {/* Weekly Calendar Strip */}
      <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-2 border border-outline-variant/25 dark:border-white/10 grid grid-cols-7 gap-1">
        {CALENDAR_WEEK_DAYS.map((day) => {
          const isActive = selectedCalDay === day.d;
          const hasDayEvent = events.some((ev) => ev.dayKey === day.d);
          return (
            <button
              key={day.d}
              type="button"
              onClick={() => setSelectedCalDay(isActive ? null : day.d)}
              className={`flex flex-col items-center py-2 rounded-lg transition ${
                isActive
                  ? 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                  : 'text-on-surface-variant dark:text-slate-300 hover:bg-surface-container dark:hover:bg-midas-elevated'
              }`}
            >
              <span className="text-[11px] font-medium">{day.d}</span>
              <span className="text-sm font-bold tabular-nums">{day.n}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                  hasDayEvent
                    ? isActive
                      ? 'bg-white dark:bg-midas-bg'
                      : 'bg-primary dark:bg-midas-amber'
                    : 'opacity-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {FILTER_OPTIONS.map((opt) => {
          const isActive = activeFilter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setActiveFilter(opt.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition ${
                isActive
                  ? 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                  : 'bg-surface-container-lowest dark:bg-midas-card text-on-surface-variant dark:text-slate-300 border border-outline-variant/30 dark:border-white/10'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Events List */}
      {filteredEvents.length === 0 ? (
        <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-8 text-center border border-outline-variant/25 dark:border-white/10 space-y-3">
          <CalendarX2 className="w-10 h-10 mx-auto text-on-surface-variant dark:text-slate-400" />
          <p className="text-base font-semibold text-on-surface dark:text-white">
            Nenhum evento encontrado
          </p>
          <p className="text-sm text-on-surface-variant dark:text-slate-400">
            Tente limpar os filtros ou selecionar outro dia da semana.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('todos');
              setSelectedCalDay(null);
            }}
            className="px-4 py-2 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-xs font-semibold"
          >
            Mostrar todos os eventos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEvents.map((ev) => (
            <article
              key={ev.id}
              className="bg-surface-container-lowest dark:bg-midas-card rounded-xl overflow-hidden shadow-sm border border-outline-variant/25 dark:border-white/10 flex flex-col"
            >
              <div
                className="relative h-40 w-full cursor-pointer"
                onClick={() => navigate(`/eventos/${ev.id}`)}
              >
                <SmartImage src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 dark:bg-midas-bg/90 text-on-surface dark:text-white text-[11px] font-medium">
                  {ev.category}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[11px] font-medium tabular-nums">
                  +{ev.points} pts
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div
                  className="space-y-1 cursor-pointer"
                  onClick={() => navigate(`/eventos/${ev.id}`)}
                >
                  <p className="text-[12px] font-semibold text-primary dark:text-midas-amber">
                    {ev.date}
                  </p>
                  <h3 className="text-[16px] font-semibold text-on-surface dark:text-white">
                    {ev.title}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant dark:text-slate-400 tabular-nums">
                    {ev.location} • {ev.participants} confirmados
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleEventAttendance(ev.id)}
                    className={`flex-1 min-h-[40px] rounded-full text-[12px] font-semibold transition ${
                      ev.joined
                        ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                        : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                    }`}
                  >
                    {ev.joined ? 'Presença confirmada ✓' : 'Confirmar presença'}
                  </button>
                  <button
                    type="button"
                    aria-label={`Compartilhar ${ev.title}`}
                    onClick={() => shareLink(`https://midas.ifsp.edu.br/evento/${ev.id}`)}
                    className="w-10 h-10 rounded-full bg-surface-container-low dark:bg-midas-elevated flex items-center justify-center text-on-surface-variant dark:text-slate-300 shrink-0"
                  >
                    <Share2 className="w-[17px] h-[17px]" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
