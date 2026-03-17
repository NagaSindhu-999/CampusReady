import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const BRANCHES = ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];
const VERDICTS = ['Selected', 'Rejected', 'Pending'];
const COMPANIES = ['TCS', 'Infosys', 'Wipro', 'Capgemini', 'HCL', 'Cognizant', 'Amazon', 'Other'];

export default function SubmitExperiencePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    company: '', branch: user?.branch || 'CSE/IT', role: 'Software Engineer',
    year: new Date().getFullYear(), verdict: 'Selected', tips: '',
    rounds: [{ roundName: 'Online Assessment', description: '' }],
  });
  const [loading, setLoading] = useState(false);

  const addRound = () => {
    setForm(f => ({ ...f, rounds: [...f.rounds, { roundName: '', description: '' }] }));
  };

  const removeRound = (i) => {
    setForm(f => ({ ...f, rounds: f.rounds.filter((_, idx) => idx !== i) }));
  };

  const updateRound = (i, field, val) => {
    setForm(f => ({
      ...f,
      rounds: f.rounds.map((r, idx) => idx === i ? { ...r, [field]: val } : r),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company) return toast.error('Please enter the company name');
    if (form.rounds.some(r => !r.roundName || !r.description)) {
      return toast.error('Please fill all round details');
    }
    setLoading(true);
    try {
      await api.post('/experiences', form);
      toast.success('Experience submitted! It will be visible after admin review.');
      navigate('/experiences');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="page">
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ marginBottom: 8 }}>Share Your Experience</h1>
            <p>Help future students by sharing your campus placement interview experience.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ marginBottom: 20 }}>Basic Details</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Company *</label>
                  <input type="text" className="form-input" list="company-list" id="exp-company"
                    placeholder="e.g. TCS, Infosys..." value={form.company}
                    onChange={e => setForm({ ...form, company: e.target.value })} required />
                  <datalist id="company-list">
                    {COMPANIES.map(c => <option key={c} value={c} />)}
                  </datalist>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Role Applied For</label>
                  <input type="text" className="form-input" id="exp-role"
                    placeholder="Software Engineer" value={form.role}
                    onChange={e => setForm({ ...form, role: e.target.value })} />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Branch</label>
                  <select className="form-select" value={form.branch} id="exp-branch"
                    onChange={e => setForm({ ...form, branch: e.target.value })}>
                    {BRANCHES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Year</label>
                  <input type="number" className="form-input" id="exp-year"
                    min="2020" max="2030" value={form.year}
                    onChange={e => setForm({ ...form, year: Number(e.target.value) })} />
                </div>
                <div className="form-group" style={{ margin: 0, gridColumn: '1 / -1' }}>
                  <label className="form-label">Verdict</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {VERDICTS.map(v => (
                      <button key={v} type="button" id={`verdict-${v}`}
                        onClick={() => setForm({ ...form, verdict: v })}
                        style={{
                          padding: '8px 20px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600,
                          background: form.verdict === v ?
                            (v === 'Selected' ? 'var(--success)' : v === 'Rejected' ? 'var(--danger)' : 'var(--warning)') :
                            'var(--dark-3)',
                          color: form.verdict === v ? 'white' : 'var(--text-muted)',
                          transition: 'var(--transition)',
                        }}>
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Rounds */}
            <div className="card" style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3>Interview Rounds</h3>
                <button type="button" className="btn btn-secondary btn-sm" onClick={addRound} id="add-round">
                  <FiPlus /> Add Round
                </button>
              </div>
              {form.rounds.map((r, i) => (
                <div key={i} style={{ marginBottom: 16, padding: 16, background: 'var(--dark-2)', borderRadius: 'var(--radius-sm)', position: 'relative' }}>
                  <div style={{ fontWeight: 700, marginBottom: 12, color: 'var(--primary-light)' }}>Round {i + 1}</div>
                  <div className="form-group" style={{ marginBottom: 12 }}>
                    <label className="form-label">Round Name *</label>
                    <input type="text" className="form-input" id={`round-name-${i}`}
                      placeholder="e.g. Online Test, Technical Interview, HR Round"
                      value={r.roundName} onChange={e => updateRound(i, 'roundName', e.target.value)} required />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Description *</label>
                    <textarea className="form-textarea" id={`round-desc-${i}`}
                      placeholder="Describe what happened in this round, questions asked, difficulty level..."
                      rows={4} value={r.description} onChange={e => updateRound(i, 'description', e.target.value)} required />
                  </div>
                  {form.rounds.length > 1 && (
                    <button type="button" className="btn btn-danger btn-sm" id={`remove-round-${i}`}
                      onClick={() => removeRound(i)}
                      style={{ position: 'absolute', top: 12, right: 12 }}>
                      <FiTrash2 />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Tips */}
            <div className="card" style={{ marginBottom: 24 }}>
              <h3 style={{ marginBottom: 16 }}>Tips for Future Students</h3>
              <textarea className="form-textarea" id="exp-tips"
                placeholder="Share any advice, preparation tips, or insights that could help future students..."
                rows={4} value={form.tips} onChange={e => setForm({ ...form, tips: e.target.value })} />
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button type="submit" className="btn btn-primary btn-lg" disabled={loading} id="submit-exp">
                {loading ? 'Submitting...' : 'Submit Experience'}
              </button>
              <button type="button" className="btn btn-secondary btn-lg" id="cancel-exp"
                onClick={() => navigate('/experiences')}>
                Cancel
              </button>
            </div>

            <div className="alert alert-info mt-2">
              ℹ️ Your experience will be reviewed by admin before being published publicly.
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
