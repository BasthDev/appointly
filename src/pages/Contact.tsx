import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

const Contact: React.FC = () => {
  const { createMessage } = useApp();
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await createMessage(form);
      setSent(true);
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch {
      setError('Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main id="main-content">
        {/* Page hero */}
        <div style={{ paddingTop:'8rem', paddingBottom:'3.5rem', textAlign:'center', background:'linear-gradient(140deg,#08080f 0%,#0d0b20 100%)' }}>
          <div className="container">
            <span className="section-label">Hubungi Kami</span>
            <h1 className="section-title" style={{ marginTop:'.5rem' }}>Hubungi Kami</h1>
            <p className="section-desc" style={{ margin:'0 auto' }}>
              Punya pertanyaan atau ingin tahu lebih banyak? Silakan kirimkan pesan Anda.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <div className="contact-grid">
              {/* Info */}
              <div className="contact-info-items">
                <h2 style={{ fontSize:'1.3rem', fontWeight:800, marginBottom:'1.5rem' }}>Hubungi Kami</h2>
                {[
                  { icon:Phone,  label:'Telepon',   value:'+1 (555) 000-0000'            },
                  { icon:Mail,   label:'Email',   value:'contact@appointly.com'        },
                  { icon:MapPin, label:'Alamat', value:'123 Main St, City, Country'   },
                  { icon:Clock,  label:'Jam Kerja',   value:'Senin–Jumat: 9:00 AM – 6:00 PM'  },
                ].map(({ icon:Icon, label, value }) => (
                  <div key={label} className="ci-item">
                    <div className="ci-icon"><Icon size={18} /></div>
                    <div>
                      <div style={{ fontWeight:600, fontSize:'.9rem', marginBottom:'.15rem' }}>{label}</div>
                      <div style={{ color:'var(--text-2)', fontSize:'.86rem' }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Form */}
              <div className="contact-form-card">
                {sent ? (
                  <div style={{ textAlign:'center', padding:'3rem 0' }}>
                    <CheckCircle size={52} style={{ color:'var(--success)', margin:'0 auto 1.25rem', display:'block' }} />
                    <h3 style={{ fontWeight:800, fontSize:'1.25rem', marginBottom:'.5rem' }}>Pesan Terkirim!</h3>
                    <p style={{ color:'var(--text-2)', fontSize:'.88rem', lineHeight:1.7 }}>
                      Terima kasih sudah menghubungi kami.<br />Kami akan membalas pesan Anda dalam 24 jam.
                    </p>
                    <button className="btn btn-secondary" style={{ marginTop:'1.5rem' }} onClick={() => setSent(false)}>
                      Kirim Pesan Lain
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                    <h3 style={{ fontWeight:800, fontSize:'1.15rem', marginBottom:'.1rem' }}>Tinggalkan Pesan</h3>
                    {error && <div className="alert alert-error"><AlertCircle size={15} />{error}</div>}
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Nama Lengkap</label>
                        <input id="contact-name" type="text" className="form-input" placeholder="John Doe"
                          value={form.name} onChange={set('name')} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input id="contact-email" type="email" className="form-input" placeholder="you@example.com"
                          value={form.email} onChange={set('email')} required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Subjek</label>
                      <input id="contact-subject" type="text" className="form-input" placeholder="Ada yang bisa kami bantu?"
                        value={form.subject} onChange={set('subject')} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Pesan</label>
                      <textarea id="contact-message" className="form-textarea" placeholder="Tuliskan pesan atau pertanyaan Anda di sini…"
                        value={form.message} onChange={set('message')} required />
                    </div>
                    <button id="contact-submit" type="submit" className="btn btn-primary w-full" disabled={loading}>
                      <Send size={15} />{loading ? 'Mengirim…' : 'Kirim Pesan'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
