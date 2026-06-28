import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form,    setForm]    = useState({ email: '', password: '' });
  const [show,    setShow]    = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      const prefs = (await import('../lib/appwrite')).account.get();
      prefs.then(u => {
        const role = (u as any).prefs?.role;
        navigate(role === 'admin' ? '/admin/dashboard' : '/customer/dashboard', { replace: true });
      }).catch(() => navigate('/customer/dashboard', { replace: true }));
    } catch (err: any) {
      const msg = err?.message ?? '';
      if (msg.includes('Invalid credentials') || msg.includes('invalid')) {
        setError('Email atau password salah. Silakan coba lagi.');
      } else {
        setError(msg || 'Gagal masuk. Silakan coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />

      <div className="auth-card">
        <div style={{ marginBottom: '1.25rem' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', fontSize: '.84rem', color: 'var(--text-2)' }}>
            <ArrowLeft size={14} /> Kembali ke Beranda
          </Link>
        </div>

        <div className="auth-brand">
          <div className="auth-brand-name">Appointly</div>
          <div className="auth-brand-tag">Pesan lebih pintar, hidup lebih mudah</div>
        </div>

        <h1 className="auth-title">Selamat datang kembali</h1>
        <p className="auth-sub">Masuk ke akun Anda untuk melanjutkan</p>

        {error && (
          <div className="alert alert-error mb-4">
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Alamat Email</label>
            <div className="input-wrapper">
              <Mail size={16} className="input-icon" />
              <input
                id="login-email"
                type="email"
                className="form-input"
                placeholder="nama@email.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Kata Sandi (Password)</label>
            <div className="input-wrapper">
              <Lock size={16} className="input-icon" />
              <input
                id="login-password"
                type={show ? 'text' : 'password'}
                className="form-input"
                placeholder="Masukkan kata sandi"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
                autoComplete="current-password"
                style={{ paddingRight: '3rem' }}
              />
              <button
                type="button"
                onClick={() => setShow(s => !s)}
                style={{ position:'absolute', right:'.9rem', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-3)', cursor:'pointer' }}
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div style={{ textAlign:'right', marginTop:'-.25rem' }}>
            <Link to="/forgot-password" style={{ fontSize:'.82rem', color:'var(--primary)' }}>
              Lupa kata sandi?
            </Link>
          </div>

          <button id="login-submit" type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
            {loading ? 'Masuk…' : 'Masuk'}
          </button>
        </form>

        <div className="auth-footer">
          Belum punya akun?{' '}
          <Link to="/register" style={{ color:'var(--primary)', fontWeight:600 }}>Daftar sekarang</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
