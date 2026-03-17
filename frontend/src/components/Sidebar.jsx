import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  FiGrid, FiBook, FiCode, FiUsers, FiMessageSquare,
  FiLogOut, FiShield, FiBarChart2, FiSettings,
} from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

const StudentNav = [
  { to: '/dashboard',        icon: <FiGrid />,          label: 'Dashboard' },
  { to: '/mcq',              icon: <FiBook />,          label: 'MCQ Practice' },
  { to: '/coding',           icon: <FiCode />,          label: 'Coding Problems' },
  { to: '/experiences',      icon: <FiUsers />,         label: 'Experiences' },
  { to: '/feedback',         icon: <FiMessageSquare />, label: 'Feedback' },
];

const AdminNav = [
  { to: '/admin',            icon: <FiBarChart2 />,     label: 'Overview' },
  { to: '/admin/mcq',        icon: <FiBook />,          label: 'Manage MCQs' },
  { to: '/admin/coding',     icon: <FiCode />,          label: 'Manage Coding' },
  { to: '/admin/categories', icon: <FiSettings />,      label: 'Categories' },
  { to: '/admin/experiences',icon: <FiUsers />,         label: 'Experiences' },
  { to: '/admin/feedback',   icon: <FiMessageSquare />, label: 'Feedback' },
  { to: '/admin/users',      icon: <FiShield />,        label: 'Users' },
];

export default function Sidebar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const navLinks = isAdmin ? AdminNav : StudentNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'linear-gradient(135deg, #7c3aed, #0ea5e9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', fontWeight: 800, color: 'white',
            boxShadow: '0 4px 14px rgba(124,58,237,0.35)',
            flexShrink: 0,
          }}>
            <FaGraduationCap size={22} />
          </div>
          <div className="nav-text" style={{ whiteSpace: 'nowrap' }}>
            <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1e293b', lineHeight: 1.2 }}>
              CampusReady
            </div>
          </div>
        </div>
      </div>



      {/* Navigation */}
      <nav className="sidebar-nav">
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/admin' || link.to === '/dashboard'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            <span className="nav-text">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User card & Sign out */}
      <div style={{ marginTop: 'auto', borderTop: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px' }}>
        {user && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'linear-gradient(135deg, #ede9fe, #dbeafe)',
            border: '1px solid #c7d2fe',
            borderRadius: 10, padding: '10px 12px',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c3aed, #0ea5e9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, color: 'white', fontSize: '0.95rem', flexShrink: 0,
              boxShadow: '0 2px 8px rgba(124,58,237,0.35)',
            }}>
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="nav-text" style={{ overflow: 'hidden' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.email}
              </div>
              {isAdmin && <span className="badge badge-primary" style={{ marginTop: 4, fontSize: '0.65rem' }}>Admin</span>}
            </div>
          </div>
        )}
        <button
          className="nav-item"
          onClick={handleLogout}
          style={{ color: '#dc2626', width: '100%', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', background: 'transparent', border: 'none', fontWeight: '500', fontSize: '0.95rem' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
        >
          <FiLogOut style={{ flexShrink: 0 }} />
          <span className="nav-text">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
