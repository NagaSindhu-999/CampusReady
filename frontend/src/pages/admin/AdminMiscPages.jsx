import { useState, useEffect } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { FiTrash2, FiCheck } from 'react-icons/fi';

export function AdminFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: 50 });
      if (filter !== 'all') params.set('status', filter);
      const { data } = await api.get(`/feedback?${params}`);
      setFeedbacks(data.data);
    } catch {
      toast.error('Failed to load feedback');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFeedback(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/feedback/${id}/status`, { status });
      toast.success(`Marked as ${status}`);
      fetchFeedback();
    } catch {
      toast.error('Failed');
    }
  };

  const deleteFeedback = async (id) => {
    if (!window.confirm('Delete this feedback?')) return;
    try {
      await api.delete(`/feedback/${id}`);
      toast.success('Deleted');
      fetchFeedback();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <AppLayout>
      <div className="page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1>Feedback & Reports</h1>
          <div className="tabs">
            {['pending', 'reviewed', 'resolved', 'all'].map(f => (
              <button key={f} className={`tab ${filter === f ? 'active' : ''}`} id={`fb-filter-${f}`}
                onClick={() => setFilter(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : feedbacks.length === 0 ? (
          <div className="empty-state"><p>No {filter} feedback found.</p></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {feedbacks.map(fb => (
              <div key={fb._id} className="card" style={{ padding: '20px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                      <span className={`badge ${fb.type === 'question_report' ? 'badge-danger' : 'badge-primary'}`}>
                        {fb.type === 'question_report' ? '🚩 Question Report' : '💬 Platform Feedback'}
                      </span>
                      <span className={`badge ${fb.status === 'pending' ? 'badge-warning' : fb.status === 'resolved' ? 'badge-success' : 'badge-primary'}`}>
                        {fb.status}
                      </span>
                      {fb.rating && <span className="badge" style={{ background: 'var(--dark-3)', color: 'var(--warning)' }}>{'★'.repeat(fb.rating)} {fb.rating}/5</span>}
                    </div>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text)', marginBottom: 8 }}>{fb.message}</p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      By {fb.authorName} · {new Date(fb.createdAt).toLocaleDateString()}
                      {fb.reportedQuestionId && <span> · Question: {fb.reportedQuestionId}</span>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    {fb.status === 'pending' && (
                      <button className="btn btn-secondary btn-sm" id={`fb-review-${fb._id}`}
                        onClick={() => updateStatus(fb._id, 'reviewed')}>Review</button>
                    )}
                    {fb.status !== 'resolved' && (
                      <button className="btn btn-success btn-sm" id={`fb-resolve-${fb._id}`}
                        onClick={() => updateStatus(fb._id, 'resolved')}><FiCheck /> Resolve</button>
                    )}
                    <button className="btn btn-danger btn-sm" id={`fb-del-${fb._id}`}
                      onClick={() => deleteFeedback(fb._id)}><FiTrash2 /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/users')
      .then(res => setUsers(res.data.data))
      .catch(() => toast.error('Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppLayout>
      <div className="page">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ marginBottom: 4 }}>Registered Students</h1>
          <p>{users.length} students registered</p>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>#</th><th>Name</th><th>Email</th><th>Branch</th><th>Roll No</th><th>Verified</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40 }}><div className="spinner" style={{ margin: '0 auto' }}></div></td></tr>
              ) : users.map((u, i) => (
                <tr key={u._id}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{u.email}</td>
                  <td><span className="badge badge-primary">{u.branch}</span></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{u.rollNumber || '—'}</td>
                  <td>
                    <span className={`badge ${u.isVerified ? 'badge-success' : 'badge-warning'}`}>
                      {u.isVerified ? '✓ Verified' : 'Unverified'}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', type: 'company', description: '' });

  const fetchCats = async () => {
    try {
      const { data } = await api.get('/admin/categories');
      setCategories(data.data);
    } catch {
      toast.error('Failed to load');
    }
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { fetchCats(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error('Category name is required');
    try {
      await api.post('/admin/categories', form);
      toast.success('Category added!');
      setForm({ name: '', type: form.type, description: '' });
      fetchCats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Add failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await api.delete(`/admin/categories/${id}`);
      toast.success('Deleted');
      fetchCats();
    } catch {
      toast.error('Delete failed');
    }
  };

  const branches = categories.filter(c => c.type === 'branch');
  const companies = categories.filter(c => c.type === 'company');

  return (
    <AppLayout>
      <div className="page">
        <h1 style={{ marginBottom: 24 }}>Manage Categories</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20 }}>
          {/* Add form */}
          <div className="card" style={{ height: 'fit-content' }}>
            <h3 style={{ marginBottom: 20 }}>Add Category</h3>
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label className="form-label">Type</label>
                <div className="tabs">
                  <button type="button" className={`tab ${form.type === 'company' ? 'active' : ''}`}
                    id="cat-company" onClick={() => setForm({ ...form, type: 'company' })}>Company</button>
                  <button type="button" className={`tab ${form.type === 'branch' ? 'active' : ''}`}
                    id="cat-branch" onClick={() => setForm({ ...form, type: 'branch' })}>Branch</button>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input type="text" className="form-input" id="cat-name" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Amazon" />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input type="text" className="form-input" id="cat-desc" value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-primary w-full" id="add-cat-btn">Add Category</button>
            </form>
          </div>

          {/* List */}
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <h3 style={{ marginBottom: 16 }}>🏢 Companies ({companies.length})</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {companies.map(c => (
                  <div key={c._id} style={{
                    display: 'flex', alignItems: 'center', gap: 6, background: 'var(--dark-3)',
                    padding: '6px 10px', borderRadius: 8,
                  }}>
                    <span style={{ fontSize: '0.85rem' }}>{c.name}</span>
                    <button className="btn btn-danger btn-sm" style={{ padding: '2px 6px' }} id={`del-cat-${c._id}`}
                      onClick={() => handleDelete(c._id)}><FiTrash2 style={{ width: 12 }} /></button>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>🎓 Branches ({branches.length})</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {branches.map(c => (
                  <div key={c._id} style={{
                    display: 'flex', alignItems: 'center', gap: 6, background: 'var(--dark-3)',
                    padding: '6px 10px', borderRadius: 8,
                  }}>
                    <span className="badge badge-primary">{c.name}</span>
                    <button className="btn btn-danger btn-sm" style={{ padding: '2px 6px' }} id={`del-branch-${c._id}`}
                      onClick={() => handleDelete(c._id)}><FiTrash2 style={{ width: 12 }} /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
