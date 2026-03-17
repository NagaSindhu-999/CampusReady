import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/axios';
import { FiPlus, FiFilter, FiChevronDown, FiChevronUp, FiUser } from 'react-icons/fi';

const BRANCHES = ['All', 'CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];
const VERDICTS = ['All', 'Selected', 'Rejected', 'Pending'];

function ExperienceCard({ exp }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card" style={{ transition: 'var(--transition)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <h3 style={{ marginBottom: 4, fontSize: '1.1rem' }}>{exp.company}</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-primary">{exp.branch}</span>
            <span className={`badge ${exp.verdict === 'Selected' ? 'badge-success' : exp.verdict === 'Rejected' ? 'badge-danger' : 'badge-warning'}`}>
              {exp.verdict}
            </span>
            <span className="badge" style={{ background: 'var(--dark-3)', color: 'var(--text-muted)' }}>{exp.year}</span>
          </div>
        </div>
        <button onClick={() => setOpen(!open)} className="btn btn-secondary btn-sm" id={`exp-toggle-${exp._id}`}>
          {open ? <FiChevronUp /> : <FiChevronDown />}
          {open ? 'Hide' : 'Read'}
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: open ? 16 : 0 }}>
        <FiUser />
        <span>{exp.authorName}</span>
        <span>·</span>
        <span>{exp.role}</span>
        <span>·</span>
        <span>{new Date(exp.createdAt).toLocaleDateString()}</span>
      </div>

      {open && (
        <div className="animate-fade-in">
          <hr className="divider" />
          <h4 style={{ marginBottom: 14, color: 'var(--text)' }}>Interview Rounds</h4>
          {exp.rounds?.map((r, i) => (
            <div key={i} style={{ marginBottom: 16, padding: '14px 16px', background: 'var(--dark-2)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--primary)' }}>
              <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--text)' }}>Round {i + 1}: {r.roundName}</div>
              <p style={{ whiteSpace: 'pre-line', fontSize: '0.9rem' }}>{r.description}</p>
            </div>
          ))}
          {exp.tips && (
            <div style={{ marginTop: 16, padding: '14px 16px', background: 'rgba(245,158,11,0.08)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--warning)' }}>
              <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--warning)' }}>💡 Tips for Future Students</div>
              <p style={{ fontSize: '0.9rem' }}>{exp.tips}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ExperiencesPage() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ branch: 'All', verdict: 'All', company: '' });
  const [total, setTotal] = useState(0);

  const fetchExperiences = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: 30 });
      if (filters.branch !== 'All') params.set('branch', filters.branch);
      if (filters.verdict !== 'All') params.set('verdict', filters.verdict);
      if (filters.company) params.set('company', filters.company);
      const { data } = await api.get(`/experiences?${params}`);
      setExperiences(data.data);
      setTotal(data.total);
    } catch {
      setExperiences([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchExperiences(); }, [filters]);

  return (
    <AppLayout>
      <div className="page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ marginBottom: 8 }}>📖 Interview Experiences</h1>
            <p>Real campus placement experiences shared by CampusReady users. Learn from their journeys.</p>
          </div>
          <Link to="/experiences/submit" className="btn btn-primary" id="share-exp">
            <FiPlus /> Share Your Experience
          </Link>
        </div>

        {/* Filters */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <FiFilter style={{ color: 'var(--text-muted)' }} />
            <input type="text" className="form-input" placeholder="Search by company..." id="exp-search"
              style={{ width: 200 }} value={filters.company}
              onChange={e => setFilters({ ...filters, company: e.target.value })} />
            <select className="form-select" style={{ width: 'auto' }} value={filters.branch} id="exp-branch"
              onChange={e => setFilters({ ...filters, branch: e.target.value })}>
              {BRANCHES.map(b => <option key={b}>{b}</option>)}
            </select>
            <select className="form-select" style={{ width: 'auto' }} value={filters.verdict} id="exp-verdict"
              onChange={e => setFilters({ ...filters, verdict: e.target.value })}>
              {VERDICTS.map(v => <option key={v}>{v}</option>)}
            </select>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: 'auto' }}>
              {total} experiences
            </span>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : experiences.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>📭</div>
            <h3>No experiences found</h3>
            <p>Be the first to share your campus interview experience!</p>
            <Link to="/experiences/submit" className="btn btn-primary mt-2">Share Experience</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {experiences.map(exp => <ExperienceCard key={exp._id} exp={exp} />)}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

