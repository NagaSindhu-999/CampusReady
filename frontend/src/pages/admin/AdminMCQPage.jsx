import { useState, useEffect } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit, FiTrash2, FiX, FiCheck } from 'react-icons/fi';

const BRANCHES = ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'General'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const COMPANIES = ['General', 'TCS', 'Infosys', 'Wipro', 'Capgemini', 'HCL', 'Cognizant', 'Amazon'];

const defaultForm = {
  question: '', options: [
    { text: '', isCorrect: true }, { text: '', isCorrect: false },
    { text: '', isCorrect: false }, { text: '', isCorrect: false },
  ], explanation: '', difficulty: 'Medium', branch: 'CSE/IT', company: 'General', topic: '',
};

function MCQFormModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || defaultForm);
  const [loading, setLoading] = useState(false);

  const setCorrect = (i) => {
    setForm(f => ({ ...f, options: f.options.map((o, idx) => ({ ...o, isCorrect: idx === i })) }));
  };

  const updateOption = (i, val) => {
    setForm(f => ({ ...f, options: f.options.map((o, idx) => idx === i ? { ...o, text: val } : o) }));
  };

  const handleSave = async () => {
    if (!form.question.trim()) return toast.error('Question text is required');
    if (form.options.some(o => !o.text.trim())) return toast.error('All options must have text');
    if (!form.options.some(o => o.isCorrect)) return toast.error('One option must be marked correct');
    setLoading(true);
    await onSave(form);
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 680 }}>
        <div className="modal-header">
          <h3>{initial?._id ? 'Edit MCQ' : 'Add New MCQ'}</h3>
          <button className="btn btn-secondary btn-sm" onClick={onClose} id="close-mcq-modal"><FiX /></button>
        </div>

        <div className="form-group">
          <label className="form-label">Question *</label>
          <textarea className="form-textarea" id="mcq-form-question" rows={3}
            value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} />
        </div>

        <div className="form-group">
          <label className="form-label">Options (click the ● to mark correct)</label>
          {form.options.map((opt, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
              <button type="button" onClick={() => setCorrect(i)} id={`opt-correct-${i}`}
                style={{
                  width: 32, height: 32, borderRadius: '50%', border: '2px solid',
                  borderColor: opt.isCorrect ? 'var(--success)' : 'var(--dark-3)',
                  background: opt.isCorrect ? 'var(--success)' : 'transparent',
                  cursor: 'pointer', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                {opt.isCorrect && <FiCheck style={{ color: 'white', width: 14 }} />}
              </button>
              <input type="text" className="form-input" id={`opt-text-${i}`}
                placeholder={`Option ${String.fromCharCode(65 + i)}`}
                value={opt.text} onChange={e => updateOption(i, e.target.value)} />
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Difficulty</label>
            <select className="form-select" value={form.difficulty} id="mcq-form-difficulty"
              onChange={e => setForm({ ...form, difficulty: e.target.value })}>
              {DIFFICULTIES.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Branch</label>
            <select className="form-select" value={form.branch} id="mcq-form-branch"
              onChange={e => setForm({ ...form, branch: e.target.value })}>
              {BRANCHES.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Company</label>
            <select className="form-select" value={form.company} id="mcq-form-company"
              onChange={e => setForm({ ...form, company: e.target.value })}>
              {COMPANIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="form-group mt-2">
          <label className="form-label">Topic</label>
          <input type="text" className="form-input" id="mcq-form-topic"
            placeholder="e.g. Algorithms, DBMS, OOP..." value={form.topic}
            onChange={e => setForm({ ...form, topic: e.target.value })} />
        </div>

        <div className="form-group">
          <label className="form-label">Explanation (Optional)</label>
          <textarea className="form-textarea" id="mcq-form-explanation" rows={2}
            placeholder="Brief explanation for the correct answer..."
            value={form.explanation} onChange={e => setForm({ ...form, explanation: e.target.value })} />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={loading} id="save-mcq">
            {loading ? 'Saving...' : 'Save MCQ'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminMCQPage() {
  const [mcqs, setMCQs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | editObj
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchMCQs = async (p = page) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/mcq?page=${p}&limit=15`);
      setMCQs(data.data);
      setTotal(data.total);
    } catch {
      toast.error('Failed to load MCQs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMCQs(); }, [page]);

  const handleSave = async (form) => {
    try {
      if (modal._id) {
        await api.put(`/mcq/${modal._id}`, form);
        toast.success('MCQ updated!');
      } else {
        await api.post('/mcq', form);
        toast.success('MCQ created!');
      }
      setModal(null);
      fetchMCQs();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this MCQ?')) return;
    try {
      await api.delete(`/mcq/${id}`);
      toast.success('MCQ deleted');
      fetchMCQs();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <AppLayout>
      {modal !== null && (
        <MCQFormModal
          initial={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
      <div className="page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ marginBottom: 4 }}>Manage MCQs</h1>
            <p>{total} total questions</p>
          </div>
          <button className="btn btn-primary" onClick={() => setModal('add')} id="add-mcq-btn">
            <FiPlus /> Add MCQ
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>#</th><th>Question</th><th>Difficulty</th><th>Branch</th><th>Company</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40 }}><div className="spinner" style={{ margin: '0 auto' }}></div></td></tr>
              ) : mcqs.map((q, i) => (
                <tr key={q._id}>
                  <td style={{ color: 'var(--text-muted)' }}>{(page - 1) * 15 + i + 1}</td>
                  <td style={{ maxWidth: 400 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.question}</div>
                    {q.topic && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{q.topic}</span>}
                  </td>
                  <td><span className={`badge ${q.difficulty === 'Easy' ? 'badge-easy' : q.difficulty === 'Hard' ? 'badge-hard' : 'badge-medium'}`}>{q.difficulty}</span></td>
                  <td><span className="badge badge-primary">{q.branch}</span></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{q.company}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-secondary btn-sm" id={`edit-mcq-${q._id}`} onClick={async () => {
                        const res = await api.get(`/mcq/${q._id}`);
                        setModal(res.data.data);
                      }}><FiEdit /></button>
                      <button className="btn btn-danger btn-sm" id={`del-mcq-${q._id}`} onClick={() => handleDelete(q._id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20 }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)} id="prev-page">← Prev</button>
          <span style={{ alignSelf: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Page {page} of {Math.ceil(total / 15)}
          </span>
          <button className="btn btn-secondary btn-sm" disabled={page >= Math.ceil(total / 15)} onClick={() => setPage(p => p + 1)} id="next-page">Next →</button>
        </div>
      </div>
    </AppLayout>
  );
}
