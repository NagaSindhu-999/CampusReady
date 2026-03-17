import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { FiFilter, FiPlay, FiClock, FiBook } from 'react-icons/fi';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];
const COUNTS = [10, 20, 30];

const COMPANY_LOGOS = {
  TCS: '/logos/tcs_logo.png',
  Infosys:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/200px-Infosys_logo.svg.png',
  Wipro:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/200px-Wipro_Primary_Logo_Color_RGB.svg.png',
  Capgemini:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Capgemini_201x_logo.svg/200px-Capgemini_201x_logo.svg.png',
  HCL: '/logos/hcl_logo.png',
  Cognizant:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Cognizant_logo_2022.svg/200px-Cognizant_logo_2022.svg.png',
  Amazon:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/200px-Amazon_logo.svg.png',
};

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

export default function MCQListPage() {
  const [searchParams] = useSearchParams();
  const [branches, setBranches] = useState(['All']);
  const [companies, setCompanies] = useState(['All']);
  const [filters, setFilters] = useState({
    branch: searchParams.get('branch') || 'All',
    company: searchParams.get('company') || 'All',
    difficulty: 'All',
    count: 20,
  });
  const [timed, setTimed] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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

  const startTest = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ count: filters.count });
      if (filters.branch !== 'All') params.set('branch', filters.branch);
      if (filters.company !== 'All') params.set('company', filters.company);
      if (filters.difficulty !== 'All') params.set('difficulty', filters.difficulty);
      const { data } = await api.get(`/mcq/test?${params}`);
      if (data.data.length === 0) {
        toast.error('No questions found for selected filters. Try different options.');
        return;
      }
      navigate('/mcq/test', { state: { questions: data.data, filters, timed } });
    } catch {
      toast.error('Failed to load questions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="page">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ marginBottom: 8 }}><FiBook style={{ display: 'inline', marginRight: 10 }} />MCQ Practice</h1>
          <p>Filter by branch or company and start a timed or untimed practice session.</p>
        </div>

        <div className="card" style={{ marginBottom: 24, padding: 28 }}>
          <h3 style={{ marginBottom: 20 }}><FiFilter style={{ display: 'inline', marginRight: 8 }} />Configure Your Test</h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Engineering Branch</label>
              <select
                className="form-select"
                value={filters.branch}
                id="mcq-branch"
                onChange={(e) => setFilters((prev) => ({ ...prev, branch: e.target.value }))}
              >
                {branches.map((branch) => <option key={branch}>{branch}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Company</label>
              <select
                className="form-select"
                value={filters.company}
                id="mcq-company"
                onChange={(e) => setFilters((prev) => ({ ...prev, company: e.target.value }))}
              >
                {companies.map((company) => <option key={company}>{company}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Difficulty</label>
              <select
                className="form-select"
                value={filters.difficulty}
                id="mcq-difficulty"
                onChange={(e) => setFilters((prev) => ({ ...prev, difficulty: e.target.value }))}
              >
                {DIFFICULTIES.map((difficulty) => <option key={difficulty}>{difficulty}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Number of Questions</label>
              <select
                className="form-select"
                value={filters.count}
                id="mcq-count"
                onChange={(e) => setFilters((prev) => ({ ...prev, count: Number(e.target.value) }))}
              >
                {COUNTS.map((count) => <option key={count} value={count}>{count} Questions</option>)}
              </select>
            </div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
            background: 'var(--dark-2)', borderRadius: 'var(--radius-sm)', marginBottom: 20,
          }}>
            <FiClock style={{ color: 'var(--warning)' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Timed Mode</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {timed ? `${filters.count * 45} seconds total (45 sec/question)` : 'Practice at your own pace'}
              </div>
            </div>
            <button
              onClick={() => setTimed((prev) => !prev)}
              id="mcq-timed-toggle"
              style={{
                width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
                background: timed ? 'var(--primary)' : 'var(--dark-3)',
                position: 'relative', transition: 'var(--transition)',
              }}
            >
              <div style={{
                width: 18, height: 18, borderRadius: '50%', background: 'white',
                position: 'absolute', top: 3, transition: 'var(--transition)',
                left: timed ? 23 : 3,
              }}></div>
            </button>
          </div>

          <button className="btn btn-primary btn-lg" onClick={startTest} disabled={loading} id="mcq-start">
            <FiPlay />{loading ? 'Loading Questions...' : `Start Test (${filters.count} Questions)`}
          </button>
        </div>

        <h3 style={{ marginTop: 20, marginBottom: 16 }}>Top Hiring Companies</h3>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 16, scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {companies.filter((company) => company !== 'All').map((company) => (
            <div
              key={company}
              onClick={() => setFilters((prev) => ({ ...prev, company }))}
              style={{
                cursor: 'pointer',
                background: filters.company === company
                  ? 'linear-gradient(135deg, rgba(79,70,229,0.85), rgba(6,182,212,0.7))'
                  : 'rgba(255,255,255,0.30)',
                border: `2px solid ${filters.company === company ? 'rgba(79,70,229,0.8)' : 'rgba(255,255,255,0.6)'}`,
                padding: '16px 20px', borderRadius: 'var(--radius)', minWidth: 130, flexShrink: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
                transition: 'all 0.3s ease', backdropFilter: 'blur(14px)',
                transform: filters.company === company ? 'translateY(-6px)' : 'none',
                boxShadow: filters.company === company
                  ? '0 12px 32px rgba(79,70,229,0.4)'
                  : '0 4px 16px rgba(79,70,229,0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 16px 36px rgba(79,70,229,0.25)';
                e.currentTarget.style.background = filters.company === company
                  ? 'linear-gradient(135deg, rgba(79,70,229,0.85), rgba(6,182,212,0.7))'
                  : 'rgba(255,255,255,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = filters.company === company ? 'translateY(-6px)' : 'none';
                e.currentTarget.style.boxShadow = filters.company === company
                  ? '0 12px 32px rgba(79,70,229,0.4)'
                  : '0 4px 16px rgba(79,70,229,0.1)';
                e.currentTarget.style.background = filters.company === company
                  ? 'linear-gradient(135deg, rgba(79,70,229,0.85), rgba(6,182,212,0.7))'
                  : 'rgba(255,255,255,0.30)';
              }}
            >
              <div style={{ width: 52, height: 52, borderRadius: 10, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <img
                  src={COMPANY_LOGOS[company]}
                  alt={company}
                  style={{ width: 40, height: 40, objectFit: 'contain' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div style={{ display: 'none', width: 40, height: 40, borderRadius: 6, background: 'var(--primary)', color: 'white', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 800 }}>
                  {company.substring(0, 2).toUpperCase()}
                </div>
              </div>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: filters.company === company ? 'white' : '#1e1b4b' }}>
                {company}
              </span>
            </div>
          ))}
        </div>

        <div className="grid-3">
          {[
            { title: 'MCQ Practice', desc: 'Practice company-focused and branch-focused question sets.' },
            { title: 'Timed Mode', desc: 'Simulate real test conditions with 45 seconds per question.' },
            { title: 'Instant Results', desc: 'Get score, correct answers, and explanations immediately.' },
          ].map((card) => (
            <div key={card.title} className="card">
              <div style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 8 }}>{card.title}</div>
              <p style={{ fontSize: '0.85rem' }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
