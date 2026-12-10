import { CalendarDays, Home, Rss, Trophy, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const BOTTOM_ITEMS = [
  { to: '/', label: 'Início', key: 'inicio', Icon: Home },
  { to: '/eventos', label: 'Eventos', key: 'eventos', Icon: CalendarDays },
  { to: '/esportes', label: 'Esportes', key: 'esportes', Icon: Trophy },
  { to: '/feed', label: 'Feed', key: 'feed', Icon: Rss },
  { to: '/perfil', label: 'Perfil', key: 'perfil', Icon: User },
];

function getActiveTabKey(pathname: string): string {
  if (pathname === '/') return 'inicio';
  if (pathname.startsWith('/eventos')) return 'eventos';
  if (pathname.startsWith('/esportes')) return 'esportes';
  if (pathname.startsWith('/feed')) return 'feed';
  if (pathname.startsWith('/perfil') || pathname.startsWith('/rotina')) return 'perfil';
  return 'inicio';
}

export function BottomNav() {
  const { pathname } = useLocation();
  const activeTab = getActiveTabKey(pathname);

  return (
    <nav
      aria-label="Navegação inferior"
      className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-1 bg-surface/90 dark:bg-midas-card/95 backdrop-blur-md rounded-t-xl shadow-lg dark:border-t dark:border-white/10"
    >
      {BOTTOM_ITEMS.map(({ to, label, key, Icon }) => {
        const isActive = activeTab === key;
        return (
          <Link
            key={key}
            to={to}
            className={`flex flex-col items-center justify-center rounded-full px-3 py-1.5 min-h-[44px] active:scale-95 transition-all duration-200 ${
              isActive
                ? 'bg-primary-container dark:bg-midas-amber text-on-primary-container dark:text-midas-bg'
                : 'text-on-surface-variant dark:text-slate-400'
            }`}
          >
            <Icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.4 : 2} />
            <span className="text-[11px] leading-[14px] font-medium mt-0.5 whitespace-nowrap">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
