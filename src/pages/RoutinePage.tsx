import { AlertTriangle, CalendarCheck2, ExternalLink, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CALENDAR_WEEK_DAYS } from '../data/initialData';
import { RoutineActivity, RoutineView } from '../types';

const WEEKDAY_NAMES = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function getWeekdayFromDateStr(dateStr: string): number {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 1;
  const [y, m, d] = parts;
  return new Date(y, m - 1, d).getDay();
}

function formatDateBadge(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const [y, m, d] = parts;
  const dt = new Date(y, m - 1, d);
  const wd = WEEKDAY_NAMES[dt.getDay()];
  return `${wd}, ${String(d).padStart(2, '0')} Mai`;
}

function activityOccursOnDate(
  act: RoutineActivity,
  dateIso: string,
  weekdayIdx: number
): boolean {
  if (act.repeatWeekly) {
    return act.weekdays.includes(weekdayIdx);
  }
  if (act.date) {
    return act.date === dateIso;
  }
  return act.weekdays.includes(weekdayIdx);
}

function findOverlap(
  list: RoutineActivity[]
): { first: RoutineActivity; second: RoutineActivity } | null {
  for (let i = 0; i < list.length; i++) {
    const aParts = list[i].time.split(' - ');
    if (aParts.length !== 2) continue;
    const aStart = toMinutes(aParts[0]);
    const aEnd = toMinutes(aParts[1]);
    for (let j = i + 1; j < list.length; j++) {
      const bParts = list[j].time.split(' - ');
      if (bParts.length !== 2) continue;
      const bStart = toMinutes(bParts[0]);
      const bEnd = toMinutes(bParts[1]);
      if (aStart < bEnd && aEnd > bStart) {
        return { first: list[i], second: list[j] };
      }
    }
  }
  return null;
}

function getDotColorForDay(
  activities: RoutineActivity[],
  dateIso: string,
  weekdayIdx: number,
  active: boolean
): string {
  const matching = activities.filter((r) => activityOccursOnDate(r, dateIso, weekdayIdx));
  if (matching.length === 0) return 'bg-transparent';
  if (active) return 'bg-white dark:bg-midas-bg';
  if (matching.some((r) => r.source === 'event' || r.source === 'sports')) {
    return 'bg-amber-500 dark:bg-midas-amber';
  }
  if (matching.some((r) => r.category === 'Treino')) {
    return 'bg-primary dark:bg-midas-amber';
  }
  if (matching.some((r) => r.category === 'Estudo')) {
    return 'bg-blue-500';
  }
  return 'bg-emerald-500';
}

function sortByTime(list: RoutineActivity[]): RoutineActivity[] {
  return [...list].sort((a, b) => {
    const dateDiff = (a.date || '').localeCompare(b.date || '');
    if (dateDiff !== 0) return dateDiff;
    const aStart = toMinutes(a.time.split(' - ')[0] || '00:00');
    const bStart = toMinutes(b.time.split(' - ')[0] || '00:00');
    return aStart - bStart;
  });
}

export function RoutinePage() {
  const navigate = useNavigate();
  const { routine, deleteRoutineActivity } = useApp();

  const [routineView, setRoutineView] = useState<RoutineView>('dia');
  const [selectedDateIso, setSelectedDateIso] = useState<string>('2025-05-12');

  const selectedWeekdayIdx = useMemo(
    () => getWeekdayFromDateStr(selectedDateIso),
    [selectedDateIso]
  );
  const selectedDayLabel = WEEKDAY_NAMES[selectedWeekdayIdx] ?? 'Seg';
  const isInActiveWeek = selectedDateIso >= '2025-05-12' && selectedDateIso <= '2025-05-18';

  const dayActivities = useMemo(
    () =>
      sortByTime(
        routine.filter((r) => activityOccursOnDate(r, selectedDateIso, selectedWeekdayIdx))
      ),
    [routine, selectedDateIso, selectedWeekdayIdx]
  );

  const weekActivities = useMemo(
    () =>
      sortByTime(
        routine.filter(
          (r) =>
            r.repeatWeekly ||
            (r.date >= '2025-05-12' && r.date <= '2025-05-18')
        )
      ),
    [routine]
  );

  const upcomingMonthEvents = useMemo(
    () =>
      sortByTime(
        routine.filter(
          (r) => !r.repeatWeekly && (r.date < '2025-05-12' || r.date > '2025-05-18')
        )
      ),
    [routine]
  );

  const monthActivities = useMemo(() => sortByTime(routine), [routine]);

  const conflict = useMemo(() => findOverlap(dayActivities), [dayActivities]);

  const visibleList =
    routineView === 'dia'
      ? dayActivities
      : routineView === 'semana'
        ? weekActivities
        : monthActivities;

  const renderActivityCard = (r: RoutineActivity) => {
    const isUniversityEvent = r.source === 'event' || Boolean(r.linkedEventId);
    const isSportsActivity = r.source === 'sports';
    const dayBadge = r.repeatWeekly
      ? r.weekdays.map((w) => WEEKDAY_NAMES[w]).join(', ')
      : formatDateBadge(r.date);

    return (
      <div
        key={r.id}
        className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 flex items-center justify-between gap-4"
      >
        <div
          className="cursor-pointer flex-1 min-w-0"
          onClick={() => {
            if (r.linkedEventId) {
              navigate(`/eventos/${r.linkedEventId}`);
            } else {
              navigate(`/rotina/editar/${r.id}`);
            }
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed/50 dark:bg-midas-amber/20 text-on-primary-fixed dark:text-midas-amber text-[11px] font-medium">
              {r.category}
            </span>
            {isUniversityEvent && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container dark:bg-midas-amber/25 text-on-secondary-container dark:text-midas-amber text-[11px] font-semibold">
                <CalendarCheck2 className="w-3 h-3" />
                Evento Universitário
              </span>
            )}
            {isSportsActivity && (
              <span className="px-2 py-0.5 rounded-full bg-secondary-container dark:bg-emerald-500/20 text-on-secondary-container dark:text-emerald-300 text-[11px] font-semibold">
                Esporte • Atlética
              </span>
            )}
            <span className="text-[11px] font-medium text-on-surface-variant dark:text-slate-400">
              {r.visibility} • {dayBadge}
            </span>
          </div>
          <h3 className="text-[16px] font-semibold text-on-surface dark:text-white mt-1 truncate">
            {r.name}
          </h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] text-on-surface-variant dark:text-slate-400 tabular-nums">
            <span>{r.time}</span>
            {r.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {r.location}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {r.linkedEventId ? (
            <button
              type="button"
              aria-label={`Ver detalhes de ${r.name}`}
              onClick={() => navigate(`/eventos/${r.linkedEventId}`)}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container dark:hover:bg-midas-elevated text-primary dark:text-midas-amber"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Editar"
              onClick={() => navigate(`/rotina/editar/${r.id}`)}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container dark:hover:bg-midas-elevated text-on-surface-variant dark:text-slate-300"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            aria-label={isUniversityEvent ? 'Cancelar inscrição do evento' : 'Excluir'}
            onClick={() => deleteRoutineActivity(r.id)}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-error-container text-error dark:text-red-400"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto animate-screen-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-[24px] leading-[32px] font-bold text-on-surface dark:text-white">
            Minha Rotina e Calendário
          </h1>
          <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
            Organize seus treinos, aulas e eventos
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/rotina/nova')}
          className="px-4 py-2.5 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[14px] font-semibold hover:opacity-90 active:scale-95 transition inline-flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Plus className="w-[18px] h-[18px]" />
          Nova Atividade
        </button>
      </div>

      {/* Alternador Dia / Semana / Mês */}
      <div className="inline-flex p-1 rounded-xl bg-surface-container dark:bg-midas-card border border-outline-variant/20 dark:border-white/10 w-full sm:w-auto">
        {(
          [
            { id: 'dia', label: 'Dia' },
            { id: 'semana', label: 'Semana' },
            { id: 'mes', label: 'Mês' },
          ] as { id: RoutineView; label: string }[]
        ).map((v) => {
          const isActive = routineView === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setRoutineView(v.id)}
              className={`flex-1 sm:flex-none px-5 py-2 rounded-lg text-[14px] font-semibold transition-all ${
                isActive
                  ? 'bg-surface-container-lowest dark:bg-midas-amber text-on-surface dark:text-midas-bg shadow-sm'
                  : 'text-on-surface-variant dark:text-slate-300'
              }`}
            >
              {v.label}
            </button>
          );
        })}
      </div>

      {/* Weekly Day Selector with Dynamic Colored Dots */}
      <div className="space-y-2">
        <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-2 border border-outline-variant/25 dark:border-white/10 grid grid-cols-7 gap-1">
          {CALENDAR_WEEK_DAYS.map((day) => {
            const active = selectedDateIso === day.dateIso;
            return (
              <button
                key={day.d}
                type="button"
                onClick={() => {
                  setSelectedDateIso(day.dateIso);
                  if (routineView !== 'dia') setRoutineView('dia');
                }}
                className={`flex flex-col items-center py-2 rounded-lg transition ${
                  active
                    ? 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                    : 'text-on-surface-variant dark:text-slate-300 hover:bg-surface-container dark:hover:bg-midas-elevated'
                }`}
              >
                <span className="text-[11px] font-medium">{day.d}</span>
                <span className="text-sm font-bold tabular-nums">{day.n}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-0.5 ${getDotColorForDay(
                    routine,
                    day.dateIso,
                    day.weekdayIndex,
                    active
                  )}`}
                />
              </button>
            );
          })}
        </div>

        {!isInActiveWeek && routineView === 'dia' && (
          <div className="flex items-center justify-between text-xs px-1">
            <span className="font-semibold text-primary dark:text-midas-amber">
              Data selecionada: {formatDateBadge(selectedDateIso)}
            </span>
            <button
              type="button"
              onClick={() => setSelectedDateIso('2025-05-12')}
              className="font-semibold text-on-surface-variant dark:text-slate-300 hover:underline"
            >
              Voltar para Seg, 12 Mai
            </button>
          </div>
        )}
      </div>

      {/* Alerta de Conflito de Horário */}
      {conflict && routineView === 'dia' && (
        <div className="bg-error-container/70 dark:bg-red-500/15 border border-error/30 dark:border-red-500/30 rounded-xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-error dark:text-red-400 shrink-0" />
            <div>
              <p className="text-[14px] font-semibold text-on-error-container dark:text-red-200">
                Conflito de horário às {conflict.second.time.split(' - ')[0]}
              </p>
              <p className="text-[13px] text-on-error-container/80 dark:text-red-300/80">
                {conflict.second.name} sobrepõe {conflict.first.name}
              </p>
            </div>
          </div>
          {conflict.second.linkedEventId ? (
            <button
              type="button"
              onClick={() => navigate(`/eventos/${conflict.second.linkedEventId}`)}
              className="px-3.5 py-1.5 rounded-full bg-error dark:bg-red-500 text-on-error text-[12px] font-semibold shrink-0"
            >
              Ver evento
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate(`/rotina/editar/${conflict.second.id}`)}
              className="px-3.5 py-1.5 rounded-full bg-error dark:bg-red-500 text-on-error text-[12px] font-semibold shrink-0"
            >
              Ajustar
            </button>
          )}
        </div>
      )}

      {/* Visão Mensal */}
      {routineView === 'mes' && (
        <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold text-on-surface dark:text-white">
              Maio 2025
            </h2>
            <span className="text-xs text-on-surface-variant dark:text-slate-400 tabular-nums">
              {routine.length} atividades programadas
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-on-surface-variant dark:text-slate-400">
            <span>D</span>
            <span>S</span>
            <span>T</span>
            <span>Q</span>
            <span>Q</span>
            <span>S</span>
            <span>S</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs tabular-nums">
            {/* Maio 2025 começa na Quinta-feira (4 células vazias de Dom..Qua) */}
            {Array.from({ length: 4 }, (_, idx) => (
              <div key={`pad-${idx}`} aria-hidden="true" />
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((dayNum) => {
              const dateIso = `2025-05-${String(dayNum).padStart(2, '0')}`;
              const weekdayIdx = getWeekdayFromDateStr(dateIso);
              const hasAct = routine.some((r) =>
                activityOccursOnDate(r, dateIso, weekdayIdx)
              );
              const isSelected = selectedDateIso === dateIso;
              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => {
                    setSelectedDateIso(dateIso);
                    setRoutineView('dia');
                  }}
                  className={`py-2 rounded-lg flex flex-col items-center justify-center transition ${
                    isSelected
                      ? 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg font-bold'
                      : 'text-on-surface dark:text-slate-200 hover:bg-surface-container dark:hover:bg-midas-elevated'
                  }`}
                >
                  <span>{dayNum}</span>
                  <span
                    className={`w-1 h-1 rounded-full mt-0.5 ${
                      hasAct
                        ? isSelected
                          ? 'bg-white dark:bg-midas-bg'
                          : 'bg-primary dark:bg-midas-amber'
                        : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Lista de atividades */}
      <div className="space-y-4">
        <div className="space-y-2">
          {routineView === 'semana' && (
            <h2 className="text-[14px] font-semibold text-on-surface-variant dark:text-slate-300">
              Semana de 12 a 18 de Maio
            </h2>
          )}
          {routineView === 'mes' && (
            <h2 className="text-[14px] font-semibold text-on-surface-variant dark:text-slate-300">
              Todas as atividades e eventos em Maio
            </h2>
          )}

          {visibleList.length === 0 ? (
            <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-8 text-center border border-outline-variant/25 dark:border-white/10 space-y-2">
              <p className="text-base font-semibold text-on-surface dark:text-white">
                {routineView === 'dia'
                  ? `Nenhuma atividade para ${selectedDayLabel}`
                  : 'Nenhuma atividade cadastrada'}
              </p>
              <p className="text-sm text-on-surface-variant dark:text-slate-400">
                Clique em &ldquo;Nova Atividade&rdquo; ou confirme presença em eventos da Atlética.
              </p>
            </div>
          ) : (
            <div className="space-y-2">{visibleList.map(renderActivityCard)}</div>
          )}
        </div>

        {routineView === 'semana' && upcomingMonthEvents.length > 0 && (
          <div className="space-y-2 pt-2">
            <h2 className="text-[14px] font-semibold text-on-surface-variant dark:text-slate-300">
              Próximos Compromissos do Mês
            </h2>
            <div className="space-y-2">{upcomingMonthEvents.map(renderActivityCard)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
