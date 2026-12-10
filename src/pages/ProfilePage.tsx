import {
  Award,
  Calendar,
  CalendarCheck2,
  Gift,
  Landmark,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ModalityIcon } from '../components/ModalityIcon';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/initialData';

export function ProfilePage() {
  const navigate = useNavigate();
  const {
    darkMode,
    toggleTheme,
    verificationStep,
    cycleVerification,
    totalPoints,
    monthlyTrainingCount,
    achievements,
    participationHistory,
    modalities,
    routine,
    rewards,
    redeemReward,
    setFinancialModalOpen,
  } = useApp();

  const verificationMeta =
    verificationStep === 0
      ? {
          label: 'Não verificado',
          className:
            'bg-surface-container dark:bg-midas-elevated text-on-surface-variant dark:text-slate-300',
        }
      : verificationStep === 1
        ? {
            label: 'Verificação pendente',
            className:
              'bg-tertiary-fixed dark:bg-amber-500/20 text-on-tertiary-fixed dark:text-amber-300',
          }
        : {
            label: 'Vínculo Verificado ✓',
            className:
              'bg-secondary-container dark:bg-emerald-500/20 text-on-secondary-container dark:text-emerald-300',
          };

  const interestedModalities = modalities.filter((m) => m.interested);
  const publicRoutineActivities = routine.filter((r) => r.visibility === 'Pública');
  const nextGoal = totalPoints >= 500 ? 750 : 500;
  const progressPct = Math.min(100, Math.round((totalPoints / nextGoal) * 100));
  const availableRewardsCount = rewards.filter((r) => !r.redeemed).length;
  const unlockedAchievementsCount = achievements.filter((a) => a.unlocked).length;
  const redeemedRewards = rewards.filter((r) => r.redeemed);

  const renderAchievementIcon = (
    icon: 'award' | 'trophy' | 'users' | 'sparkles',
    unlocked: boolean
  ) => {
    const colorClass = unlocked
      ? 'text-primary dark:text-midas-amber'
      : 'text-on-surface-variant/50 dark:text-slate-500';
    switch (icon) {
      case 'award':
        return <Award className={`w-7 h-7 shrink-0 ${colorClass}`} />;
      case 'trophy':
        return <Trophy className={`w-7 h-7 shrink-0 ${colorClass}`} />;
      case 'users':
        return <Users className={`w-7 h-7 shrink-0 ${colorClass}`} />;
      case 'sparkles':
        return <Sparkles className={`w-7 h-7 shrink-0 ${colorClass}`} />;
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto animate-screen-in">
      {/* Header do Perfil */}
      <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-6 shadow-sm border border-outline-variant/25 dark:border-white/10 flex flex-col sm:flex-row items-center sm:items-start gap-4">
        <SmartImage
          src={IMAGES.lucasAvatar}
          alt="Lucas"
          className="w-20 h-20 rounded-full object-cover ring-4 ring-primary-fixed dark:ring-midas-amber/30 shrink-0"
        />
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h1 className="text-[24px] leading-[32px] font-bold text-on-surface dark:text-white">
              Lucas Ferreira
            </h1>
            <button
              type="button"
              onClick={cycleVerification}
              className={`inline-flex items-center justify-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium cursor-pointer hover:opacity-80 transition self-center sm:self-auto ${verificationMeta.className}`}
            >
              {verificationMeta.label}
            </button>
          </div>
          <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
            Engenharia de Computação • 5º Semestre
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
            <span className="px-2.5 py-1 rounded-full bg-primary-fixed/50 dark:bg-midas-amber/20 text-on-primary-fixed dark:text-midas-amber text-[11px] font-medium">
              Atleta Ativo
            </span>
            <span className="px-2.5 py-1 rounded-full bg-surface-container dark:bg-midas-elevated text-on-surface-variant dark:text-slate-300 text-[11px] font-medium tabular-nums">
              {monthlyTrainingCount} treinos no mês
            </span>
          </div>
          <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2">
            <button
              type="button"
              onClick={cycleVerification}
              className="px-4 py-2 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[12px] font-semibold hover:opacity-90 active:scale-95 transition"
            >
              Solicitar verificação
            </button>
            <button
              type="button"
              onClick={() => navigate('/rotina')}
              className="px-4 py-2 rounded-full bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white border border-outline-variant/40 dark:border-white/10 text-[12px] font-semibold hover:bg-surface-container transition inline-flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4" />
              Minha Rotina e Calendário
            </button>
          </div>
        </div>
      </div>

      {/* Alternância de Tema (Claro / Escuro) */}
      <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 shadow-sm border border-outline-variant/25 dark:border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary-fixed/40 dark:bg-midas-amber/20 flex items-center justify-center text-primary dark:text-midas-amber">
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </div>
          <div>
            <p className="text-[16px] font-semibold text-on-surface dark:text-white">
              Tema Escuro (Midas Pulse)
            </p>
            <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
              {darkMode ? 'Tema Escuro: Midas Athletic Pulse' : 'Tema Claro: Atlética Universitária'}
            </p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={darkMode}
          aria-label="Alternar tema escuro Midas Pulse"
          onClick={toggleTheme}
          className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
            darkMode ? 'bg-midas-amber' : 'bg-surface-container-highest'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              darkMode ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Modalidades de Interesse */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
            Modalidades de Interesse
          </h2>
          <button
            type="button"
            onClick={() => navigate('/esportes')}
            className="text-[12px] font-semibold text-primary dark:text-midas-amber hover:underline"
          >
            Gerenciar
          </button>
        </div>
        {interestedModalities.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {interestedModalities.map((m) => (
              <span
                key={m.id}
                className="px-3.5 py-1.5 rounded-full bg-primary-container/10 dark:bg-midas-amber/20 text-primary dark:text-midas-amber text-[12px] font-semibold inline-flex items-center gap-1.5"
              >
                <ModalityIcon icon={m.icon} className="w-4 h-4" />
                {m.name}
              </span>
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 text-sm text-on-surface-variant dark:text-slate-400">
            Nenhuma modalidade selecionada. Escolha seus esportes na aba Esportes.
          </div>
        )}
      </section>

      {/* Conquistas de Participação */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
            Conquistas de Participação
          </h2>
          <span className="text-[12px] font-semibold text-primary dark:text-midas-amber tabular-nums">
            {totalPoints} pts • {unlockedAchievementsCount} de {achievements.length} desbloqueadas
          </span>
        </div>

        <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 space-y-2">
          <div className="flex justify-between text-[12px] font-semibold">
            <span className="text-on-surface dark:text-white">
              {totalPoints >= 500 ? 'Nível Ouro' : 'Nível Prata'}
            </span>
            <span className="text-on-surface-variant dark:text-slate-400 tabular-nums">
              {progressPct}% → {nextGoal} pts
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-surface-container dark:bg-midas-elevated overflow-hidden">
            <div
              className="h-full rounded-full bg-primary-container dark:bg-midas-amber transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border flex items-center gap-3 transition ${
                ach.unlocked
                  ? 'border-outline-variant/25 dark:border-white/10'
                  : 'border-outline-variant/15 dark:border-white/5 opacity-60'
              }`}
            >
              {renderAchievementIcon(ach.icon, ach.unlocked)}
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-on-surface dark:text-white truncate">
                  {ach.title}
                </p>
                <p className="text-[11px] font-medium text-on-surface-variant dark:text-slate-400 truncate">
                  {ach.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Participações Confirmadas & Histórico */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
            Participações Confirmadas
          </h2>
          <button
            type="button"
            onClick={() => navigate('/eventos')}
            className="text-[12px] font-semibold text-primary dark:text-midas-amber hover:underline"
          >
            Explorar eventos
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {participationHistory.length > 0 ? (
            participationHistory.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.eventId ? navigate(`/eventos/${item.eventId}`) : navigate('/esportes')
                }
                className="text-left bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 flex items-center justify-between gap-3 hover:border-primary/40 dark:hover:border-midas-amber/40 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-primary-fixed/40 dark:bg-midas-amber/20 flex items-center justify-center text-primary dark:text-midas-amber shrink-0">
                    <CalendarCheck2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-on-surface dark:text-white truncate">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-on-surface-variant dark:text-slate-400 truncate">
                      {item.kind} • {item.dateLabel}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber text-[11px] font-semibold shrink-0 tabular-nums">
                  +{item.points} pts
                </span>
              </button>
            ))
          ) : (
            <div className="sm:col-span-2 bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 text-sm text-on-surface-variant dark:text-slate-400">
              Nenhuma participação em eventos confirmada ainda. Confirme presença em um evento para acompanhar aqui.
            </div>
          )}
        </div>
      </section>

      {/* Atividades Públicas na Rotina */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
            Atividades Públicas na Rotina
          </h2>
          <button
            type="button"
            onClick={() => navigate('/rotina')}
            className="text-[12px] font-semibold text-primary dark:text-midas-amber hover:underline"
          >
            Gerenciar
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {publicRoutineActivities.length > 0 ? (
            publicRoutineActivities.map((act) => (
              <div
                key={act.id}
                className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 flex items-center justify-between"
              >
                <div>
                  <p className="text-[16px] font-semibold text-on-surface dark:text-white">
                    {act.name}
                  </p>
                  <p className="text-[13px] text-on-surface-variant dark:text-slate-400 tabular-nums">
                    {act.recurrence} • {act.time}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber text-[11px] font-medium">
                  Pública
                </span>
              </div>
            ))
          ) : (
            <div className="sm:col-span-2 bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 text-sm text-on-surface-variant dark:text-slate-400">
              Nenhuma atividade pública cadastrada na rotina.
            </div>
          )}
        </div>
      </section>

      {/* Transparência & Recompensas */}
      <section className="space-y-4">
        <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
          Transparência &amp; Recompensas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-semibold text-on-surface dark:text-white flex items-center gap-1.5">
                <Landmark className="w-[18px] h-[18px] text-primary dark:text-midas-amber" />
                Transparência Financeira
              </span>
              <span className="px-2 py-0.5 rounded-full bg-secondary-container dark:bg-emerald-500/20 text-on-secondary-container dark:text-emerald-300 text-[11px] font-medium">
                Saldo positivo
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[13px] tabular-nums">
              <div className="p-2.5 rounded-lg bg-surface-container-low dark:bg-midas-elevated">
                <p className="text-on-surface-variant dark:text-slate-400 text-xs">
                  Entradas (Mai)
                </p>
                <p className="text-[16px] font-semibold text-primary dark:text-emerald-400">
                  R$ 2.410
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container-low dark:bg-midas-elevated">
                <p className="text-on-surface-variant dark:text-slate-400 text-xs">Saídas (Mai)</p>
                <p className="text-[16px] font-semibold text-on-surface dark:text-white">
                  R$ 1.850
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFinancialModalOpen(true)}
              className="w-full py-2 rounded-full bg-surface-container-low dark:bg-midas-elevated text-primary dark:text-midas-amber text-[12px] font-semibold hover:opacity-80 transition"
            >
              Ver relatório mensal
            </button>
          </div>

          <div className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 border border-outline-variant/25 dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-semibold text-on-surface dark:text-white flex items-center gap-1.5">
                <Gift className="w-[18px] h-[18px] text-primary dark:text-midas-amber" />
                Recompensas
              </span>
              <span className="px-2 py-0.5 rounded-full bg-primary-fixed/50 dark:bg-midas-amber/20 text-on-primary-fixed dark:text-midas-amber text-[11px] font-medium tabular-nums">
                {availableRewardsCount} disponíveis
              </span>
            </div>
            <div className="space-y-2 text-[13px]">
              {rewards.map((reward) => (
                <div
                  key={reward.id}
                  className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low dark:bg-midas-elevated"
                >
                  <span className="font-medium text-on-surface dark:text-white">
                    {reward.title}
                  </span>
                  {reward.redeemed ? (
                    <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {reward.code} ✓
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => redeemReward(reward.id)}
                      className="text-[11px] text-primary dark:text-midas-amber font-semibold"
                    >
                      Resgatar
                    </button>
                  )}
                </div>
              ))}
              <p className="text-xs text-on-surface-variant dark:text-slate-400 pt-1">
                {redeemedRewards.length > 0
                  ? `Histórico: Camiseta Atlética, ${redeemedRewards.map((r) => r.title).join(', ')}`
                  : 'Histórico: Camiseta Atlética resgatada'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
