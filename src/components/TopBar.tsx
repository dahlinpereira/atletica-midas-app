import { ArrowLeft, Bell, Calendar } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Início', key: 'inicio' },
  { to: '/eventos', label: 'Eventos', key: 'eventos' },
  { to: '/esportes', label: 'Esportes', key: 'esportes' },
  { to: '/feed', label: 'Feed', key: 'feed' },
  { to: '/perfil', label: 'Perfil', key: 'perfil' },
];

function getHeaderTitle(pathname: string): string {
  if (pathname === '/') return 'Atlética';
  if (pathname === '/eventos') return 'Eventos';
  if (pathname.startsWith('/eventos/')) return 'Detalhes do Evento';
  if (pathname === '/esportes') return 'Esportes';
  if (pathname === '/feed') return 'Feed';
  if (pathname === '/perfil') return 'Perfil';
  if (pathname === '/rotina') return 'Minha Rotina';
  if (pathname.startsWith('/rotina/')) return 'Atividade';
  return 'Atlética';
}

function getActiveTabKey(pathname: string): string {
  if (pathname === '/') return 'inicio';
  if (pathname.startsWith('/eventos')) return 'eventos';
  if (pathname.startsWith('/esportes')) return 'esportes';
  if (pathname.startsWith('/feed')) return 'feed';
  if (pathname.startsWith('/perfil') || pathname.startsWith('/rotina')) return 'perfil';
  return 'inicio';
}

export function TopBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { unreadCount, setNotificationsOpen } = useApp();

  const isSecondary =
    pathname.startsWith('/eventos/') ||
    pathname === '/rotina' ||
    pathname.startsWith('/rotina/');

  const activeTab = getActiveTabKey(pathname);
  const title = getHeaderTitle(pathname);

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/85 dark:bg-midas-bg/90 backdrop-blur-md shadow-sm dark:shadow-none dark:border-b dark:border-white/10">
      <div className="flex justify-between items-center w-full px-5 h-14 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 min-w-0">
          {isSecondary ? (
            <button
              type="button"
              aria-label="Voltar"
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-slate-300 hover:bg-surface-container dark:hover:bg-midas-elevated active:scale-95 transition-all duration-200 shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Calendário"
              onClick={() => navigate('/rotina')}
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-slate-300 hover:bg-surface-container dark:hover:bg-midas-elevated active:scale-95 transition-all duration-200 shrink-0"
            >
              <Calendar className="w-5 h-5" />
            </button>
          )}
          <Link
            to="/"
            aria-label="Ir para o início — Atlética Midas"
            className="flex items-center gap-2 min-w-0 rounded-full focus-visible:outline-2 focus-visible:outline-primary"
          >
            <img
              src="/assets/aistudio/MIDAS_62baf0cb.png"
              alt="Logo Atlética Midas IFSP GRU"
              className="w-8 h-8 rounded-full object-contain shrink-0 ring-1 ring-outline-variant/30 dark:ring-midas-amber/40 bg-white/90 dark:bg-midas-elevated"
            />
            <span className="text-[18px] leading-[24px] tracking-[-0.01em] font-bold text-on-surface dark:text-white whitespace-nowrap truncate">
              {title}
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-4" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`px-4 py-1.5 rounded-full text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-container dark:bg-midas-amber text-on-primary-container dark:text-midas-bg'
                    : 'text-on-surface-variant dark:text-slate-300 hover:bg-surface-container dark:hover:bg-midas-elevated'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label="Notificações"
            onClick={() => setNotificationsOpen(true)}
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-slate-300 hover:bg-surface-container dark:hover:bg-midas-elevated active:scale-95 transition-all duration-200"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span
                aria-label={`${unreadCount} notificações não lidas`}
                className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary-container dark:bg-midas-amber"
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
