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
      setError('Failed to save settings.');
    }
  };

  const FIELDS = [
    { key:'businessName', label:'Business Name',  icon:Building2, type:'text',  placeholder:'Appointly'          },
    { key:'phone',        label:'Phone Number',   icon:Phone,     type:'tel',   placeholder:'+1 (555) 000-0000'  },
    { key:'email',        label:'Contact Email',  icon:Mail,      type:'email', placeholder:'contact@appointly.com' },
    { key:'address',      label:'Address',        icon:MapPin,    type:'text',  placeholder:'123 Main St, City'   },
    { key:'openingHours', label:'Opening Hours',  icon:Clock,     type:'text',  placeholder:'Mon–Fri: 9 AM – 6 PM' },
  ] as const;

  return (
    <AdminLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">Settings</h1>
          <p className="page-sub">Configure your business information displayed on the public site.</p>
        </div>

        <div style={{ maxWidth:580 }}>
          {saved && (
            <div className="alert alert-success mb-6">
              <CheckCircle size={15} /> Settings saved successfully!
            </div>
          )}
          {error && (
            <div className="alert alert-error mb-4"><AlertCircle size={15} />{error}</div>
          )}

          <form className="card" onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
            <h3 style={{ fontWeight:700, fontSize:'1rem', marginBottom:'.25rem' }}>Business Information</h3>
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
              <h3 style={{ fontWeight:700, fontSize:.95+'rem', marginBottom:'.75rem' }}>Appwrite Configuration</h3>
              {[
                { k:'Endpoint',   v: import.meta.env.VITE_APPWRITE_ENDPOINT   || 'Not set' },
                { k:'Project ID', v: import.meta.env.VITE_APPWRITE_PROJECT_ID || 'Not set' },
                { k:'Database',   v: import.meta.env.VITE_APPWRITE_DATABASE_ID || 'appointly_db' },
              ].map(({ k, v }) => (
                <div key={k} className="review-row" style={{ marginBottom:'.4rem' }}>
                  <span className="review-key" style={{ fontSize:'.8rem' }}>{k}</span>
                  <span style={{ fontSize:'.8rem', color: v === 'Not set' ? 'var(--error)' : 'var(--success)', fontWeight:600, fontFamily:'monospace' }}>
                    {v === 'Not set' ? '⚠ ' : '✔ '}{v.length > 32 ? v.slice(0, 32) + '…' : v}
                  </span>
                </div>
              ))}
            </div>

            <button id="settings-save" type="submit" className="btn btn-primary w-full" style={{ marginTop:'.5rem' }}>
              <Save size={15} /> Save Settings
            </button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
