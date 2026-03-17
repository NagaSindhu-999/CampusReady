import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animated-bg" style={{
      minHeight: '100vh', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, position: 'relative', overflowY: 'auto', overflowX: 'hidden'
    }}>
      <div className="floating" style={{ position: 'absolute', width: 300, height: 300, background: 'var(--primary)', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.3, top: '-10%', left: '-5%' }}></div>
      <div className="floating" style={{ position: 'absolute', width: 400, height: 400, background: 'var(--secondary)', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.2, bottom: '-10%', right: '-5%', animationDelay: '2s' }}></div>
      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div className="text-center mb-3">
          <div style={{
            width: 64, height: 64, borderRadius: 16, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem', fontWeight: 800, color: 'white',
          }}><FaGraduationCap size={40} /></div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: 6 }}>Welcome Back</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            CampusReady
          </p>
        </div>

        {/* Form */}
        <div className="card" style={{ padding: 32 }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">
                <FiMail style={{ display: 'inline', marginRight: 6 }} />Email Address
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
                id="login-email"
              />
            </div>
            <div className="form-group">
              <label className="form-label">
                <FiLock style={{ display: 'inline', marginRight: 6 }} />Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  id="login-password"
                  style={{ paddingRight: 44 }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer',
                }}>
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              <div style={{ textAlign: 'right', marginTop: 6 }}>
                <Link to="/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--primary-light)' }}>
                  Forgot password?
                </Link>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading} id="login-submit">
              {loading ? <><div className="spinner spinner-sm"></div> Signing in...</> : 'Sign In'}
            </button>
          </form>

          <div className="divider-text mt-3 mb-3">
            <span>New to the portal?</span>
          </div>

          <Link to="/register" className="btn btn-secondary w-full" style={{ display: 'flex', justifyContent: 'center' }}>
            Create Account
          </Link>
        </div>

        <div className="text-center mt-2" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          CampusReady
        </div>
      </div>
    </div>
  );
}

