import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

const BRANCHES = ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

export default function RegisterPage() {
  const [step] = useState(1); // 1 = form, 2 = OTP
  const [form, setForm] = useState({ name: '', email: '', password: '', branch: 'CSE/IT', rollNumber: '' });
  const [otp, setOtp] = useState('');
  const [userId] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/verify-otp', { userId, otp });
      toast.success('Email verified! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      await api.post('/auth/resend-otp', { userId });
      toast.success('New OTP sent!');
    } catch {
      toast.error('Failed to resend OTP');
    }
  };

  return (
    <div className="animated-bg" style={{
      minHeight: '100vh', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, position: 'relative', overflowY: 'auto', overflowX: 'hidden'
    }}>
      <div className="floating" style={{ position: 'absolute', width: 350, height: 350, background: 'var(--secondary)', borderRadius: '50%', filter: 'blur(110px)', opacity: 0.25, top: '5%', right: '-10%' }}></div>
      <div className="floating" style={{ position: 'absolute', width: 300, height: 300, background: 'var(--primary)', borderRadius: '50%', filter: 'blur(90px)', opacity: 0.2, bottom: '-5%', left: '-5%', animationDelay: '2s' }}></div>
      <div style={{ width: '100%', maxWidth: 480, position: 'relative', zIndex: 10 }}>
        <div className="text-center mb-3">
          <div style={{
            width: 64, height: 64, borderRadius: 16, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem', fontWeight: 800, color: 'white',
          }}><FaGraduationCap size={40} /></div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: 6 }}>
            {step === 1 ? 'Create Account' : 'Verify Email'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {step === 1 ? 'Join CampusReady' : `Enter the 6-digit OTP sent to ${form.email}`}
          </p>
        </div>

        <div className="card" style={{ padding: 32 }}>
          {step === 1 ? (
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label className="form-label"><FiUser style={{ display: 'inline', marginRight: 6 }} />Full Name</label>
                <input type="text" className="form-input" placeholder="Your full name" id="reg-name"
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label"><FiMail style={{ display: 'inline', marginRight: 6 }} />Email Address</label>
                <input type="email" className="form-input" placeholder="you@example.com" id="reg-email"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Branch</label>
                  <select className="form-select" value={form.branch} id="reg-branch"
                    onChange={e => setForm({ ...form, branch: e.target.value })}>
                    {BRANCHES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Roll Number</label>
                  <input type="text" className="form-input" placeholder="20CS001" id="reg-roll"
                    value={form.rollNumber} onChange={e => setForm({ ...form, rollNumber: e.target.value })} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label"><FiLock style={{ display: 'inline', marginRight: 6 }} />Password</label>
                <div style={{ position: 'relative' }}>
                  <input type={showPass ? 'text' : 'password'} className="form-input" placeholder="Min 6 characters" id="reg-password"
                    value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required style={{ paddingRight: 44 }} />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{
                    position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer',
                  }}>{showPass ? <FiEyeOff /> : <FiEye />}</button>
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading} id="reg-submit">
                {loading ? <><div className="spinner spinner-sm"></div> Registering...</> : 'Create Account'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP}>
              <div className="form-group">
                <label className="form-label">Enter OTP</label>
                <input type="text" className="form-input" placeholder="6-digit OTP" id="otp-input"
                  value={otp} onChange={e => setOtp(e.target.value)} maxLength={6}
                  style={{ fontSize: '1.5rem', letterSpacing: '8px', textAlign: 'center' }} required />
                <p className="form-hint">OTP is valid for 10 minutes</p>
              </div>
              <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading} id="otp-submit">
                {loading ? <><div className="spinner spinner-sm"></div> Verifying...</> : 'Verify OTP'}
              </button>
              <div className="text-center mt-2">
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleResendOTP}>
                  Resend OTP
                </button>
              </div>
            </form>
          )}

          {step === 1 && (
            <>
              <div className="divider-text mt-3 mb-3"><span>Already have an account?</span></div>
              <Link to="/login" className="btn btn-secondary w-full" style={{ display: 'flex', justifyContent: 'center' }}>
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
