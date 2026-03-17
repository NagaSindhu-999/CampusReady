import Sidebar from './Sidebar';
import { useLocation } from 'react-router-dom';

/* ── Unique light-pastel theme per section ─────────────────────────── */
const PAGE_THEMES = {
  '/dashboard': {
    bg: 'linear-gradient(145deg, #e0f2fe 0%, #bfdbfe 50%, #ddd6fe 100%)',
    orb1: 'rgba(56,189,248,0.18)',
    orb2: 'rgba(99,102,241,0.12)',
  },
  '/mcq': {
    bg: 'linear-gradient(145deg, #f3e8ff 0%, #e9d5ff 45%, #ddd6fe 100%)',
    orb1: 'rgba(168,85,247,0.15)',
    orb2: 'rgba(99,102,241,0.12)',
  },
  '/coding': {
    bg: 'linear-gradient(145deg, #d1fae5 0%, #a7f3d0 45%, #bfdbfe 100%)',
    orb1: 'rgba(16,185,129,0.15)',
    orb2: 'rgba(56,189,248,0.12)',
  },
  '/experiences': {
    bg: 'linear-gradient(145deg, #f0f9ff 0%, #bae6fd 45%, #fef08a 100%)',
    orb1: 'rgba(14,165,233,0.15)',
    orb2: 'rgba(250,204,21,0.12)',
  },
  '/feedback': {
    bg: 'linear-gradient(145deg, #fff1f2 0%, #ffe4e6 45%, #e9d5ff 100%)',
    orb1: 'rgba(244,63,94,0.12)',
    orb2: 'rgba(168,85,247,0.15)',
  },
  '/admin': {
    bg: 'linear-gradient(145deg, #f1f5f9 0%, #e2e8f0 45%, #dbeafe 100%)',
    orb1: 'rgba(99,102,241,0.12)',
    orb2: 'rgba(14,165,233,0.10)',
  },
};

function getTheme(pathname) {
  for (const [prefix, theme] of Object.entries(PAGE_THEMES)) {
    if (pathname.startsWith(prefix)) return theme;
  }
  return PAGE_THEMES['/admin']; // default
}

export default function AppLayout({ children }) {
  const location = useLocation();
  const theme = getTheme(location.pathname);

  return (
    <div style={{ display: 'flex', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Sidebar />

      {/* Main content with per-page background */}
      <main style={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        height: '100vh',
        background: theme.bg,
        backgroundAttachment: 'fixed',
        position: 'relative',
        zIndex: 1,
        transition: 'background 0.4s ease',
      }}>
        {/* Soft floating orbs */}
        <div style={{
          position: 'fixed', top: '-10%', right: '-8%',
          width: '40vw', height: '40vw', borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.orb1} 0%, transparent 70%)`,
          filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0,
          animation: 'orbFloat 14s ease-in-out infinite',
        }} />
        <div style={{
          position: 'fixed', bottom: '-5%', left: '15%',
          width: '35vw', height: '35vw', borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.orb2} 0%, transparent 70%)`,
          filter: 'blur(70px)', pointerEvents: 'none', zIndex: 0,
          animation: 'orbFloat 18s ease-in-out infinite reverse',
        }} />
        {/* Subtle dot grid */}
        <div style={{
          position: 'fixed', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none', zIndex: 0,
        }} />

        <div key={location.pathname} className="animate-fade-in" style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </main>

      <style>{`
        @keyframes orbFloat {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(2%,3%) scale(1.04); }
          66% { transform: translate(-2%,-2%) scale(0.97); }
        }
      `}</style>
    </div>
  );
}
