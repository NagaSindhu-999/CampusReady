import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { FiClock, FiCheck, FiX, FiChevronLeft, FiChevronRight, FiFlag } from 'react-icons/fi';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function MCQTestPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { questions = [], filters = {}, timed = false } = location.state || {};
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timed ? questions.length * 45 : null);
  const [reviewMode, setReviewMode] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!questions.length) { navigate('/mcq'); return; }
    if (timed && !submitted) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current); handleSubmit(true); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, []);

  const handleAnswer = (optIndex) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [current]: optIndex }));
  };

  const handleSubmit = useCallback(async (auto = false) => {
    if (loading) return;
    clearInterval(timerRef.current);
    setLoading(true);
    try {
      const payload = questions.map((q, i) => ({
        questionId: q._id,
        selectedOption: answers[i] !== undefined ? answers[i] : -1,
      }));
      const { data } = await api.post('/mcq/submit', { answers: payload });
      setResults(data);
      setSubmitted(true);
      // Save progress
      await api.post('/progress/mcq-session', {
        filter: filters,
        questions: questions.map(q => q._id),
        attempts: payload.map((a, i) => ({
          questionId: a.questionId,
          selectedOption: a.selectedOption,
          isCorrect: data.results[i]?.isCorrect || false,
        })),
        score: data.score,
        timeTaken: timed ? questions.length * 45 - (timeLeft || 0) : 0,
      }).catch(() => {});
      if (auto) toast('⏱️ Time up! Test auto-submitted.', { icon: '⏰' });
    } catch {
      toast.error('Submission failed');
    } finally {
      setLoading(false);
    }
  }, [questions, answers, filters, timed, timeLeft, loading]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  if (!questions.length) return null;

  const q = questions[current];
  const answered = Object.keys(answers).length;

  // Results screen
  if (submitted && !reviewMode && results) {
    const pct = results.percentage;
    return (
      <AppLayout>
        <div className="page">
          <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: 16 }}>{pct >= 70 ? '🎉' : pct >= 40 ? '👍' : '📚'}</div>
            <h1 style={{ marginBottom: 8 }}>Test Completed!</h1>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, margin: '32px 0',
            }}>
              {[
                { label: 'Score', value: `${results.score}/${results.total}`, color: 'var(--primary)' },
                { label: 'Percentage', value: `${pct}%`, color: pct >= 70 ? 'var(--success)' : pct >= 40 ? 'var(--warning)' : 'var(--danger)' },
                { label: 'Incorrect', value: results.total - results.score, color: 'var(--danger)' },
              ].map(s => (
                <div key={s.label} className="card text-center">
                  <div style={{ fontSize: '2.2rem', fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="progress-bar" style={{ height: 12, marginBottom: 24 }}>
              <div className="progress-fill" style={{ width: `${pct}%` }}></div>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={() => setReviewMode(true)} id="review-btn">
                Review Answers
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => navigate('/mcq')} id="back-mcq">
                New Test
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => navigate('/dashboard')} id="back-dashboard">
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Review mode
  if (reviewMode && results) {
    return (
      <AppLayout>
        <div className="page">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2>Answer Review</h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge badge-success">✓ {results.score} Correct</span>
              <span className="badge badge-danger">✗ {results.total - results.score} Wrong</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {results.results.map((r, i) => (
              <div key={i} className="card" style={{ borderColor: r.isCorrect ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
                  <span className="badge" style={{ flexShrink: 0, background: 'var(--dark-3)', color: 'var(--text-muted)' }}>Q{i + 1}</span>
                  <p style={{ color: 'var(--text)', margin: 0, fontWeight: 500 }}>{r.question}</p>
                  {r.isCorrect
                    ? <FiCheck style={{ color: 'var(--success)', flexShrink: 0 }} />
                    : <FiX style={{ color: 'var(--danger)', flexShrink: 0 }} />}
                </div>
                {r.options?.map((opt, oi) => (
                  <div key={oi} className="mcq-option" style={{
                    cursor: 'default', marginBottom: 8, padding: '10px 14px',
                    borderColor: oi === r.correctOption ? 'var(--success)' :
                      (oi === r.selectedOption && !r.isCorrect) ? 'var(--danger)' : 'var(--dark-3)',
                    background: oi === r.correctOption ? 'rgba(16,185,129,0.08)' :
                      (oi === r.selectedOption && !r.isCorrect) ? 'rgba(239,68,68,0.08)' : 'transparent',
                  }}>
                    <span className="option-letter">{LETTERS[oi]}</span>
                    {opt}
                    {oi === r.correctOption && <FiCheck style={{ marginLeft: 'auto', color: 'var(--success)' }} />}
                    {oi === r.selectedOption && !r.isCorrect && <FiX style={{ marginLeft: 'auto', color: 'var(--danger)' }} />}
                  </div>
                ))}
                {r.explanation && (
                  <div style={{ marginTop: 10, padding: '10px 14px', background: 'rgba(99,102,241,0.1)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    💡 <strong>Explanation:</strong> {r.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <button className="btn btn-primary" onClick={() => navigate('/mcq')} id="review-done">Done — Start New Test</button>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Test screen
  return (
    <AppLayout>
      <div className="page">
        {/* Top bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 20, padding: '14px 20px', background: 'var(--dark-2)',
          borderRadius: 'var(--radius)', border: '1px solid var(--glass-border)',
        }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontWeight: 700 }}>Q {current + 1}</span>
            <span style={{ color: 'var(--text-muted)' }}>of {questions.length}</span>
            <span className={`badge ${q.difficulty === 'Easy' ? 'badge-easy' : q.difficulty === 'Hard' ? 'badge-hard' : 'badge-medium'}`}>
              {q.difficulty}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {timed && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: timeLeft < 60 ? 'var(--danger)' : 'var(--warning)', fontWeight: 700, fontSize: '1.1rem' }}>
                <FiClock />{formatTime(timeLeft)}
              </div>
            )}
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{answered}/{questions.length} answered</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="progress-bar" style={{ marginBottom: 24 }}>
          <div className="progress-fill" style={{ width: `${((current + 1) / questions.length) * 100}%` }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: 20 }}>
          {/* Question */}
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, lineHeight: 1.6, color: 'var(--text)' }}>
                {q.question}
              </div>
              {q.topic && <div style={{ marginTop: 8 }}><span className="badge badge-primary">{q.topic}</span></div>}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.options.map((opt, oi) => (
                <div
                  key={oi}
                  id={`option-${oi}`}
                  className={`mcq-option ${answers[current] === oi ? 'selected' : ''}`}
                  onClick={() => handleAnswer(oi)}
                >
                  <span className="option-letter" style={{
                    background: answers[current] === oi ? 'var(--primary)' : 'var(--dark-3)',
                    color: answers[current] === oi ? 'white' : 'var(--text-muted)',
                  }}>{LETTERS[oi]}</span>
                  {opt.text || opt}
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button className="btn btn-secondary" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0} id="prev-q">
                <FiChevronLeft /> Previous
              </button>
              {current < questions.length - 1 ? (
                <button className="btn btn-primary" onClick={() => setCurrent(c => c + 1)} id="next-q">
                  Next <FiChevronRight />
                </button>
              ) : (
                <button className="btn btn-success btn-lg" onClick={() => handleSubmit(false)} disabled={loading} id="submit-test">
                  <FiFlag /> {loading ? 'Submitting...' : 'Submit Test'}
                </button>
              )}
            </div>
          </div>

          {/* Question palette */}
          <div className="card" style={{ height: 'fit-content', position: 'sticky', top: 24 }}>
            <h4 style={{ marginBottom: 12 }}>Question Palette</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
              {questions.map((_, i) => (
                <button
                  key={i}
                  id={`palette-${i}`}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: 36, height: 36, borderRadius: 6, border: 'none', cursor: 'pointer',
                    fontWeight: 700, fontSize: '0.85rem', transition: 'var(--transition)',
                    background: i === current ? 'var(--primary)' :
                      answers[i] !== undefined ? 'rgba(16,185,129,0.3)' : 'var(--dark-3)',
                    color: i === current ? 'white' :
                      answers[i] !== undefined ? '#10b981' : 'var(--text-muted)',
                    outline: i === current ? '2px solid var(--primary-light)' : 'none',
                    outlineOffset: 2,
                  }}
                >{i + 1}</button>
              ))}
            </div>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, background: 'rgba(16,185,129,0.3)', border: '1px solid #10b981' }}></div>
                Answered ({answered})
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, background: 'var(--dark-3)' }}></div>
                Not Answered ({questions.length - answered})
              </div>
            </div>
            {answered === questions.length && (
              <button className="btn btn-success w-full mt-2" onClick={() => handleSubmit(false)} disabled={loading} id="submit-palette">
                <FiFlag /> Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
