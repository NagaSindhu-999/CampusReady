import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { FiMessageSquare, FiFlag, FiStar } from 'react-icons/fi';

export default function FeedbackPage() {
  const navigate = useNavigate();
  const [type, setType] = useState('platform');
  const [form, setForm] = useState({ rating: 5, message: '', reportedQuestionType: 'mcq', reportedQuestionId: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.message.trim()) return toast.error('Please write your feedback message');
    setLoading(true);
    try {
      // Build payload, omitting empty ObjectId fields to avoid BSONError
      const payload = { type, rating: form.rating, message: form.message };
      if (type === 'question_report') {
        payload.reportedQuestionType = form.reportedQuestionType;
        if (form.reportedQuestionId.trim()) {
          payload.reportedQuestionId = form.reportedQuestionId.trim();
        }
      }
      await api.post('/feedback', payload);
      toast.success('Feedback submitted! Thank you for helping us improve.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="page">
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ marginBottom: 8 }}><FiMessageSquare style={{ display: 'inline', marginRight: 10 }} />Feedback</h1>
            <p>Help us improve the platform or report inaccurate questions.</p>
          </div>

          {/* Type tabs */}
          <div className="tabs" style={{ marginBottom: 24 }}>
            <button className={`tab ${type === 'platform' ? 'active' : ''}`} id="tab-platform"
              onClick={() => setType('platform')}>
              <FiStar style={{ display: 'inline', marginRight: 6 }} />Platform Feedback
            </button>
            <button className={`tab ${type === 'question_report' ? 'active' : ''}`} id="tab-report"
              onClick={() => setType('question_report')}>
              <FiFlag style={{ display: 'inline', marginRight: 6 }} />Report Question
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="card">
              {type === 'platform' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Your Rating</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <button key={star} type="button" id={`star-${star}`}
                          onClick={() => setForm({ ...form, rating: star })}
                          style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: '2rem', color: star <= form.rating ? 'var(--warning)' : 'var(--dark-3)',
                            transition: 'var(--transition)',
                          }}>
                          ★
                        </button>
                      ))}
                      <span style={{ alignSelf: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        ({form.rating}/5)
                      </span>
                    </div>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Your Feedback *</label>
                    <textarea className="form-textarea" id="feedback-msg" rows={5}
                      placeholder="What do you think about the portal? Any suggestions for improvement?"
                      value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                  </div>
                </>
              )}

              {type === 'question_report' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Question Type</label>
                    <div className="tabs">
                      <button type="button" className={`tab ${form.reportedQuestionType === 'mcq' ? 'active' : ''}`}
                        id="rpt-mcq" onClick={() => setForm({ ...form, reportedQuestionType: 'mcq' })}>
                        MCQ Question
                      </button>
                      <button type="button" className={`tab ${form.reportedQuestionType === 'coding' ? 'active' : ''}`}
                        id="rpt-coding" onClick={() => setForm({ ...form, reportedQuestionType: 'coding' })}>
                        Coding Problem
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Question ID (Optional)</label>
                    <input type="text" className="form-input" id="report-qid"
                      placeholder="Paste the question ID from the URL or leave blank"
                      value={form.reportedQuestionId}
                      onChange={e => setForm({ ...form, reportedQuestionId: e.target.value })} />
                    <p className="form-hint">You can find this in the browser URL when viewing the question</p>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Describe the Issue *</label>
                    <textarea className="form-textarea" id="report-msg" rows={5}
                      placeholder="What is wrong with this question? (incorrect answer, outdated content, typo, etc.)"
                      value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                  </div>
                </>
              )}

              <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
                <button type="submit" className="btn btn-primary btn-lg" disabled={loading} id="submit-feedback">
                  {loading ? 'Submitting...' : 'Submit Feedback'}
                </button>
                <button type="button" className="btn btn-secondary btn-lg" id="cancel-feedback"
                  onClick={() => navigate(-1)}>
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
