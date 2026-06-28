import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { account } from '../lib/appwrite';

const ForgotPassword: React.FC = () => {
  const [email,   setEmail]   = useState('');
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // Appwrite password recovery — redirects back to /reset-password
      await account.createRecovery(email, `${window.location.origin}/reset-password`);
      setSent(true);
    } catch (err: any) {
      setError(err?.message || 'Gagal mengirim email pemulihan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />

      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-name">Appointly</div>
        </div>

        {sent ? (
          <div style={{ textAlign:'center' }}>
            <div style={{ width:64, height:64, borderRadius:'50%', background:'rgba(16,185,129,.15)', border:'2px solid rgba(16,185,129,.3)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.25rem' }}>
              <CheckCircle size={28} style={{ color:'var(--success)' }} />
            </div>
            <h2 style={{ fontSize:'1.35rem', fontWeight:800, marginBottom:'.5rem' }}>Periksa email Anda</h2>
            <p style={{ color:'var(--text-2)', fontSize:'.88rem', marginBottom:'2rem', lineHeight:1.7 }}>
              Kami telah mengirimkan tautan pemulihan kata sandi ke <strong>{email}</strong>.
              Periksa kotak masuk Anda dan ikuti instruksi yang diberikan.
            </p>
            <Link to="/login" className="btn btn-primary w-full">
              Kembali ke Login
            </Link>
          </div>
        ) : (
          <>
            <h1 className="auth-title">Lupa kata sandi?</h1>
            <p className="auth-sub">
              Masukkan email Anda dan kami akan mengirimkan tautan pemulihan.
            </p>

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
                    id="forgot-email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button id="forgot-submit" type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                {loading ? 'Mengirim…' : 'Kirim Tautan Pemulihan'}
              </button>
            </form>

            <div className="auth-footer">
              <Link to="/login" style={{ color:'var(--text-2)', display:'inline-flex', alignItems:'center', gap:'.3rem' }}>
                <ArrowLeft size={14} /> Kembali ke login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
