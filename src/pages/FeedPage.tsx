import { Heart, MessageCircle, Plus, Share2, X } from 'lucide-react';
import { useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';

export function FeedPage() {
  const {
    posts,
    togglePostLike,
    votePoll,
    toggleInviteJoin,
    setActiveCommentPostId,
    shareLink,
    createPost,
  } = useApp();

  const [composerOpen, setComposerOpen] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [draftBadge, setDraftBadge] = useState('Convite Aberto');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) return;
    createPost(trimmed, draftBadge);
    setDraftText('');
    setComposerOpen(false);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-screen-in">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-[32px] font-bold text-on-surface dark:text-white">
            Feed Comunitário
          </h1>
          <p className="text-[13px] text-on-surface-variant dark:text-slate-400">
            Enquetes, resultados e convites abertos
          </p>
        </div>
        <button
          type="button"
          onClick={() => setComposerOpen((prev) => !prev)}
          className="min-h-[40px] px-4 py-2 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition whitespace-nowrap shrink-0"
        >
          {composerOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {composerOpen ? 'Fechar' : 'Publicar'}
        </button>
      </div>

      {composerOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 shadow-sm border border-outline-variant/25 dark:border-white/10 space-y-3"
        >
          <div className="flex flex-wrap gap-2">
            {['Convite Aberto', 'Treino', 'Xadrez', 'Corrida'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setDraftBadge(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  draftBadge === tag
                    ? 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                    : 'bg-surface-container-low dark:bg-midas-elevated text-on-surface-variant dark:text-slate-300'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <textarea
            rows={2}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Convide a galera para um treino ou compartilhe um resultado..."
            required
            className="w-full rounded-xl border border-outline-variant/40 dark:border-white/15 bg-surface-container-low dark:bg-midas-elevated text-sm text-on-surface dark:text-white p-3 focus:outline-none focus:border-primary dark:focus:border-midas-amber"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-xs font-semibold"
            >
              Publicar no feed
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {posts.map((p) => {
          const total = p.poll ? p.poll.options.reduce((acc, o) => acc + o.votes, 0) : 0;

          return (
            <article
              key={p.id}
              className="bg-surface-container-lowest dark:bg-midas-card rounded-xl p-4 shadow-sm border border-outline-variant/25 dark:border-white/10 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  {p.author === 'Atlética Oficial' && (
                    <img
                      src="/assets/aistudio/MIDAS_62baf0cb.png"
                      alt="Atlética Oficial"
                      className="w-9 h-9 rounded-full object-contain shrink-0 ring-1 ring-outline-variant/30 dark:ring-midas-amber/40 bg-white/90 dark:bg-midas-elevated"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-on-surface dark:text-white truncate">
                      {p.author}
                    </p>
                    <p className="text-[11px] font-medium text-on-surface-variant dark:text-slate-400">
                      {p.time}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber text-[11px] font-medium shrink-0">
                  {p.badge}
                </span>
              </div>

              <p className="text-[14px] text-on-surface dark:text-slate-200">{p.text}</p>

              {p.image && (
                <SmartImage
                  src={p.image}
                  alt={`Post de ${p.author}`}
                  className="w-full h-48 object-cover rounded-lg"
                />
              )}

              {p.poll && (
                <div className="space-y-2 pt-2">
                  {p.poll.options.map((o) => {
                    const pct = total > 0 ? Math.round((o.votes / total) * 100) : 0;
                    const selected = p.poll?.votedOption === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => votePoll(p.id, o.id)}
                        className={`w-full text-left relative overflow-hidden rounded-lg border p-2.5 ${
                          selected
                            ? 'border-primary dark:border-midas-amber'
                            : 'border-outline-variant/40 dark:border-white/10'
                        }`}
                      >
                        <div
                          className="absolute inset-y-0 left-0 bg-primary-fixed/40 dark:bg-midas-amber/20 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                        <div className="relative flex justify-between text-[12px] font-semibold text-on-surface dark:text-white">
                          <span>
                            {o.label} {selected ? '✓' : ''}
                          </span>
                          <span className="tabular-nums">{pct}%</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {p.runStats && (
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-surface-container-low dark:bg-midas-elevated text-center tabular-nums">
                  <div>
                    <p className="text-[11px] text-on-surface-variant dark:text-slate-400">
                      Distância
                    </p>
                    <p className="text-[16px] font-semibold text-on-surface dark:text-white">
                      {p.runStats.distance}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-on-surface-variant dark:text-slate-400">
                      Tempo
                    </p>
                    <p className="text-[16px] font-semibold text-on-surface dark:text-white">
                      {p.runStats.time}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-on-surface-variant dark:text-slate-400">
                      Ritmo
                    </p>
                    <p className="text-[16px] font-semibold text-primary dark:text-midas-amber">
                      {p.runStats.pace}
                    </p>
                  </div>
                </div>
              )}

              {typeof p.inviteJoined === 'boolean' && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => toggleInviteJoin(p.id)}
                    className={`px-4 py-2 rounded-full text-[12px] font-semibold transition ${
                      p.inviteJoined
                        ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                        : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
                    }`}
                  >
                    {p.inviteJoined ? 'Confirmado ✓' : 'Participar'}
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-surface-container dark:border-white/10">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => togglePostLike(p.id)}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] ${
                      p.liked
                        ? 'text-tertiary dark:text-midas-amber'
                        : 'text-on-surface-variant dark:text-slate-400'
                    }`}
                  >
                    <Heart
                      className="w-[18px] h-[18px]"
                      fill={p.liked ? 'currentColor' : 'none'}
                    />
                    <span className="text-[12px] font-semibold tabular-nums">{p.likes}</span>
                  </button>

                  {p.isOfficialEvent && (
                    <button
                      type="button"
                      onClick={() => setActiveCommentPostId(p.id)}
                      className="inline-flex items-center gap-1.5 text-on-surface-variant dark:text-slate-400 hover:text-on-surface dark:hover:text-white min-h-[40px]"
                    >
                      <MessageCircle className="w-[18px] h-[18px]" />
                      <span className="text-[12px] font-semibold tabular-nums">
                        Comentar ({p.comments?.length || 0})
                      </span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Compartilhar publicação"
                  onClick={() => shareLink(`https://midas.ifsp.edu.br/feed/${p.id}`)}
                  className="text-on-surface-variant dark:text-slate-400 min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                  <Share2 className="w-[18px] h-[18px]" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
