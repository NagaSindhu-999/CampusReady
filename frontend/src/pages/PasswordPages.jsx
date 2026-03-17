import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiCheckCircle } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

export function ForgotPasswordPage() {
  const [step, setStep] = useState('email'); // 'email' | 'otp' | 'reset' | 'success'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setStep('otp');
      toast.success('OTP sent to your email');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/verify-reset-otp', { email, otp });
      setStep('reset');
      toast.success('OTP verified!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid or expired OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (password !== confirm) return toast.error('Passwords do not match');
    if (password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await api.post('/auth/reset-password', { email, otp, password });
      setStep('success');
      toast.success('Password reset successful!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dark)', padding: 24, overflowY: 'auto', overflowX: 'hidden' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div className="text-center mb-4">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: 'linear-gradient(135deg, #7c3aed, #0ea5e9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.2rem', fontWeight: 800, color: 'white',
              boxShadow: '0 6px 20px rgba(124,58,237,0.35)',
            }}>
              <FaGraduationCap size={28} />
            </div>
            <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: 0, fontWeight: 800 }}>CampusReady</h1>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>CampusReady</p>
        </div>

        <div className="card" style={{ padding: '40px 32px' }}>
          {step === 'email' && (
            <>
              <h2 style={{ marginBottom: 12, textAlign: 'center' }}>Forgot Password</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', marginBottom: 24 }}>
                Enter your registered email to receive a 6-digit OTP
              </p>
              <form onSubmit={handleRequestOTP}>
                <div className="form-group">
                  <label className="form-label"><FiMail style={{ display: 'inline', marginRight: 6 }} />Email Address</label>
                  <input type="email" className="form-input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                  {loading ? 'Sending...' : 'Send OTP'}
                </button>
              </form>
            </>
          )}

          {step === 'otp' && (
            <>
              <h2 style={{ marginBottom: 12, textAlign: 'center' }}>Verify OTP</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', marginBottom: 24 }}>
                We've sent a code to <b>{email}</b>
              </p>
              <form onSubmit={handleVerifyOTP}>
                <div className="form-group">
                  <label className="form-label">6-Digit OTP</label>
                  <input type="text" className="form-input" placeholder="000000" maxLength={6}
                    style={{ letterSpacing: 8, textAlign: 'center', fontSize: '1.5rem', fontWeight: 700 }}
                    value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))} required />
                </div>
                <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </button>
                <div className="text-center mt-3">
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStep('email')}>Change Email</button>
                </div>
              </form>
            </>
          )}

          {step === 'reset' && (
            <>
              <h2 style={{ marginBottom: 12, textAlign: 'center' }}>New Password</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', marginBottom: 24 }}>
                Set a strong password for your account
              </p>
              <form onSubmit={handleResetPassword}>
                <div className="form-group">
                  <label className="form-label"><FiLock style={{ display: 'inline', marginRight: 6 }} />New Password</label>
                  <input type="password" className="form-input" placeholder="Min 6 characters" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label"><FiLock style={{ display: 'inline', marginRight: 6 }} />Confirm Password</label>
                  <input type="password" className="form-input" placeholder="Repeat password" value={confirm} onChange={e => setConfirm(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                  {loading ? 'Resetting...' : 'Update Password'}
                </button>
              </form>
            </>
          )}

          {step === 'success' && (
            <div className="text-center">
              <FiCheckCircle style={{ fontSize: '4rem', color: 'var(--success)', marginBottom: 20 }} />
              <h2 style={{ marginBottom: 12 }}>Success!</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Your password has been reset. You can now login with your new credentials.</p>
              <Link to="/login" className="btn btn-primary w-full btn-lg">Back to Login</Link>
            </div>
          )}

          {step !== 'success' && (
            <div className="text-center mt-4">
              <Link to="/login" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>← Back to Login</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ResetPasswordPage() {
  return <ForgotPasswordPage />; // Redirect or same component for legacy links
}
