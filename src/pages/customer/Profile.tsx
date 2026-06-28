import React, { useState } from 'react';
import { Save, Lock, AlertCircle, CheckCircle, User, Mail, Phone } from 'lucide-react';
import CustomerLayout from '../../components/CustomerLayout';
import { useAuth } from '../../context/AuthContext';

const CustomerProfile: React.FC = () => {
  const { user, updateProfile, updatePassword } = useAuth();

  const [profForm, setProfForm] = useState({
    name:  user?.name || '',
    phone: user?.prefs?.phone || '',
  });
  const [pwForm, setPwForm] = useState({ current:'', next:'', confirm:'' });

  const [profMsg,   setProfMsg]   = useState<{ type:'success'|'error'; text:string }|null>(null);
  const [pwMsg,     setPwMsg]     = useState<{ type:'success'|'error'; text:string }|null>(null);
  const [savingProf,setSavingProf]= useState(false);
  const [savingPw,  setSavingPw]  = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProf(true); setProfMsg(null);
    try {
      await updateProfile({ name: profForm.name, phone: profForm.phone });
      setProfMsg({ type:'success', text:'Profil berhasil diperbarui!' });
    } catch (err: any) {
      setProfMsg({ type:'error', text: err?.message || 'Gagal memperbarui profil.' });
    } finally {
      setSavingProf(false);
    }
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);
    if (pwForm.next !== pwForm.confirm) {
      setPwMsg({ type:'error', text:'Kata sandi baru tidak cocok.' });
      return;
    }
    if (pwForm.next.length < 8) {
      setPwMsg({ type:'error', text:'Kata sandi minimal harus 8 karakter.' });
      return;
    }
    setSavingPw(true);
    try {
      await updatePassword(pwForm.next, pwForm.current);
      setPwMsg({ type:'success', text:'Kata sandi berhasil diubah!' });
      setPwForm({ current:'', next:'', confirm:'' });
    } catch (err: any) {
      setPwMsg({ type:'error', text: err?.message || 'Kata sandi saat ini salah.' });
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <CustomerLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">Profil Saya</h1>
          <p className="page-sub">Kelola informasi pribadi dan keamanan Anda.</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem', maxWidth:820 }}>

          {/* Personal info */}
          <div className="card">
            <div className="avatar-circle">
              {user?.name?.charAt(0).toUpperCase() ?? 'U'}
            </div>
            <h3 style={{ textAlign:'center', fontWeight:700, fontSize:'1rem', marginBottom:'1.35rem' }}>
              Informasi Pribadi
            </h3>

            {profMsg && (
              <div className={`alert alert-${profMsg.type} mb-4`}>
                {profMsg.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                {profMsg.text}
              </div>
            )}

            <form onSubmit={handleSaveProfile} style={{ display:'flex', flexDirection:'column', gap:'.9rem' }}>
              <div className="form-group">
                <label className="form-label">Nama Lengkap</label>
                <div className="input-wrapper">
                  <User size={15} className="input-icon" />
                  <input id="prof-name" type="text" className="form-input"
                    value={profForm.name}
                    onChange={e => setProfForm(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email (hanya baca)</label>
                <div className="input-wrapper">
                  <Mail size={15} className="input-icon" />
                  <input type="email" className="form-input" value={user?.email ?? ''}
                    readOnly style={{ opacity:.65, cursor:'not-allowed' }} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Nomor Telepon</label>
                <div className="input-wrapper">
                  <Phone size={15} className="input-icon" />
                  <input id="prof-phone" type="tel" className="form-input"
                    value={profForm.phone}
                    onChange={e => setProfForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
              <button id="prof-save" type="submit" className="btn btn-primary w-full" disabled={savingProf}>
                <Save size={15} />{savingProf ? 'Menyimpan…' : 'Simpan Perubahan'}
              </button>
            </form>
          </div>

          {/* Change password */}
          <div className="card">
            <div style={{ width:52, height:52, borderRadius:'50%', background:'rgba(108,99,255,.15)', border:'1px solid rgba(108,99,255,.3)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
              <Lock size={22} style={{ color:'var(--primary)' }} />
            </div>
            <h3 style={{ textAlign:'center', fontWeight:700, fontSize:'1rem', marginBottom:'1.35rem' }}>
              Ubah Kata Sandi
            </h3>

            {pwMsg && (
              <div className={`alert alert-${pwMsg.type} mb-4`}>
                {pwMsg.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                {pwMsg.text}
              </div>
            )}

            <form onSubmit={handleSavePassword} style={{ display:'flex', flexDirection:'column', gap:'.9rem' }}>
              <div className="form-group">
                <label className="form-label">Kata Sandi Saat Ini</label>
                <div className="input-wrapper">
                  <Lock size={15} className="input-icon" />
                  <input id="pw-current" type="password" className="form-input"
                    value={pwForm.current}
                    onChange={e => setPwForm(f => ({ ...f, current: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Kata Sandi Baru</label>
                <div className="input-wrapper">
                  <Lock size={15} className="input-icon" />
                  <input id="pw-new" type="password" className="form-input"
                    placeholder="Min. 8 karakter"
                    value={pwForm.next}
                    onChange={e => setPwForm(f => ({ ...f, next: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Konfirmasi Kata Sandi Baru</label>
                <div className="input-wrapper">
                  <Lock size={15} className="input-icon" />
                  <input id="pw-confirm" type="password" className="form-input"
                    value={pwForm.confirm}
                    onChange={e => setPwForm(f => ({ ...f, confirm: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <button id="pw-save" type="submit" className="btn btn-primary w-full" disabled={savingPw}>
                <Lock size={15} />{savingPw ? 'Mengubah…' : 'Ubah Kata Sandi'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default CustomerProfile;
