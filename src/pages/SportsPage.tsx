import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ModalityIcon } from '../components/ModalityIcon';
import { useApp } from '../context/AppContext';
import { INITIAL_STANDINGS } from '../data/initialData';
import { SportsTab } from '../types';

const TABS: { id: SportsTab; label: string }[] = [
  { id: 'partidas', label: 'Partidas' },
  { id: 'modalidades', label: 'Modalidades' },
  { id: 'tabelas', label: 'Tabelas' },
];

export function SportsPage() {
  const navigate = useNavigate();
  const {
    events,
    matches,
    openTrainings,
    modalities,
    toggleModalityInterest,
    toggleMatchCheer,
    toggleOpenTraining,
    setActiveMatchSheet,
  } = useApp();

  const [activeTab, setActiveTab] = useState<SportsTab>('partidas');

  return (
    <div className="space-y-6 animate-screen-in">
      <div>
        <h1 className="text-[24px] leading-[32px] font-bold text-on-surface dark:text-white">
          Esportes &amp; Modalidades
        </h1>
        <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
          Acompanhe partidas, tabelas e inscreva-se
        </p>
      </div>

      {/* Segmented Control */}
      <div className="inline-flex p-1 rounded-xl bg-surface-container dark:bg-midas-card border border-outline-variant/20 dark:border-white/10 w-full sm:w-auto">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 sm:flex-none px-5 py-2 rounded-lg text-[14px] font-semibold transition-all ${
                isActive
                  ? 'bg-surface-container-lowest dark:bg-midas-amber text-on-surface dark:text-midas-bg shadow-sm'
                  : 'text-on-surface-variant dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'partidas' && (
        <div className="space-y-6">
          {/* Desafio Coletivo Banner */}
          <div className="bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider opacity-90">
                Desafio Coletivo
              </p>
              <h2 className="text-[16px] font-semibold">Participe de 2 treinos esta semana</h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/20 dark:bg-black/20 text-[12px] font-semibold shrink-0 tabular-nums">
              +40 pts de participação
            </span>
          </div>

          {/* Próximas Partidas & Resultados */}
          <div className="space-y-2">
            <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
              Próximas Partidas &amp; Resultados
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matches.map((match) => (
                <div
                  key={match.id}
                  className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span
                      className={`text-[11px] font-medium ${
                        match.isLiveOrUpcoming
                          ? 'text-primary dark:text-midas-amber'
                          : 'text-on-surface-variant dark:text-slate-400'
                      }`}
                    >
                      {match.statusLabel}
                    </span>
                    {match.isLiveOrUpcoming ? (
                      <button
                        type="button"
                        onClick={() => toggleMatchCheer(match.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
                          match.joined
                            ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                            : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                        }`}
                      >
                        {match.joined ? 'Confirmado ✓' : 'Confirmar'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveMatchSheet(match)}
                        className="text-[12px] text-primary dark:text-midas-amber font-semibold hover:underline"
                      >
                        Súmula
                      </button>
                    )}
                  </div>
                  <h3 className="text-[16px] font-semibold text-on-surface dark:text-white">
                    {match.title}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
                    {match.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Treinos e Atividades Abertas */}
          <div className="space-y-2">
            <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
              Treinos e Atividades Abertas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {openTrainings.map((item) => {
                const linkedEvent = item.eventId
                  ? events.find((e) => e.id === item.eventId)
                  : undefined;
                return (
                  <div
                    key={item.id}
                    className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 flex items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-[16px] font-semibold text-on-surface dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                    {item.eventId ? (
                      <button
                        type="button"
                        onClick={() => navigate(`/eventos/${item.eventId}`)}
                        className={`px-4 py-2 rounded-full text-[12px] font-semibold shrink-0 transition ${
                          linkedEvent?.joined
                            ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                            : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                        }`}
                      >
                        {linkedEvent?.joined ? 'Confirmado ✓' : 'Ver'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleOpenTraining(item.id)}
                        className={`px-4 py-2 rounded-full text-[12px] font-semibold shrink-0 transition ${
                          item.joined
                            ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                            : 'bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white'
                        }`}
                      >
                        {item.joined ? 'Confirmado ✓' : 'Participar'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'modalidades' && (
        <div className="space-y-2">
          <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
            Modalidades Disponíveis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modalities.map((m) => (
              <div
                key={m.id}
                className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed/40 dark:bg-midas-amber/20 flex items-center justify-center text-primary dark:text-midas-amber shrink-0">
                    <ModalityIcon icon={m.icon} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[16px] font-semibold text-on-surface dark:text-white">
                        {m.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-surface-container dark:bg-midas-elevated text-[11px] text-on-surface-variant dark:text-slate-300">
                        {m.level}
                      </span>
                    </div>
                    <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
                      {m.schedule}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleModalityInterest(m.id)}
                  className={`px-4 py-2 rounded-full text-[12px] font-semibold shrink-0 active:scale-95 transition ${
                    m.interested
                      ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                      : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                  }`}
                >
                  {m.interested ? 'Interesse registrado ✓' : 'Tenho interesse'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'tabelas' && (
        <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl overflow-hidden border border-outline-variant/25 dark:border-white/10">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-surface-container-low dark:bg-midas-elevated text-on-surface-variant dark:text-slate-300 text-[12px] font-semibold">
              <tr>
                <th className="p-3">Curso</th>
                <th className="p-3">J</th>
                <th className="p-3">V</th>
                <th className="p-3">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container dark:divide-white/10 text-on-surface dark:text-slate-200 tabular-nums">
              {INITIAL_STANDINGS.map((row) => (
                <tr key={row.course}>
                  <td className="p-3 font-medium">
                    {row.rank}. {row.course}
                  </td>
                  <td className="p-3">{row.played}</td>
                  <td className="p-3">{row.wins}</td>
                  <td
                    className={`p-3 font-bold ${
                      row.rank === 1 ? 'text-primary dark:text-midas-amber' : ''
                    }`}
                  >
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
