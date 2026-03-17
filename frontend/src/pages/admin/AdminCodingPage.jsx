import { useState, useEffect } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';

const BRANCHES = ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'General'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const COMPANIES = ['General', 'TCS', 'Infosys', 'Wipro', 'Capgemini', 'HCL', 'Cognizant', 'Amazon'];

const defaultForm = {
  title: '', description: '', inputFormat: '', outputFormat: '', constraints: '',
  sampleInput: '', sampleOutput: '', difficulty: 'Medium', branch: 'CSE/IT',
  company: 'General', topic: '',
  starterCodeJs: '// Write your JavaScript solution here\n',
  starterCodePy: '# Write your Python solution here\n',
  testCases: [{ input: '', expectedOutput: '', isHidden: false }],
};

function CodingFormModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial ? {
    ...initial,
    testCases: initial.testCases?.length ? initial.testCases : defaultForm.testCases,
  } : defaultForm);
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState('details');

  const updateTC = (i, field, val) => {
    setForm(f => ({ ...f, testCases: f.testCases.map((tc, idx) => idx === i ? { ...tc, [field]: val } : tc) }));
  };
  const addTC = () => setForm(f => ({ ...f, testCases: [...f.testCases, { input: '', expectedOutput: '', isHidden: false }] }));
  const removeTC = (i) => setForm(f => ({ ...f, testCases: f.testCases.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    if (!form.title.trim() || !form.description.trim()) return toast.error('Title and description are required');
    setLoading(true);
    await onSave(form);
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 760, maxHeight: '90vh', overflow: 'auto' }}>
        <div className="modal-header">
          <h3>{initial?._id ? 'Edit Problem' : 'Add Coding Problem'}</h3>
          <button className="btn btn-secondary btn-sm" onClick={onClose} id="close-coding-modal"><FiX /></button>
        </div>

        <div className="tabs" style={{ marginBottom: 20 }}>
          {['details', 'testcases', 'starter'].map(s => (
            <button key={s} className={`tab ${activeSection === s ? 'active' : ''}`}
              id={`coding-tab-${s}`} onClick={() => setActiveSection(s)}>
              {s === 'details' ? 'Problem Details' : s === 'testcases' ? 'Test Cases' : 'Starter Code'}
            </button>
          ))}
        </div>

        {activeSection === 'details' && (
          <>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input type="text" className="form-input" id="coding-title" value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Reverse a String" />
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea className="form-textarea" id="coding-desc" rows={4} value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Full problem description..." />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Input Format</label>
                <textarea className="form-textarea" id="coding-input-format" rows={2} value={form.inputFormat}
                  onChange={e => setForm({ ...form, inputFormat: e.target.value })} />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Output Format</label>
                <textarea className="form-textarea" id="coding-output-format" rows={2} value={form.outputFormat}
                  onChange={e => setForm({ ...form, outputFormat: e.target.value })} />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sample Input</label>
                <textarea className="form-textarea" id="coding-sample-input" rows={2} value={form.sampleInput}
                  onChange={e => setForm({ ...form, sampleInput: e.target.value })} />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sample Output</label>
                <textarea className="form-textarea" id="coding-sample-output" rows={2} value={form.sampleOutput}
                  onChange={e => setForm({ ...form, sampleOutput: e.target.value })} />
              </div>
            </div>
            <div className="form-group mt-2">
              <label className="form-label">Constraints</label>
              <textarea className="form-textarea" id="coding-constraints" rows={2} value={form.constraints}
                onChange={e => setForm({ ...form, constraints: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {[
                { label: 'Difficulty', key: 'difficulty', opts: DIFFICULTIES },
                { label: 'Branch', key: 'branch', opts: BRANCHES },
                { label: 'Company', key: 'company', opts: COMPANIES },
              ].map(f => (
                <div key={f.key} className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">{f.label}</label>
                  <select className="form-select" id={`coding-${f.key}`} value={form[f.key]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}>
                    {f.opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Topic</label>
                <input type="text" className="form-input" id="coding-topic" value={form.topic}
                  onChange={e => setForm({ ...form, topic: e.target.value })} placeholder="Arrays, DP..." />
              </div>
            </div>
          </>
        )}

        {activeSection === 'testcases' && (
          <div>
            {form.testCases.map((tc, i) => (
              <div key={i} style={{ marginBottom: 16, padding: 14, background: 'var(--dark-2)', borderRadius: 8, position: 'relative' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 8 }}>
                  <div>
                    <label className="form-label">Input</label>
                    <textarea className="form-textarea" id={`tc-input-${i}`} rows={2} value={tc.input}
                      onChange={e => updateTC(i, 'input', e.target.value)} />
                  </div>
                  <div>
                    <label className="form-label">Expected Output *</label>
                    <textarea className="form-textarea" id={`tc-output-${i}`} rows={2} value={tc.expectedOutput}
                      onChange={e => updateTC(i, 'expectedOutput', e.target.value)} />
                  </div>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.85rem' }}>
                  <input type="checkbox" id={`tc-hidden-${i}`} checked={tc.isHidden}
                    onChange={e => updateTC(i, 'isHidden', e.target.checked)} />
                  Hidden test case
                </label>
                {form.testCases.length > 1 && (
                  <button className="btn btn-danger btn-sm" id={`del-tc-${i}`} onClick={() => removeTC(i)}
                    style={{ position: 'absolute', top: 10, right: 10 }}><FiTrash2 /></button>
                )}
              </div>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={addTC} id="add-tc"><FiPlus /> Add Test Case</button>
          </div>
        )}

        {activeSection === 'starter' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">JavaScript Starter Code</label>
              <textarea className="form-textarea" id="starter-js" rows={8}
                style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}
                value={form.starterCodeJs} onChange={e => setForm({ ...form, starterCodeJs: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Python Starter Code</label>
              <textarea className="form-textarea" id="starter-py" rows={8}
                style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}
                value={form.starterCodePy} onChange={e => setForm({ ...form, starterCodePy: e.target.value })} />
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 24 }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={loading} id="save-coding">
            {loading ? 'Saving...' : 'Save Problem'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminCodingPage() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchProblems = async (p = page) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/coding?page=${p}&limit=15`);
      setProblems(data.data);
      setTotal(data.total);
    } catch {
      toast.error('Failed to load problems');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProblems(); }, [page]);

  const handleSave = async (form) => {
    try {
      if (modal._id) {
        await api.put(`/coding/${modal._id}`, form);
        toast.success('Problem updated!');
      } else {
        await api.post('/coding', form);
        toast.success('Problem created!');
      }
      setModal(null);
      fetchProblems();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this problem?')) return;
    try {
      await api.delete(`/coding/${id}`);
      toast.success('Problem deleted');
      fetchProblems();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <AppLayout>
      {modal !== null && (
        <CodingFormModal
          initial={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
      <div className="page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ marginBottom: 4 }}>Manage Coding Problems</h1>
            <p>{total} total problems</p>
          </div>
          <button className="btn btn-primary" onClick={() => setModal('add')} id="add-coding-btn">
            <FiPlus /> Add Problem
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>#</th><th>Title</th><th>Difficulty</th><th>Branch</th><th>Company</th><th>Test Cases</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40 }}><div className="spinner" style={{ margin: '0 auto' }}></div></td></tr>
              ) : problems.map((p, i) => (
                <tr key={p._id}>
                  <td style={{ color: 'var(--text-muted)' }}>{(page - 1) * 15 + i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{p.title}</td>
                  <td><span className={`badge ${p.difficulty === 'Easy' ? 'badge-easy' : p.difficulty === 'Hard' ? 'badge-hard' : 'badge-medium'}`}>{p.difficulty}</span></td>
                  <td><span className="badge badge-primary">{p.branch}</span></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{p.company}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{p.testCases?.length || 0}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-secondary btn-sm" id={`edit-coding-${p._id}`}
                        onClick={async () => { const res = await api.get(`/coding/${p._id}`); setModal(res.data.data); }}>
                        <FiEdit />
                      </button>
                      <button className="btn btn-danger btn-sm" id={`del-coding-${p._id}`} onClick={() => handleDelete(p._id)}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20 }}>
          <button className="btn btn-secondary btn-sm" disabled={page <= 1} id="prev-coding-page" onClick={() => setPage(p => p - 1)}>← Prev</button>
          <span style={{ alignSelf: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Page {page} of {Math.ceil(total / 15)}</span>
          <button className="btn btn-secondary btn-sm" disabled={page >= Math.ceil(total / 15)} id="next-coding-page" onClick={() => setPage(p => p + 1)}>Next →</button>
        </div>
      </div>
    </AppLayout>
  );
}
