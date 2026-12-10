import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { AppProvider } from './context/AppContext';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { EventsPage } from './pages/EventsPage';
import { FeedPage } from './pages/FeedPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { RoutineFormPage } from './pages/RoutineFormPage';
import { RoutinePage } from './pages/RoutinePage';
import { SportsPage } from './pages/SportsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/eventos" element={<EventsPage />} />
            <Route path="/eventos/:id" element={<EventDetailsPage />} />
            <Route path="/esportes" element={<SportsPage />} />
            <Route path="/feed" element={<FeedPage />} />
            <Route path="/perfil" element={<ProfilePage />} />
            <Route path="/rotina" element={<RoutinePage />} />
            <Route path="/rotina/nova" element={<RoutineFormPage />} />
            <Route path="/rotina/editar/:id" element={<RoutineFormPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
