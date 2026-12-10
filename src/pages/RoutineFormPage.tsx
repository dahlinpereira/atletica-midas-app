import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { RoutineCategory } from '../types';

const CATEGORIES: RoutineCategory[] = ['Treino', 'Estudo', 'Compromisso', 'Meta Pessoal'];
const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

function getWeekdayFromDateStr(dateStr: string): number {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 1;
  const [y, m, d] = parts;
  return new Date(y, m - 1, d).getDay();
}

export function RoutineFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { routine, saveRoutineActivity } = useApp();

  const editingActivity = id ? routine.find((r) => r.id === id) || null : null;
  const initialTimes = editingActivity?.time.split(' - ') || ['18:00', '19:30'];
  const initialDate = editingActivity?.date || '2025-05-12';

  const [name, setName] = useState(editingActivity?.name || '');
  const [category, setCategory] = useState<RoutineCategory>(
    editingActivity?.category || 'Treino'
  );
  const [date, setDate] = useState(initialDate);
  const [startTime, setStartTime] = useState(initialTimes[0] || '18:00');
  const [endTime, setEndTime] = useState(initialTimes[1] || '19:30');
  const [repeatWeekly, setRepeatWeekly] = useState(editingActivity?.repeatWeekly ?? true);
  const [weekdays, setWeekdays] = useState<number[]>(
    editingActivity?.weekdays || [getWeekdayFromDateStr(initialDate)]
  );
  const [visibility, setVisibility] = useState<'Pública' | 'Privada'>(
    editingActivity?.visibility === 'Privada' ? 'Privada' : 'Pública'
  );
  const [timeError, setTimeError] = useState('');

  if (id && !editingActivity) {
    return (
      <div className="max-w-xl mx-auto bg-surface-container-lowest dark:bg-midas-card rounded-xl p-8 text-center border border-outline-variant/25 dark:border-white/10 space-y-4 animate-screen-in">
        <h1 className="text-[20px] font-bold text-on-surface dark:text-white">
          Atividade não encontrada
        </h1>
        <p className="text-[14px] text-on-surface-variant dark:text-slate-400">
          Esta atividade foi removida ou não existe na sua rotina.
        </p>
        <button
          type="button"
          onClick={() => navigate('/rotina')}
          className="px-5 py-2.5 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[13px] font-semibold"
        >
          Voltar para Minha Rotina
        </button>
      </div>
    );
  }

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    if (!repeatWeekly && nextDate) {
      setWeekdays([getWeekdayFromDateStr(nextDate)]);
    }
  };

  const handleRepeatToggle = (checked: boolean) => {
    setRepeatWeekly(checked);
    if (!checked && date) {
      setWeekdays([getWeekdayFromDateStr(date)]);
    }
  };

  const toggleWeekday = (idx: number) => {
    if (!repeatWeekly) {
      setWeekdays([idx]);
      return;
    }
    setWeekdays((prev) =>
      prev.includes(idx) ? prev.filter((d) => d !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (endTime <= startTime) {
      setTimeError('O horário de término deve ser maior que o horário de início.');
      return;
    }
    setTimeError('');

    const resolvedWeekdays = repeatWeekly
      ? weekdays.length > 0
        ? weekdays
        : [getWeekdayFromDateStr(date)]
      : [getWeekdayFromDateStr(date)];

    saveRoutineActivity(
      {
        name: name.trim(),
        category,
        date,
        time: `${startTime} - ${endTime}`,
        recurrence: repeatWeekly ? 'Semanal' : 'Hoje',
        repeatWeekly,
        weekdays: resolvedWeekdays,
        visibility: editingActivity?.visibility === 'Confirmado' ? 'Confirmado' : visibility,
        source: editingActivity?.source ?? 'manual',
        linkedEventId: editingActivity?.linkedEventId,
        linkedSourceId: editingActivity?.linkedSourceId,
        location: editingActivity?.location,
      },
      editingActivity?.id
    );
    navigate('/rotina');
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto animate-screen-in">
      <div>
        <h1 className="text-[24px] leading-[32px] font-bold text-on-surface dark:text-white">
          {editingActivity ? 'Editar Atividade' : 'Nova Atividade'}
        </h1>
        <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
          Adicione ou edite uma atividade na sua rotina
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-6 border border-outline-variant/25 dark:border-white/10 space-y-4"
      >
        <div>
          <label
            htmlFor="act-name"
            className="block text-[12px] font-semibold text-on-surface dark:text-slate-200 mb-1"
          >
            Nome da atividade
          </label>
          <input
            id="act-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Treino de Vôlei"
            className="w-full rounded-lg border border-outline-variant/50 dark:border-white/15 bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white px-3 py-2 text-[14px] focus:border-primary dark:focus:border-midas-amber focus:outline-none"
          />
        </div>

        {/* Category Pills */}
        <div>
          <label className="block text-[12px] font-semibold text-on-surface dark:text-slate-200 mb-2">
            Categoria
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition ${
                    active
                      ? 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                      : 'bg-surface-container-low dark:bg-midas-elevated text-on-surface-variant dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Date / Start / End */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div>
            <label
              htmlFor="act-date"
              className="block text-[12px] font-semibold text-on-surface dark:text-slate-200 mb-1"
            >
              Data
            </label>
            <input
              id="act-date"
              type="date"
              value={date}
              onChange={(e) => handleDateChange(e.target.value)}
              className="w-full rounded-lg border border-outline-variant/50 dark:border-white/15 bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white text-[13px] px-3 py-2"
            />
          </div>
          <div>
            <label
              htmlFor="act-start"
              className="block text-[12px] font-semibold text-on-surface dark:text-slate-200 mb-1"
            >
              Início
            </label>
            <input
              id="act-start"
              type="time"
              required
              value={startTime}
              onChange={(e) => {
                setStartTime(e.target.value);
                if (timeError) setTimeError('');
              }}
              className="w-full rounded-lg border border-outline-variant/50 dark:border-white/15 bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white text-[13px] px-3 py-2"
            />
          </div>
          <div>
            <label
              htmlFor="act-end"
              className="block text-[12px] font-semibold text-on-surface dark:text-slate-200 mb-1"
            >
              Fim
            </label>
            <input
              id="act-end"
              type="time"
              required
              value={endTime}
              onChange={(e) => {
                setEndTime(e.target.value);
                if (timeError) setTimeError('');
              }}
              className="w-full rounded-lg border border-outline-variant/50 dark:border-white/15 bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white text-[13px] px-3 py-2"
            />
          </div>
        </div>

        {timeError && (
          <p role="alert" className="text-xs font-medium text-error dark:text-red-400">
            {timeError}
          </p>
        )}

        {/* Repetir semanalmente + Weekday circles */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <label
              htmlFor="act-repeat"
              className="text-[12px] font-semibold text-on-surface dark:text-slate-200 cursor-pointer"
            >
              Repetir semanalmente
            </label>
            <input
              id="act-repeat"
              type="checkbox"
              checked={repeatWeekly}
              onChange={(e) => handleRepeatToggle(e.target.checked)}
              className="rounded accent-primary dark:accent-midas-amber w-4 h-4"
            />
          </div>
          <div className="flex justify-between gap-1">
            {WEEKDAYS.map((label, idx) => {
              const selected = weekdays.includes(idx);
              return (
                <button
                  key={`${label}-${idx}`}
                  type="button"
                  onClick={() => toggleWeekday(idx)}
                  aria-pressed={selected}
                  className={`w-9 h-9 rounded-full text-[11px] font-medium transition ${
                    selected
                      ? 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                      : 'bg-surface-container-low dark:bg-midas-elevated text-on-surface-variant dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visibility Radio Cards */}
        <div className="space-y-2">
          <label className="block text-[12px] font-semibold text-on-surface dark:text-slate-200">
            Visibilidade
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label
              className={`cursor-pointer rounded-xl border p-3 flex items-start gap-2 transition ${
                visibility === 'Pública'
                  ? 'border-primary dark:border-midas-amber bg-primary-fixed/20 dark:bg-midas-amber/10'
                  : 'border-outline-variant/40 dark:border-white/10 bg-surface-container-low dark:bg-midas-elevated'
              }`}
            >
              <input
                type="radio"
                name="act-vis-radio"
                value="Pública"
                checked={visibility === 'Pública'}
                onChange={() => setVisibility('Pública')}
                className="mt-0.5 accent-primary dark:accent-midas-amber"
              />
              <div>
                <p className="text-[12px] font-semibold text-on-surface dark:text-white">
                  Pública
                </p>
                <p className="text-xs text-on-surface-variant dark:text-slate-400">
                  Visível no perfil
                </p>
              </div>
            </label>
            <label
              className={`cursor-pointer rounded-xl border p-3 flex items-start gap-2 transition ${
                visibility === 'Privada'
                  ? 'border-primary dark:border-midas-amber bg-primary-fixed/20 dark:bg-midas-amber/10'
                  : 'border-outline-variant/40 dark:border-white/10 bg-surface-container-low dark:bg-midas-elevated'
              }`}
            >
              <input
                type="radio"
                name="act-vis-radio"
                value="Privada"
                checked={visibility === 'Privada'}
                onChange={() => setVisibility('Privada')}
                className="mt-0.5 accent-primary dark:accent-midas-amber"
              />
              <div>
                <p className="text-[12px] font-semibold text-on-surface dark:text-white">
                  Privada
                </p>
                <p className="text-xs text-on-surface-variant dark:text-slate-400">Só você vê</p>
              </div>
            </label>
          </div>
        </div>

        <div className="pt-2 flex gap-2">
          <button
            type="submit"
            className="flex-1 min-h-[44px] rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[14px] font-semibold hover:opacity-90 active:scale-95 transition"
          >
            Salvar na Rotina
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-5 min-h-[44px] rounded-full bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white text-[14px] font-semibold hover:bg-surface-container transition"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
