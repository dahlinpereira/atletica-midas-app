import { ArrowLeft, Calendar, Copy, MapPin, Send, Share2, Star } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/initialData';

export function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, toggleEventAttendance, shareLink, showToast, setActiveMapEvent } = useApp();

  const ev = id ? events.find((e) => e.id === id) : events[0];

  if (!ev) {
    return (
      <div className="max-w-xl mx-auto bg-surface-container-lowest dark:bg-midas-card rounded-2xl p-8 text-center border border-outline-variant/25 dark:border-white/10 space-y-4 animate-screen-in">
        <h1 className="text-[20px] font-bold text-on-surface dark:text-white">
          Evento não encontrado
        </h1>
        <p className="text-[14px] text-on-surface-variant dark:text-slate-400">
          O evento selecionado não está disponível ou foi removido.
        </p>
        <button
          type="button"
          onClick={() => navigate('/eventos')}
          className="px-5 py-2.5 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[13px] font-semibold"
        >
          Voltar para Eventos
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-24 animate-screen-in">
      <div className="bg-surface-container-lowest dark:bg-midas-card rounded-2xl overflow-hidden shadow-sm border border-outline-variant/25 dark:border-white/10">
        {/* Full-bleed Hero Image */}
        <div className="relative h-56 sm:h-72 w-full">
          <SmartImage src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
            <button
              type="button"
              aria-label="Voltar"
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Compartilhar evento"
              onClick={() => shareLink(`https://midas.ifsp.edu.br/evento/${ev.id}`)}
              className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
          <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg text-[12px] font-semibold">
            {ev.category}
          </span>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h1 className="text-[24px] leading-[32px] font-bold text-on-surface dark:text-white">
              {ev.title}
            </h1>
          </div>

          {/* Date/Time & Location Card */}
          <div className="p-4 rounded-xl bg-surface-container-low dark:bg-midas-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[14px] font-semibold text-primary dark:text-midas-amber flex items-center gap-1.5">
                <Calendar className="w-[17px] h-[17px]" />
                {ev.date}
              </p>
              <p className="text-[13px] text-on-surface-variant dark:text-slate-300 flex items-center gap-1.5">
                <MapPin className="w-[17px] h-[17px]" />
                {ev.location}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveMapEvent(ev)}
              className="px-4 py-2 rounded-full bg-surface-container-lowest dark:bg-midas-card border border-outline-variant/40 dark:border-white/10 text-[12px] font-semibold text-on-surface dark:text-white shrink-0"
            >
              Ver no mapa
            </button>
          </div>

          {/* Inline Share Bar */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shareLink(`https://midas.ifsp.edu.br/evento/${ev.id}`)}
              className="flex-1 py-2.5 rounded-xl bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white text-[12px] font-semibold inline-flex items-center justify-center gap-2"
            >
              <Copy className="w-[16px] h-[16px]" /> Copiar link
            </button>
            <button
              type="button"
              onClick={() => showToast('Compartilhado externamente ✓')}
              className="px-4 py-2.5 rounded-xl bg-surface-container-low dark:bg-midas-elevated text-on-surface dark:text-white text-[12px] font-semibold inline-flex items-center justify-center gap-2"
            >
              <Send className="w-[16px] h-[16px]" /> Enviar
            </button>
          </div>

          {/* Sobre o evento */}
          <div className="space-y-1.5">
            <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
              Sobre o evento
            </h2>
            <p className="text-[14px] text-on-surface-variant dark:text-slate-300 leading-relaxed">
              {ev.description}
            </p>
          </div>

          {/* Programação Vertical Timeline */}
          <div className="space-y-3">
            <h2 className="text-[18px] font-semibold text-on-surface dark:text-white">
              Programação
            </h2>
            <div className="space-y-3 border-l-2 border-primary/30 dark:border-midas-amber/40 pl-4 ml-2">
              {ev.schedule.map((step, idx) => (
                <div key={`${step.time}-${idx}`}>
                  <p className="text-[12px] font-semibold text-primary dark:text-midas-amber tabular-nums">
                    {step.time}
                  </p>
                  <p className="text-[14px] text-on-surface dark:text-white">{step.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Participantes */}
          <div className="space-y-3">
            <h2 className="text-[18px] font-semibold text-on-surface dark:text-white tabular-nums">
              Participantes ({ev.participants})
            </h2>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <SmartImage
                  src={IMAGES.participant1}
                  alt="P1"
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-white dark:ring-midas-card"
                />
                <SmartImage
                  src={IMAGES.participant2}
                  alt="P2"
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-white dark:ring-midas-card"
                />
                <SmartImage
                  src={IMAGES.participant3}
                  alt="P3"
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-white dark:ring-midas-card"
                />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-surface-container dark:bg-midas-elevated text-[12px] font-semibold text-on-surface dark:text-white tabular-nums">
                +{Math.max(1, ev.participants - 3)}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-secondary-container/50 dark:bg-midas-amber/15 text-on-secondary-container dark:text-midas-amber text-[13px]">
              Vai sozinho(a)? Sem problemas! A maioria vai para conhecer gente nova.
            </div>
          </div>

          {/* +pts Banner */}
          <div className="p-3.5 rounded-xl bg-primary-fixed/40 dark:bg-midas-amber/20 flex items-center gap-3 text-on-primary-fixed dark:text-midas-amber">
            <Star className="w-5 h-5 shrink-0" />
            <span className="text-[14px] font-semibold tabular-nums">
              +{ev.points} pts de participação ao confirmar presença
            </span>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 dark:bg-midas-card/95 backdrop-blur-md border-t border-outline-variant/25 dark:border-white/10 p-3 px-5">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-on-surface-variant dark:text-slate-400">Valor</p>
            <p className="text-[16px] font-semibold text-on-surface dark:text-white">
              Inscrição gratuita
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleEventAttendance(ev.id)}
            className={`px-6 min-h-[44px] rounded-full text-[14px] font-semibold active:scale-95 transition ${
              ev.joined
                ? 'bg-secondary-container dark:bg-midas-amber/20 text-on-secondary-container dark:text-midas-amber'
                : 'bg-primary-container dark:bg-midas-amber text-on-primary dark:text-midas-bg'
            }`}
          >
            {ev.joined ? 'Presença confirmada ✓' : 'Confirmar presença'}
          </button>
        </div>
      </div>
    </div>
  );
}
