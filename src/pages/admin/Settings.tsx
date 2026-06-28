import React, { useState, useEffect } from 'react';
import { Save, CheckCircle, AlertCircle, Building2, Phone, Mail, MapPin, Clock } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

const KEY = 'appointly_settings';

interface Settings {
  businessName: string;
  phone:        string;
  email:        string;
  address:      string;
  openingHours: string;
}

const DEFAULTS: Settings = {
  businessName: 'Appointly',
  phone:        '+1 (555) 000-0000',
  email:        'contact@appointly.com',
  address:      '123 Main St, City, Country',
  openingHours: 'Mon–Fri: 9:00 AM – 6:00 PM',
};

const load = (): Settings => {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { return DEFAULTS; }
};

const AdminSettings: React.FC = () => {
  const [form,    setForm]    = useState<Settings>(load);
  const [saved,   setSaved]   = useState(false);
  const [error,   setError]   = useState('');

  const set = (k: keyof Settings) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSaved(false);
    try {
      localStorage.setItem(KEY, JSON.stringify(form));
      setSaved(true);
      setTimeout(() => setSaved(false), 3500);
    } catch {
      setError('Gagal menyimpan pengaturan.');
    }
  };

  const FIELDS = [
    { key:'businessName', label:'Nama Bisnis',  icon:Building2, type:'text',  placeholder:'Appointly'          },
    { key:'phone',        label:'Nomor Telepon',   icon:Phone,     type:'tel',   placeholder:'+62 812-3456-7890'  },
    { key:'email',        label:'Email Kontak',  icon:Mail,      type:'email', placeholder:'contact@appointly.com' },
    { key:'address',      label:'Alamat',        icon:MapPin,    type:'text',  placeholder:'123 Jalan Utama, Kota'   },
    { key:'openingHours', label:'Jam Operasional',  icon:Clock,     type:'text',  placeholder:'Sen–Jum: 09.00 – 18.00' },
  ] as const;

  return (
    <AdminLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">Pengaturan</h1>
          <p className="page-sub">Konfigurasikan informasi bisnis Anda yang ditampilkan di situs publik.</p>
        </div>

        <div style={{ maxWidth:580 }}>
          {saved && (
            <div className="alert alert-success mb-6">
              <CheckCircle size={15} /> Pengaturan berhasil disimpan!
            </div>
          )}
          {error && (
            <div className="alert alert-error mb-4"><AlertCircle size={15} />{error}</div>
          )}

          <form className="card" onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
            <h3 style={{ fontWeight:700, fontSize:'1rem', marginBottom:'.25rem' }}>Informasi Bisnis</h3>
            <div className="divider" style={{ margin:0 }} />

            {FIELDS.map(({ key, label, icon:Icon, type, placeholder }) => (
              <div key={key} className="form-group">
                <label className="form-label">{label}</label>
                <div className="input-wrapper">
                  <Icon size={15} className="input-icon" />
                  <input
                    id={`settings-${key}`}
                    type={type}
                    className="form-input"
                    placeholder={placeholder}
                    value={form[key as keyof Settings]}
                    onChange={set(key as keyof Settings)}
                  />
                </div>
              </div>
            ))}

            <div className="divider" style={{ margin:'.25rem 0' }} />

            {/* Appwrite Config (read-only display) */}
            <div>
              <h3 style={{ fontWeight:700, fontSize:.95+'rem', marginBottom:'.75rem' }}>Konfigurasi Appwrite</h3>
              {[
                { k:'Endpoint',   v: import.meta.env.VITE_APPWRITE_ENDPOINT   || 'Belum diatur' },
                { k:'Project ID', v: import.meta.env.VITE_APPWRITE_PROJECT_ID || 'Belum diatur' },
                { k:'Database',   v: import.meta.env.VITE_APPWRITE_DATABASE_ID || 'appointly_db' },
              ].map(({ k, v }) => (
                <div key={k} className="review-row" style={{ marginBottom:'.4rem' }}>
                  <span className="review-key" style={{ fontSize:'.8rem' }}>{k}</span>
                  <span style={{ fontSize:'.8rem', color: v === 'Belum diatur' ? 'var(--error)' : 'var(--success)', fontWeight:600, fontFamily:'monospace' }}>
                    {v === 'Belum diatur' ? '⚠ ' : '✔ '}{v.length > 32 ? v.slice(0, 32) + '…' : v}
                  </span>
                </div>
              ))}
            </div>

            <button id="settings-save" type="submit" className="btn btn-primary w-full" style={{ marginTop:'.5rem' }}>
              <Save size={15} /> Simpan Pengaturan
            </button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
