import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AppLayout from '../components/AppLayout';
import api from '../api/axios';
import { FiBook, FiCode, FiTarget, FiTrendingUp, FiClock, FiArrowRight, FiAward } from 'react-icons/fi';

const BRANCH_COLORS = {
  'CSE/IT': '#6366f1', 'ECE': '#0ea5e9', 'EEE': '#f59e0b',
  'MECH': '#10b981', 'CIVIL': '#ef4444',
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/progress/dashboard').then(res => {
      setData(res.data.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <AppLayout>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <div className="spinner"></div>
      </div>
    </AppLayout>
  );

  const stats = [
    { label: 'MCQ Attempted', value: data?.totalMCQAttempted || 0, icon: <FiBook />, color: '#6366f1' },
    { label: 'MCQ Correct', value: data?.totalMCQCorrect || 0, icon: <FiTarget />, color: '#10b981' },
    { label: 'Coding Solved', value: data?.totalCodingSolved || 0, icon: <FiCode />, color: '#0ea5e9' },
  ];

  return (
    <AppLayout>
      <div className="page">
        {/* Welcome */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(14,165,233,0.1) 100%)',
          border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
          padding: '32px', marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <h1 style={{ marginBottom: 8 }}>
              Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              {user?.branch} | Roll: {user?.rollNumber || 'N/A'} | Let's crack those placements!
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-light)' }}>
              {data?.accuracy || 0}%
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Overall Accuracy</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid-4" style={{ marginBottom: 28 }}>
          {stats.map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-icon" style={{ background: `${s.color}22`, color: s.color }}>
                {s.icon}
              </div>
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
          {/* Branch Progress */}
          <div className="card">
            <h3 style={{ marginBottom: 20 }}>📚 Branch-wise Progress</h3>
            {(data?.branchStats || []).map(b => (
              <div key={b.branch} style={{ marginBottom: 16 }}>
                <div className="flex justify-between mb-1">
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{b.branch}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {b.attempted} sessions | {b.total} MCQs
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: `${b.total > 0 ? Math.min(100, (b.attempted / Math.max(1, b.total / 10)) * 100) : 0}%`,
                    background: `linear-gradient(90deg, ${BRANCH_COLORS[b.branch] || 'var(--primary)'}, var(--secondary))`,
                  }}></div>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <Link to="/mcq" className="btn btn-primary btn-sm">Start MCQ Practice</Link>
              <Link to="/coding" className="btn btn-secondary btn-sm">Coding Problems</Link>
            </div>
          </div>

          {/* Quick Overview */}
          <div className="card">
            <h3 style={{ marginBottom: 20 }}>🚀 Quick Start</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'TCS MCQ Practice', desc: 'Top 20 questions from TCS', to: '/mcq?company=TCS', icon: <img src="https://logo.clearbit.com/tcs.com" alt="TCS" style={{width: 28, height: 28, borderRadius: 4, objectFit: 'contain'}} onError={(e) => {e.target.style.display='none'; e.target.nextSibling.style.display='inline'}} />, fallback: '🏢' },
                { label: 'Infosys Questions', desc: 'DSA & Reasoning', to: '/mcq?company=Infosys', icon: <img src="https://logo.clearbit.com/infosys.com" alt="Infosys" style={{width: 28, height: 28, borderRadius: 4, objectFit: 'contain'}} onError={(e) => {e.target.style.display='none'; e.target.nextSibling.style.display='inline'}} />, fallback: '💼' },
                { label: 'Coding Challenges', desc: 'Try our coding problems', to: '/coding', icon: '💻' },
                { label: 'Interview Experiences', desc: 'Learn from seniors', to: '/experiences', icon: '📖' },
              ].map(item => (
                <Link key={item.label} to={item.to} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 14px', background: 'var(--dark-3)', borderRadius: 'var(--radius-sm)',
                  transition: 'var(--transition)', textDecoration: 'none',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--dark-3)'}
                >
                  <div style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center' }}>
                    {item.icon}
                    {item.fallback && <span style={{display: 'none'}}>{item.fallback}</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{item.label}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                  <FiArrowRight style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Sessions */}
        {data?.recentSessions?.length > 0 && (
          <div className="card">
            <h3 style={{ marginBottom: 20 }}><FiClock style={{ display: 'inline', marginRight: 8 }} />Recent MCQ Sessions</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Filter</th><th>Score</th><th>Percentage</th><th>Time</th><th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentSessions.map((s, i) => {
                    const pct = s.totalQuestions > 0 ? Math.round((s.score / s.totalQuestions) * 100) : 0;
                    return (
                      <tr key={i}>
                        <td>
                          {s.filter?.branch !== 'General' && <span className="badge badge-primary" style={{ marginRight: 4 }}>{s.filter.branch}</span>}
                          {s.filter?.company !== 'General' && <span className="badge badge-warning">{s.filter.company}</span>}
                          {s.filter?.branch === 'General' && s.filter?.company === 'General' && <span style={{ color: 'var(--text-muted)' }}>All Topics</span>}
                        </td>
                        <td>{s.score}/{s.totalQuestions}</td>
                        <td>
                          <span style={{ color: pct >= 70 ? 'var(--success)' : pct >= 40 ? 'var(--warning)' : 'var(--danger)', fontWeight: 600 }}>
                            {pct}%
                          </span>
                        </td>
                        <td>{s.timeTaken ? `${Math.floor(s.timeTaken / 60)}m ${s.timeTaken % 60}s` : 'N/A'}</td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                          {new Date(s.completedAt || s.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Available Content */}
        <div className="grid-4 mt-3">
          <div className="card text-center" style={{ borderColor: 'rgba(99,102,241,0.3)' }}>
            <div style={{ fontSize: '2rem', marginBottom: 8 }}>📝</div>
            <div className="stat-value">{data?.totalMCQsAvailable || 0}</div>
            <div className="stat-label">MCQs Available</div>
          </div>
          <div className="card text-center" style={{ borderColor: 'rgba(14,165,233,0.3)' }}>
            <div style={{ fontSize: '2rem', marginBottom: 8 }}>💻</div>
            <div className="stat-value">{data?.totalCodingAvailable || 0}</div>
            <div className="stat-label">Coding Problems</div>
          </div>
          <div className="card text-center" style={{ borderColor: 'rgba(245,158,11,0.3)' }}>
            <div style={{ fontSize: '2rem', marginBottom: 8 }}>🏢</div>
            <div className="stat-value">{data?.totalCompaniesAvailable || 0}</div>
            <div className="stat-label">Companies Covered</div>
          </div>
          <div className="card text-center" style={{ borderColor: 'rgba(16,185,129,0.3)' }}>
            <div style={{ fontSize: '2rem', marginBottom: 8 }}>🌿</div>
            <div className="stat-value">{data?.totalBranchesAvailable || 0}</div>
            <div className="stat-label">Engineering Branches</div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
