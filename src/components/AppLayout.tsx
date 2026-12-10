import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { GlobalModalsAndToast } from './Modals';
import { TopBar } from './TopBar';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-surface dark:bg-midas-bg text-on-surface dark:text-slate-100 text-[14px] leading-[20px] antialiased pb-24 md:pb-12 transition-colors duration-200">
      <TopBar />
      <main className="max-w-7xl mx-auto px-5 pt-4">
        <Outlet />
      </main>
      <BottomNav />
      <GlobalModalsAndToast />
    </div>
  );
}
