import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Star, Clock, Users, Award } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TEAM = [
  { name:'Alex Johnson', role:'Founder & CEO',     emoji:'👨‍💼' },
  { name:'Maria Chen',   role:'Head of Operations', emoji:'👩‍💼' },
  { name:'Sam Davis',    role:'Lead Developer',     emoji:'👨‍💻' },
];

const VALUES = [
  { icon:Shield,       title:'Trust & Security',     desc:'Your data is always safe with enterprise-grade protection.' },
  { icon:Star,         title:'Quality First',         desc:'We partner only with the best service providers.'          },
  { icon:Clock,        title:'Your Time Matters',     desc:'Fast booking process that respects your valuable time.'    },
  { icon:Users,        title:'Community Focused',     desc:'Built around the needs of both customers and providers.'   },
  { icon:CheckCircle,  title:'Reliability',           desc:'99.9% uptime with real-time booking confirmations.'        },
  { icon:Award,        title:'Certified Experts',     desc:'All providers are verified and regularly reviewed.'        },
];

const About: React.FC = () => (
  <>
    <Navbar />

    <main id="main-content">
      {/* Hero */}
      <div className="about-hero">
        <div className="orb" style={{ position:'absolute', width:500, height:500, background:'radial-gradient(circle,rgba(108,99,255,.22) 0%,transparent 70%)', top:-100, right:-80, borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none' }} />
        <div className="container" style={{ position:'relative', zIndex:1, textAlign:'center' }}>
          <span className="section-label">Our Story</span>
          <h1 className="section-title" style={{ marginTop:'.5rem', marginBottom:'1rem' }}>
            About <span className="gradient-text">Appointly</span>
          </h1>
          <p className="section-desc" style={{ margin:'0 auto', fontSize:'1.05rem', maxWidth:600 }}>
            We're on a mission to make appointment booking effortless, transparent, and delightful 
            for everyone involved.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div>
              <span className="section-label">Our Mission</span>
              <h2 style={{ fontSize:'1.85rem', fontWeight:800, margin:'.5rem 0 1rem', lineHeight:1.2 }}>
                Simplifying the way people book services
              </h2>
              <p style={{ color:'var(--text-2)', lineHeight:1.82, marginBottom:'1.25rem', fontSize:'.95rem' }}>
                Appointly was born from a simple frustration: booking appointments shouldn't be complicated. 
                We spent months calling back and forth, filling out paper forms, and losing track of 
                reservations. So we built the solution we always wanted.
              </p>
              <p style={{ color:'var(--text-2)', lineHeight:1.82, fontSize:'.95rem', marginBottom:'2rem' }}>
                Today, Appointly powers bookings for hundreds of customers and service providers, bringing 
                clarity and convenience to every interaction.
              </p>
              <Link to="/register" className="btn btn-primary btn-lg">
                Start Booking Today
              </Link>
            </div>
            <div className="about-feats">
              {[
                { n:'500+', lbl:'Happy Clients'  },
                { n:'4.9',  lbl:'Average Rating' },
                { n:'4',    lbl:'Expert Services' },
                { n:'24h',  lbl:'Support Response' },
              ].map(({ n, lbl }) => (
                <div key={lbl} className="about-feat" style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'2rem', fontWeight:900, background:'linear-gradient(135deg,var(--primary),var(--secondary))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:'.4rem' }}>{n}</div>
                  <div style={{ fontSize:'.88rem', color:'var(--text-2)' }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <span className="section-label">What We Stand For</span>
            <h2 className="section-title">Our Values</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1.25rem' }}>
            {VALUES.map(({ icon:Icon, title, desc }) => (
              <div key={title} className="about-feat">
                <div className="af-icon"><Icon size={20} /></div>
                <div className="af-title">{title}</div>
                <div className="af-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-label">The People</span>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-desc">The passionate team behind Appointly.</p>
          </div>
          <div style={{ display:'flex', justifyContent:'center', gap:'1.5rem', flexWrap:'wrap' }}>
            {TEAM.map(({ name, role, emoji }) => (
              <div key={name} className="card" style={{ textAlign:'center', width:200 }}>
                <div style={{ fontSize:'3.5rem', marginBottom:'1rem' }}>{emoji}</div>
                <div style={{ fontWeight:700, marginBottom:'.25rem' }}>{name}</div>
                <div style={{ fontSize:'.82rem', color:'var(--text-2)' }}>{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-dark">
        <div className="container" style={{ textAlign:'center' }}>
          <h2 className="section-title">Ready to get started?</h2>
          <p className="section-desc" style={{ margin:'0 auto 2rem' }}>
            Join hundreds of customers who book smarter with Appointly.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Create Free Account
          </Link>
        </div>
      </section>
    </main>

    <Footer />
  </>
);

export default About;
