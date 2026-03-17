import { useState, useEffect } from 'react';
import AppLayout from '../../components/AppLayout';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { FiCheck, FiX, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';

function ExRow({ exp, onApprove, onDelete }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <tr>
        <td>
          <div style={{ fontWeight: 600 }}>{exp.company}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{exp.authorName} · {exp.role}</div>
        </td>
        <td><span className="badge badge-primary">{exp.branch}</span></td>
        <td>
          <span className={`badge ${exp.verdict === 'Selected' ? 'badge-success' : exp.verdict === 'Rejected' ? 'badge-danger' : 'badge-warning'}`}>
            {exp.verdict}
          </span>
        </td>
        <td>
          <span className={`badge ${exp.isApproved ? 'badge-success' : 'badge-warning'}`}>
            {exp.isApproved ? 'Approved' : 'Pending'}
          </span>
        </td>
        <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {new Date(exp.createdAt).toLocaleDateString()}
        </td>
        <td>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-secondary btn-sm" id={`exp-expand-${exp._id}`} onClick={() => setOpen(!open)}>
              {open ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {!exp.isApproved && (
              <button className="btn btn-success btn-sm" id={`exp-approve-${exp._id}`} onClick={() => onApprove(exp._id, true)}>
                <FiCheck />
              </button>
            )}
            {exp.isApproved && (
              <button className="btn btn-secondary btn-sm" id={`exp-reject-${exp._id}`} onClick={() => onApprove(exp._id, false)}>
                <FiX />
              </button>
            )}
            <button className="btn btn-danger btn-sm" id={`exp-del-${exp._id}`} onClick={() => onDelete(exp._id)}>
              <FiTrash2 />
            </button>
          </div>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={6} style={{ padding: '16px 20px', background: 'var(--dark-3)' }}>
            {exp.rounds?.map((r, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <strong style={{ color: 'var(--primary-light)' }}>Round {i + 1}: {r.roundName}</strong>
                <p style={{ marginTop: 4, fontSize: '0.85rem', whiteSpace: 'pre-line' }}>{r.description}</p>
              </div>
            ))}
            {exp.tips && <div style={{ color: 'var(--warning)', fontSize: '0.85rem' }}>💡 Tips: {exp.tips}</div>}
          </td>
        </tr>
      )}
    </>
  );
}

export default function AdminExperiencesPage() {
  const [exps, setExps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all' | 'pending' | 'approved'

  const fetchExps = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: 50 });
      if (filter === 'pending') params.set('approved', 'false');
      if (filter === 'approved') params.set('approved', 'true');
      const { data } = await api.get(`/experiences/admin/all?${params}`);
      setExps(data.data);
    } catch {
      toast.error('Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchExps(); }, [filter]);

  const handleApprove = async (id, approved) => {
    try {
      await api.patch(`/experiences/${id}/approve`, { isApproved: approved });
      toast.success(approved ? 'Experience approved!' : 'Experience unpublished');
      fetchExps();
    } catch {
      toast.error('Action failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this experience?')) return;
    try {
      await api.delete(`/experiences/${id}`);
      toast.success('Deleted');
      fetchExps();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <AppLayout>
      <div className="page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h1>Manage Experiences</h1>
          <div className="tabs">
            {['all', 'pending', 'approved'].map(f => (
              <button key={f} className={`tab ${filter === f ? 'active' : ''}`} id={`exp-filter-${f}`}
                onClick={() => setFilter(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Company / Author</th><th>Branch</th><th>Verdict</th><th>Status</th><th>Date</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40 }}><div className="spinner" style={{ margin: '0 auto' }}></div></td></tr>
              ) : exps.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No experiences found</td></tr>
              ) : exps.map(exp => (
                <ExRow key={exp._id} exp={exp} onApprove={handleApprove} onDelete={handleDelete} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
