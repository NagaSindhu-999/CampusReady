import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/axios';
import { FiCode, FiFilter } from 'react-icons/fi';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

const normalizeCatalog = (items = []) => {
  const unique = [];
  const seen = new Set();

  items.forEach((item) => {
    if (typeof item !== 'string') return;
    const trimmed = item.trim();
    if (!trimmed) return;
    const key = trimmed.toLowerCase();
    if (key === 'general' || seen.has(key)) return;
    seen.add(key);
    unique.push(trimmed);
  });

  return unique.sort((a, b) => a.localeCompare(b));
};

const diffBadge = (difficulty) => {
  if (difficulty === 'Easy') return 'badge-easy';
  if (difficulty === 'Hard') return 'badge-hard';
  return 'badge-medium';
};

export default function CodingListPage() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [branches, setBranches] = useState(['All']);
  const [companies, setCompanies] = useState(['All']);
  const [filters, setFilters] = useState({ branch: 'All', company: 'All', difficulty: 'All' });

  useEffect(() => {
    let active = true;

    api.get('/progress/catalog')
      .then((res) => {
        if (!active) return;

        const nextBranches = ['All', ...normalizeCatalog(res.data?.data?.branches)];
        const nextCompanies = ['All', ...normalizeCatalog(res.data?.data?.companies)];
        setBranches(nextBranches);
        setCompanies(nextCompanies);

        setFilters((prev) => ({
          ...prev,
          branch: nextBranches.includes(prev.branch) ? prev.branch : 'All',
          company: nextCompanies.includes(prev.company) ? prev.company : 'All',
        }));
      })
      .catch(() => {
        // Keep fallback "All" options if catalog load fails.
      });

    return () => {
      active = false;
    };
  }, []);

  const fetchProblems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.branch !== 'All') params.set('branch', filters.branch);
      if (filters.company !== 'All') params.set('company', filters.company);
      if (filters.difficulty !== 'All') params.set('difficulty', filters.difficulty);
      const { data } = await api.get(`/coding?${params}&limit=50`);
      setProblems(data.data);
    } catch {
      setProblems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, [filters]);

  return (
    <AppLayout>
      <div className="page">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ marginBottom: 8 }}><FiCode style={{ display: 'inline', marginRight: 10 }} />Coding Problems</h1>
          <p>Practice coding challenges from real placement interviews. Run JavaScript and Python directly in the browser.</p>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <FiFilter style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={filters.branch}
              id="coding-branch"
              onChange={(e) => setFilters((prev) => ({ ...prev, branch: e.target.value }))}
            >
              {branches.map((branch) => <option key={branch}>{branch}</option>)}
            </select>
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={filters.company}
              id="coding-company"
              onChange={(e) => setFilters((prev) => ({ ...prev, company: e.target.value }))}
            >
              {companies.map((company) => <option key={company}>{company}</option>)}
            </select>
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={filters.difficulty}
              id="coding-difficulty"
              onChange={(e) => setFilters((prev) => ({ ...prev, difficulty: e.target.value }))}
            >
              {DIFFICULTIES.map((difficulty) => <option key={difficulty}>{difficulty}</option>)}
            </select>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: 'auto' }}>
              {loading ? 'Loading...' : `${problems.length} problems`}
            </span>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : problems.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>No results</div>
            <h3>No problems found</h3>
            <p>Try different filter options</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {problems.map((problem, index) => (
              <Link key={problem._id} to={`/coding/${problem._id}`} style={{ textDecoration: 'none' }}>
                <div
                  className="card"
                  id={`problem-${index}`}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px',
                    transition: 'var(--transition)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--glass-border)'; }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, background: 'var(--dark-3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.85rem', flexShrink: 0,
                  }}>{index + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: 4 }}>
                      {problem.title}
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <span className={`badge ${diffBadge(problem.difficulty)}`}>{problem.difficulty}</span>
                      {problem.branch !== 'General' && <span className="badge badge-primary">{problem.branch}</span>}
                      {problem.company !== 'General' && <span className="badge badge-warning">{problem.company}</span>}
                      {problem.topic && <span className="badge" style={{ background: 'var(--dark-3)', color: 'var(--text-muted)' }}>{problem.topic}</span>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: 'var(--dark-3)', padding: '4px 10px', borderRadius: 6 }}>JS</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: 'var(--dark-3)', padding: '4px 10px', borderRadius: 6 }}>Python</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
