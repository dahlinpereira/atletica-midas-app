import { CheckCircle2, MapPin, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FINANCIAL_REPORT } from '../data/initialData';

export function GlobalModalsAndToast() {
  const {
    activeCommentPost,
    setActiveCommentPostId,
    addComment,
    notificationsOpen,
    setNotificationsOpen,
    notifications,
    markNotificationsRead,
    financialModalOpen,
    setFinancialModalOpen,
    activeMatchSheet,
    setActiveMatchSheet,
    activeMapEvent,
    setActiveMapEvent,
    toast,
    showToast,
  } = useApp();

  const [commentText, setCommentText] = useState('');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCommentPost) return;
    const trimmed = commentText.trim();
    if (!trimmed) return;
    addComment(activeCommentPost.id, trimmed);
    setCommentText('');
  };

  return (
    <>
      {/* Modal de Comentários */}
      {activeCommentPost && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveCommentPostId(null)}
        >
          <div
            className="bg-surface-container-lowest dark:bg-midas-card w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 space-y-4 shadow-xl border border-outline-variant/20 dark:border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] leading-[24px] font-semibold text-on-surface dark:text-white">
                Comentários Oficiais
              </h3>
              <button
                type="button"
                aria-label="Fechar comentários"
                onClick={() => setActiveCommentPostId(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container dark:hover:bg-midas-elevated text-on-surface-variant dark:text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {(activeCommentPost.comments || []).map((c) => (
                <div
                  key={c.id}
                  className="p-2.5 rounded-lg bg-surface-container-low dark:bg-midas-elevated"
                >
                  <p className="text-[12px] font-semibold text-on-surface dark:text-white">
                    {c.user}
                  </p>
                  <p className="text-[13px] text-on-surface-variant dark:text-slate-300">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>

            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <input
                type="text"
                required
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Escreva um comentário..."
                className="flex-1 rounded-full border border-outline-variant/50 dark:border-white/15 bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white px-4 py-2 text-[13px] focus:outline-none focus:border-primary dark:focus:border-midas-amber"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[12px] font-semibold"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Notificações */}
      {notificationsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-end p-4"
          onClick={() => setNotificationsOpen(false)}
        >
          <div
            className="bg-surface-container-lowest dark:bg-midas-card w-full max-w-sm rounded-2xl p-4 space-y-4 shadow-xl border border-outline-variant/20 dark:border-white/10 mt-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] leading-[24px] font-semibold text-on-surface dark:text-white">
                Notificações
              </h3>
              <button
                type="button"
                aria-label="Fechar notificações"
                onClick={() => setNotificationsOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container dark:hover:bg-midas-elevated text-on-surface-variant dark:text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-[13px]">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3 rounded-xl ${
                    n.unread
                      ? 'bg-primary-fixed/20 dark:bg-midas-amber/10 border border-primary/20 dark:border-midas-amber/25'
                      : 'bg-surface-container-low dark:bg-midas-elevated'
                  }`}
                >
                  <p className="text-[12px] font-semibold text-on-surface dark:text-white">
                    {n.title}
                  </p>
                  <p className="text-on-surface-variant dark:text-slate-400 text-xs mt-0.5">
                    {n.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={markNotificationsRead}
              className="w-full py-2.5 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[12px] font-semibold"
            >
              Marcar todas como lidas
            </button>
          </div>
        </div>
      )}

      {/* Modal de Transparência Financeira */}
      {financialModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setFinancialModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest dark:bg-midas-card w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 space-y-4 shadow-xl border border-outline-variant/20 dark:border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/assets/aistudio/MIDAS_62baf0cb.png"
                  alt="Atlética Midas IFSP GRU"
                  className="w-9 h-9 rounded-full object-contain shrink-0 ring-1 ring-outline-variant/30 dark:ring-midas-amber/40 bg-white/90 dark:bg-midas-elevated"
                />
                <div className="min-w-0">
                  <h3 className="text-[18px] font-semibold text-on-surface dark:text-white truncate">
                    Relatório Mensal — {FINANCIAL_REPORT.month}
                  </h3>
                  <p className="text-xs text-on-surface-variant dark:text-slate-400">
                    Prestação de contas da Atlética
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Fechar relatório"
                onClick={() => setFinancialModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container dark:hover:bg-midas-elevated"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="p-2.5 rounded-xl bg-surface-container-low dark:bg-midas-elevated">
                <p className="text-[11px] text-on-surface-variant dark:text-slate-400">Entradas</p>
                <p className="text-sm font-bold text-primary dark:text-emerald-400">
                  R$ {FINANCIAL_REPORT.income}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-surface-container-low dark:bg-midas-elevated">
                <p className="text-[11px] text-on-surface-variant dark:text-slate-400">Saídas</p>
                <p className="text-sm font-bold text-on-surface dark:text-white">
                  R$ {FINANCIAL_REPORT.expenses}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary-container/60 dark:bg-midas-amber/20">
                <p className="text-[11px] text-on-secondary-container dark:text-midas-amber">
                  Saldo
                </p>
                <p className="text-sm font-bold text-on-secondary-container dark:text-midas-amber">
                  + R$ {FINANCIAL_REPORT.balance}
                </p>
              </div>
            </div>

            <div className="divide-y divide-surface-container dark:divide-white/10 text-[13px]">
              {FINANCIAL_REPORT.entries.map((item) => (
                <div key={item.label} className="py-2.5 flex items-center justify-between gap-2">
                  <span className="text-on-surface dark:text-slate-200">{item.label}</span>
                  <span
                    className={`font-semibold tabular-nums whitespace-nowrap ${
                      item.type === 'in'
                        ? 'text-primary dark:text-emerald-400'
                        : 'text-on-surface-variant dark:text-slate-300'
                    }`}
                  >
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Súmula da Partida */}
      {activeMatchSheet && activeMatchSheet.summary && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveMatchSheet(null)}
        >
          <div
            className="bg-surface-container-lowest dark:bg-midas-card w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 space-y-4 shadow-xl border border-outline-variant/20 dark:border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-primary dark:text-midas-amber">
                  SÚMULA OFICIAL
                </p>
                <h3 className="text-[18px] font-semibold text-on-surface dark:text-white">
                  {activeMatchSheet.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Fechar súmula"
                onClick={() => setActiveMatchSheet(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container dark:hover:bg-midas-elevated"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-on-surface-variant dark:text-slate-400">
              {activeMatchSheet.summary.venue}
            </p>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-on-surface dark:text-white">
                Gols da Partida
              </p>
              <ul className="space-y-1.5 text-[13px] text-on-surface-variant dark:text-slate-300">
                {activeMatchSheet.summary.scorers.map((s) => (
                  <li
                    key={s}
                    className="px-3 py-2 rounded-lg bg-surface-container-low dark:bg-midas-elevated tabular-nums"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-primary-fixed/40 dark:bg-midas-amber/20 text-on-primary-fixed dark:text-midas-amber text-xs font-semibold">
              Destaque da partida: {activeMatchSheet.summary.mvp}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Mapa do Campus */}
      {activeMapEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveMapEvent(null)}
        >
          <div
            className="bg-surface-container-lowest dark:bg-midas-card w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 space-y-4 shadow-xl border border-outline-variant/20 dark:border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface dark:text-white">
                Localização no Campus
              </h3>
              <button
                type="button"
                aria-label="Fechar mapa"
                onClick={() => setActiveMapEvent(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container dark:hover:bg-midas-elevated"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl bg-surface-container-low dark:bg-midas-elevated p-5 border border-outline-variant/30 dark:border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-midas-amber">
                <MapPin className="w-5 h-5" />
                <span className="text-sm font-semibold">{activeMapEvent.location}</span>
              </div>
              <p className="text-[13px] text-on-surface-variant dark:text-slate-300">
                Referência: {activeMapEvent.mapZone}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px]">
                <div className="p-2 rounded-lg bg-surface-container-lowest dark:bg-midas-card border border-outline-variant/25 dark:border-white/10">
                  Portaria Principal
                </div>
                <div className="p-2 rounded-lg bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg font-semibold">
                  {activeMapEvent.location}
                </div>
                <div className="p-2 rounded-lg bg-surface-container-lowest dark:bg-midas-card border border-outline-variant/25 dark:border-white/10">
                  Vestiários
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast.visible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-inverse-surface dark:bg-midas-elevated text-inverse-on-surface dark:text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 max-w-sm w-[90%] border border-white/10"
        >
          <CheckCircle2 className="w-5 h-5 text-primary-fixed dark:text-midas-amber shrink-0" />
          <span className="text-[13px] flex-1 truncate">{toast.message}</span>
          {toast.actionText && (
            <button
              type="button"
              onClick={() => {
                if (toast.actionKind === 'share-external') {
                  showToast('Compartilhado externamente ✓');
                }
              }}
              className="text-xs text-primary-fixed dark:text-midas-amber font-semibold underline shrink-0 whitespace-nowrap"
            >
              {toast.actionText}
            </button>
          )}
        </div>
      )}
    </>
  );
}
