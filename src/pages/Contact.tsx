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
      setError('Failed to send message. Please try again.');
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
            <span className="section-label">Get In Touch</span>
            <h1 className="section-title" style={{ marginTop:'.5rem' }}>Contact Us</h1>
            <p className="section-desc" style={{ margin:'0 auto' }}>
              Have a question or want to learn more? We'd love to hear from you.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <div className="contact-grid">
              {/* Info */}
              <div className="contact-info-items">
                <h2 style={{ fontSize:'1.3rem', fontWeight:800, marginBottom:'1.5rem' }}>Let's Talk</h2>
                {[
                  { icon:Phone,  label:'Phone',   value:'+1 (555) 000-0000'            },
                  { icon:Mail,   label:'Email',   value:'contact@appointly.com'        },
                  { icon:MapPin, label:'Address', value:'123 Main St, City, Country'   },
                  { icon:Clock,  label:'Hours',   value:'Mon–Fri: 9:00 AM – 6:00 PM'  },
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
                    <h3 style={{ fontWeight:800, fontSize:'1.25rem', marginBottom:'.5rem' }}>Message Sent!</h3>
                    <p style={{ color:'var(--text-2)', fontSize:'.88rem', lineHeight:1.7 }}>
                      Thank you for reaching out.<br />We'll get back to you within 24 hours.
                    </p>
                    <button className="btn btn-secondary" style={{ marginTop:'1.5rem' }} onClick={() => setSent(false)}>
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                    <h3 style={{ fontWeight:800, fontSize:'1.15rem', marginBottom:'.1rem' }}>Send a Message</h3>
                    {error && <div className="alert alert-error"><AlertCircle size={15} />{error}</div>}
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Your Name</label>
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
                      <label className="form-label">Subject</label>
                      <input id="contact-subject" type="text" className="form-input" placeholder="How can we help?"
                        value={form.subject} onChange={set('subject')} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Message</label>
                      <textarea id="contact-message" className="form-textarea" placeholder="Describe your question or inquiry…"
                        value={form.message} onChange={set('message')} required />
                    </div>
                    <button id="contact-submit" type="submit" className="btn btn-primary w-full" disabled={loading}>
                      <Send size={15} />{loading ? 'Sending…' : 'Send Message'}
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
