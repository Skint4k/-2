import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import Login from './pages/Login';
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import Library from './pages/Library';
import PlaylistDetail from './pages/PlaylistDetail';
import Live from './pages/Live';
import Chats from './pages/Chats';
import Profile from './pages/Profile';
import Logo from './components/Logo';
import { useAuth } from './store/auth';

function Splash() {
  return (
    <div className="noise-bg flex h-full w-full flex-col items-center justify-center gap-6 text-cream">
      <div className="animate-pulse">
        <Logo size={72} />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">WarmWave</p>
    </div>
  );
}

function RequireAuth({ children }: { children: JSX.Element }) {
  const currentUserId = useAuth((s) => s.currentUserId);
  const hydrated = useAuth((s) => s.hydrated);
  const location = useLocation();
  if (!hydrated) return <Splash />;
  if (!currentUserId) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/library" element={<Library />} />
        <Route path="/playlist/:id" element={<PlaylistDetail />} />
        <Route path="/live" element={<Live />} />
        <Route path="/chats" element={<Chats />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
