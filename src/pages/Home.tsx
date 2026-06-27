import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarPlus, Sparkles, Star, ChevronDown, ChevronUp,
  Clock, DollarSign, CheckCircle, Phone, Mail, MapPin, Send, AlertCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

// ── Helpers ────────────────────────────────────────────────────────────────────

const getServiceEmoji = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult'))  return '🧑‍💼';
  if (n.includes('hair'))     return '✂️';
  if (n.includes('massage'))  return '💆';
  if (n.includes('dental'))   return '🦷';
  return '⭐';
};

const getServiceImgClass = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult'))  return 'svc-img-consultation';
  if (n.includes('hair'))     return 'svc-img-haircut';
  if (n.includes('massage'))  return 'svc-img-massage';
  if (n.includes('dental'))   return 'svc-img-dental';
  return 'svc-img-default';
};

// ── Static Data ────────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    text: 'Appointly made booking my consultation so easy! The interface is beautiful and the whole process took less than 2 minutes.',
    name: 'Sarah M.', role: 'Marketing Manager', rating: 5, color: '#6c63ff',
  },
  {
    text: 'I love how I can see real-time availability and book appointments without any back-and-forth emails. Highly recommend!',
    name: 'James K.', role: 'Software Engineer', rating: 5, color: '#f72585',
  },
  {
    text: 'The admin dashboard is a game-changer for managing my salon. My clients book instantly and I get notified right away.',
    name: 'Lena P.', role: 'Salon Owner', rating: 5, color: '#4cc9f0',
  },
];

const FAQS = [
  { q: 'How do I book an appointment?', a: 'Simply register or log in, go to "Book Appointment", select your desired service, pick a date and available time slot, add any notes, and submit. It takes less than 2 minutes.' },
  { q: 'Can I cancel a booking?', a: 'Yes! You can cancel any booking that is still in "Pending" status. Once a booking is approved or completed, please contact us directly.' },
  { q: 'How long does approval take?', a: 'Our team typically reviews and approves bookings within a few hours. You\'ll see the status update instantly in your "My Bookings" dashboard.' },
  { q: 'Is my information secure?', a: 'Absolutely. We use Appwrite\'s secure authentication and all data is encrypted. Your personal information is never shared with third parties.' },
  { q: 'What payment methods do you accept?', a: 'Payment is handled in-person at the time of your appointment. We accept cash, card, and mobile payments.' },
  { q: 'Can I reschedule my appointment?', a: 'Cancel your existing booking (if pending) and create a new one with your preferred time. We\'re working on a reschedule feature soon.' },
];

// ── Sub-Sections ───────────────────────────────────────────────────────────────

const HeroSection: React.FC = () => (
  <section className="hero" id="home">
    <div className="orb orb-1" />
    <div className="orb orb-2" />
    <div className="orb orb-3" />

    <div className="hero-content">
      <div>
        <div className="hero-pill">
          <Sparkles size={13} /> Book smarter, live better
        </div>
        <h1 className="hero-title">
          Your Perfect<br />
          <span className="gradient-text">Appointment</span><br />
          Starts Here
        </h1>
        <p className="hero-desc">
          Discover and book premium services in seconds. From consultations to wellness
          sessions — all in one beautifully simple platform.
        </p>
        <div className="hero-cta">
          <Link to="/register" className="btn btn-primary btn-lg">
            <CalendarPlus size={17} /> Book Now
          </Link>
          <a href="#services" className="btn btn-secondary btn-lg">
            Explore Services
          </a>
        </div>
        <div className="hero-stats">
          {[
            { val:'500+',   lbl:'Happy Clients'  },
            { val:'4.9★',   lbl:'Avg. Rating'    },
            { val:'4',      lbl:'Expert Services' },
            { val:'<2 min', lbl:'To Book'         },
          ].map(({ val, lbl }) => (
            <div key={lbl} className="hero-stat-item" style={{ textAlign:'center' }}>
              <div className="hero-stat-val">{val}</div>
              <div className="hero-stat-lbl">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual mock booking card */}
      <div className="hero-visual">
        <div className="float-card">
          <div style={{ display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'1.1rem' }}>
            <CalendarPlus size={19} style={{ color:'var(--primary)' }} />
            <span style={{ fontWeight:700 }}>Book an Appointment</span>
          </div>
          {[
            { k:'Service', v:'Consultation' },
            { k:'Date',    v:'Jun 28, 2026' },
            { k:'Time',    v:'10:00 AM'     },
          ].map(({ k, v }) => (
            <div key={k} className="review-row">
              <span className="review-key">{k}</span>
              <span className="review-val">{v}</span>
            </div>
          ))}
          <button className="btn btn-primary w-full" style={{ marginTop:'1rem' }}>
            <CheckCircle size={15} /> Confirm Booking
          </button>
        </div>
        <div className="float-card-sm fc-top">
          <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
            <div style={{ width:30, height:30, borderRadius:'50%', background:'var(--success)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <CheckCircle size={15} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:'.82rem' }}>Confirmed!</div>
              <div style={{ color:'var(--text-3)', fontSize:'.73rem' }}>Haircut · 2:00 PM</div>
            </div>
          </div>
        </div>
        <div className="float-card-sm fc-bot">
          <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
            <span style={{ fontSize:'1.35rem' }}>⭐</span>
            <div>
              <div style={{ fontWeight:700, fontSize:'.82rem' }}>4.9 / 5 Rating</div>
              <div style={{ color:'var(--text-3)', fontSize:'.73rem' }}>500+ reviews</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutSection: React.FC = () => (
  <section className="section section-dark" id="about">
    <div className="container">
      <div className="section-head">
        <span className="section-label">About Us</span>
        <h2 className="section-title">Why Choose Appointly?</h2>
        <p className="section-desc">
          We built Appointly to remove the friction from appointment booking — for both customers and service providers.
        </p>
      </div>
      <div className="about-grid" style={{ maxWidth:900, margin:'0 auto' }}>
        <div>
          <h3 style={{ fontSize:'1.35rem', fontWeight:800, marginBottom:'1rem', lineHeight:1.3 }}>
            Designed for the modern world of services
          </h3>
          <p style={{ color:'var(--text-2)', lineHeight:1.8, marginBottom:'1.25rem', fontSize:'.93rem' }}>
            Whether you're a customer looking for seamless booking or a business wanting to streamline 
            operations, Appointly delivers. Our platform combines elegant design with powerful features 
            to create an experience that simply works.
          </p>
          <p style={{ color:'var(--text-2)', lineHeight:1.8, fontSize:'.93rem' }}>
            Powered by real-time data, every booking is tracked from request to completion — giving 
            both customers and administrators full visibility and control.
          </p>
        </div>
        <div className="about-feats">
          {[
            { icon:'⚡', title:'Instant Booking',    desc:'Book in under 2 minutes with our streamlined flow.'   },
            { icon:'🔒', title:'Secure & Private',   desc:'Your data is protected with enterprise-grade security.' },
            { icon:'📊', title:'Real-time Tracking', desc:'Track every booking status in real time.'              },
            { icon:'🤝', title:'Expert Service',     desc:'All providers are vetted and highly rated.'            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="about-feat">
              <div className="af-icon" style={{ fontSize:'1.2rem' }}>{icon}</div>
              <div className="af-title">{title}</div>
              <div className="af-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ServicesSection: React.FC = () => {
  const { services } = useApp();
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <span className="section-label">What We Offer</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-desc">
            Choose from our range of premium services, each designed to exceed your expectations.
          </p>
        </div>
        <div className="services-grid">
          {services.length > 0 ? services.map(s => (
            <div key={s.$id} className="svc-card">
              <div className={`svc-img ${getServiceImgClass(s.name)}`}>
                {getServiceEmoji(s.name)}
              </div>
              <div className="svc-body">
                <div className="svc-name">{s.name}</div>
                <div className="svc-desc">{s.description}</div>
                <div className="svc-meta">
                  <div className="svc-price">${s.price}</div>
                  <div className="svc-dur"><Clock size={13} /> {s.duration}</div>
                </div>
              </div>
            </div>
          )) : (
            // Fallback skeleton / dummy cards while loading
            ['Consultation','Haircut & Styling','Full Body Massage','Dental Checkup'].map((name, i) => (
              <div key={i} className="svc-card">
                <div className={`svc-img ${getServiceImgClass(name)}`}>{getServiceEmoji(name)}</div>
                <div className="svc-body">
                  <div className="svc-name">{name}</div>
                  <div className="svc-desc" style={{ color:'var(--text-3)', fontSize:'.82rem' }}>Loading…</div>
                  <div className="svc-meta">
                    <div className="svc-price">—</div>
                    <div className="svc-dur"><Clock size={13} /> — min</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{ textAlign:'center', marginTop:'2.5rem' }}>
          <Link to="/register" className="btn btn-primary btn-lg">
            <CalendarPlus size={17} /> Book a Service
          </Link>
        </div>
      </div>
    </section>
  );
};

const HowItWorksSection: React.FC = () => (
  <section className="section section-dark" id="how-it-works">
    <div className="container">
      <div className="section-head">
        <span className="section-label">Simple Process</span>
        <h2 className="section-title">How It Works</h2>
        <p className="section-desc">Book your appointment in 3 simple steps.</p>
      </div>
      <div className="steps-grid">
        {[
          { n:'1', title:'Choose a Service',   desc:'Browse our services and select the one that fits your needs.', icon:'🛠️' },
          { n:'2', title:'Pick a Time Slot',   desc:'Select your preferred date and an available time slot instantly.', icon:'📅' },
          { n:'3', title:'Get Confirmation',   desc:'Submit your booking and receive confirmation once approved.', icon:'✅' },
        ].map(({ n, title, desc, icon }) => (
          <div key={n} className="step-card">
            <div className="step-num">{n}</div>
            <div style={{ fontSize:'1.5rem', marginBottom:'.6rem' }}>{icon}</div>
            <div className="step-title">{title}</div>
            <div className="step-desc">{desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsSection: React.FC = () => (
  <section className="section" id="testimonials">
    <div className="container">
      <div className="section-head">
        <span className="section-label">What Clients Say</span>
        <h2 className="section-title">Loved by Hundreds</h2>
        <p className="section-desc">Real feedback from real customers who use Appointly every day.</p>
      </div>
      <div className="testi-grid">
        {TESTIMONIALS.map(({ text, name, role, rating, color }) => (
          <div key={name} className="testi-card">
            <div className="testi-quote">"</div>
            <div className="testi-stars">
              {Array.from({ length: rating }).map((_, i) => (
                <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
            <p className="testi-text">{text}</p>
            <div className="testi-author">
              <div className="testi-av" style={{ background: color }}>{name.charAt(0)}</div>
              <div>
                <div className="testi-name">{name}</div>
                <div className="testi-role-txt">{role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section section-dark" id="faq">
      <div className="container">
        <div className="section-head">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-desc">Have questions? We've got answers.</p>
        </div>
        <div className="faq-list">
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                {q}
                {open === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {open === i && <div className="faq-a">{a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection: React.FC = () => {
  const { createMessage } = useApp();
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await createMessage(form);
      setSent(true);
    } catch {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-desc">Have a question or want to learn more? We're here to help.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-items">
            {[
              { icon: Phone,   label:'Phone',   value:'+1 (555) 000-0000'        },
              { icon: Mail,    label:'Email',   value:'contact@appointly.com'    },
              { icon: MapPin,  label:'Address', value:'123 Main St, City, Country' },
              { icon: Clock,   label:'Hours',   value:'Mon–Fri: 9 AM – 6 PM'     },
            ].map(({ icon:Icon, label, value }) => (
              <div key={label} className="ci-item">
                <div className="ci-icon"><Icon size={18} /></div>
                <div>
                  <div style={{ fontWeight:600, fontSize:'.88rem', marginBottom:'.15rem' }}>{label}</div>
                  <div style={{ color:'var(--text-2)', fontSize:'.84rem' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-form-card">
            {sent ? (
              <div style={{ textAlign:'center', padding:'2rem 0' }}>
                <CheckCircle size={48} style={{ color:'var(--success)', margin:'0 auto 1rem' }} />
                <h3 style={{ fontWeight:700, marginBottom:'.5rem' }}>Message Sent!</h3>
                <p style={{ color:'var(--text-2)', fontSize:'.88rem' }}>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                <h3 style={{ fontWeight:700, fontSize:'1.1rem', marginBottom:'.25rem' }}>Send a Message</h3>
                {error && <div className="alert alert-error"><AlertCircle size={15} />{error}</div>}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input id="contact-name" type="text" className="form-input" placeholder="John Doe"
                      value={form.name} onChange={set('name')} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Your Email</label>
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
                  <textarea id="contact-message" className="form-textarea" placeholder="Your message…"
                    value={form.message} onChange={set('message')} required />
                </div>
                <button id="contact-submit" type="submit" className="btn btn-primary w-full" disabled={loading}>
                  <Send size={15} /> {loading ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────

const Home: React.FC = () => (
  <>
    <Navbar />
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Home;
