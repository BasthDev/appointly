import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name:'', email:'', phone:'', password:'', confirm:'' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Kata sandi konfirmasi tidak cocok.');
      return;
    }
    if (form.password.length < 8) {
      setError('Kata sandi minimal harus 8 karakter.');
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.phone, form.password);
      navigate('/customer/dashboard', { replace: true });
    } catch (err: any) {
      const msg = err?.message ?? '';
      if (msg.includes('already exists') || msg.includes('conflict')) {
        setError('Akun dengan email ini sudah terdaftar.');
      } else {
        setError(msg || 'Pendaftaran gagal. Silakan coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />

      <div className="auth-card" style={{ maxWidth: '460px' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', fontSize: '.84rem', color: 'var(--text-2)' }}>
            <ArrowLeft size={14} /> Kembali ke Beranda
          </Link>
        </div>

        <div className="auth-brand">
          <div className="auth-brand-name">Appointly</div>
          <div className="auth-brand-tag">Bergabunglah dengan ratusan pelanggan puas</div>
        </div>

        <h1 className="auth-title">Buat akun Anda</h1>
        <p className="auth-sub">Mulai lakukan pemesanan jasa dalam hitungan menit</p>

        {error && (
          <div className="alert alert-error mb-4">
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nama Lengkap</label>
            <div className="input-wrapper">
              <User size={16} className="input-icon" />
              <input id="reg-name" type="text" className="form-input" placeholder="John Doe"
                value={form.name} onChange={set('name')} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Alamat Email</label>
            <div className="input-wrapper">
              <Mail size={16} className="input-icon" />
              <input id="reg-email" type="email" className="form-input" placeholder="nama@email.com"
                value={form.email} onChange={set('email')} required autoComplete="email" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Nomor Telepon</label>
            <div className="input-wrapper">
              <Phone size={16} className="input-icon" />
              <input id="reg-phone" type="tel" className="form-input" placeholder="+62 812-3456-7890"
                value={form.phone} onChange={set('phone')} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Kata Sandi (Password)</label>
            <div className="input-wrapper">
              <Lock size={16} className="input-icon" />
              <input id="reg-password" type={show ? 'text' : 'password'} className="form-input"
                placeholder="Minimal 8 karakter" value={form.password} onChange={set('password')}
                required style={{ paddingRight:'3rem' }} autoComplete="new-password" />
              <button type="button" onClick={() => setShow(s => !s)}
                style={{ position:'absolute', right:'.9rem', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-3)', cursor:'pointer' }}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Konfirmasi Kata Sandi</label>
            <div className="input-wrapper">
              <Lock size={16} className="input-icon" />
              <input id="reg-confirm" type="password" className="form-input"
                placeholder="Ulangi kata sandi Anda" value={form.confirm} onChange={set('confirm')}
                required autoComplete="new-password" />
            </div>
          </div>

          <button id="reg-submit" type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
            {loading ? 'Mendaftarkan…' : 'Daftar Sekarang'}
          </button>
        </form>

        <div className="auth-footer">
          Sudah memiliki akun?{' '}
          <Link to="/login" style={{ color:'var(--primary)', fontWeight:600 }}>Masuk</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
