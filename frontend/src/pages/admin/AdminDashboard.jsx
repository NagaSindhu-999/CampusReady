import { useState, useEffect } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../api/axios';
import { FiUsers, FiBook, FiCode, FiMessageSquare, FiFileText, FiClock } from 'react-icons/fi';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(res => setStats(res.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Students', value: stats.users, icon: <FiUsers />, color: '#6366f1' },
    { label: 'MCQ Questions', value: stats.mcqs, icon: <FiBook />, color: '#0ea5e9' },
    { label: 'Coding Problems', value: stats.coding, icon: <FiCode />, color: '#10b981' },
    { label: 'Experiences', value: stats.experiences, icon: <FiFileText />, color: '#f59e0b' },
    { label: 'Pending Experiences', value: stats.pendingExp, icon: <FiClock />, color: '#ef4444' },
    { label: 'Pending Feedback', value: stats.pendingFeedback, icon: <FiMessageSquare />, color: '#f59e0b' },
  ] : [];

  return (
    <AppLayout>
      <div className="page">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ marginBottom: 8 }}>⚙️ Admin Overview</h1>
          <p>Manage platform content, review submissions, and monitor statistics.</p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : (
          <>
            <div className="grid-3" style={{ marginBottom: 32 }}>
              {statCards.map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-icon" style={{ background: `${s.color}22`, color: s.color }}>{s.icon}</div>
                  <div>
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid-2">
              {[
                { title: '📝 Manage MCQs', desc: 'Add, edit, or delete MCQ questions. Tag by company, branch, and difficulty.', to: '/admin/mcq', action: 'Manage MCQs' },
                { title: '💻 Manage Coding', desc: 'Create and edit coding problems with test cases and starter code.', to: '/admin/coding', action: 'Manage Coding' },
                { title: '🏷️ Categories', desc: 'Manage branch and company categories used to tag questions.', to: '/admin/categories', action: 'Manage Categories' },
                { title: '📖 Experiences', desc: `Review and approve student interview experiences. ${stats?.pendingExp || 0} pending.`, to: '/admin/experiences', action: 'Review Experiences', alert: stats?.pendingExp > 0 },
                { title: '💬 Feedback', desc: `View platform feedback and question reports. ${stats?.pendingFeedback || 0} pending.`, to: '/admin/feedback', action: 'View Feedback', alert: stats?.pendingFeedback > 0 },
                { title: '👥 Students', desc: 'View all registered students and their information.', to: '/admin/users', action: 'View Users' },
              ].map(c => (
                <div key={c.title} className="card">
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>{c.title}</div>
                    {c.alert && <span className="badge badge-danger">!</span>}
                  </div>
                  <p style={{ fontSize: '0.85rem', marginBottom: 16 }}>{c.desc}</p>
                  <a href={c.to} className="btn btn-primary btn-sm">{c.action}</a>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
