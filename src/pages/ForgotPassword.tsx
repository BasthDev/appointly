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
      setError(err?.message || 'Failed to send recovery email. Please try again.');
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
            <h2 style={{ fontSize:'1.35rem', fontWeight:800, marginBottom:'.5rem' }}>Check your email</h2>
            <p style={{ color:'var(--text-2)', fontSize:'.88rem', marginBottom:'2rem', lineHeight:1.7 }}>
              We've sent a password recovery link to <strong>{email}</strong>. 
              Check your inbox and follow the instructions.
            </p>
            <Link to="/login" className="btn btn-primary w-full">
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            <h1 className="auth-title">Forgot password?</h1>
            <p className="auth-sub">
              Enter your email and we'll send you a recovery link.
            </p>

            {error && (
              <div className="alert alert-error mb-4">
                <AlertCircle size={16} style={{ flexShrink: 0 }} />
                {error}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Email address</label>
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
                {loading ? 'Sending…' : 'Send Recovery Link'}
              </button>
            </form>

            <div className="auth-footer">
              <Link to="/login" style={{ color:'var(--text-2)', display:'inline-flex', alignItems:'center', gap:'.3rem' }}>
                <ArrowLeft size={14} /> Back to login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
