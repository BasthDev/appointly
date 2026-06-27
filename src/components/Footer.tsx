import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="footer-brand-name">Appointly</div>
          <p className="footer-brand-desc">
            Your all-in-one appointment booking platform. Book premium services with ease, 
            manage your schedule, and experience seamless scheduling.
          </p>
          <div className="social-links">
            {[
              { icon: Mail,   href: '#', name: 'Email link' },
              { icon: Phone,  href: '#', name: 'Phone link' },
              { icon: MapPin, href: '#', name: 'Map location link' },
              { icon: Calendar, href: '#', name: 'Calendar schedule link' },
            ].map(({ icon: Icon, href, name }, i) => (
              <a key={i} href={href} className="social-link" target="_blank" rel="noreferrer" aria-label={name}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div className="footer-col-title">Quick Links</div>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <div className="footer-col-title">Services</div>
          <ul className="footer-links">
            <li><Link to="/services">Consultation</Link></li>
            <li><Link to="/services">Haircut & Styling</Link></li>
            <li><Link to="/services">Full Body Massage</Link></li>
            <li><Link to="/services">Dental Checkup</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-col-title">Contact</div>
          <ul className="footer-links">
            <li style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
              <Mail size={13} style={{ color:'var(--primary)', flexShrink:0 }} />
              contact@appointly.com
            </li>
            <li style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
              <Phone size={13} style={{ color:'var(--primary)', flexShrink:0 }} />
              +1 (555) 000-0000
            </li>
            <li style={{ display:'flex', alignItems:'flex-start', gap:'.5rem' }}>
              <MapPin size={13} style={{ color:'var(--primary)', flexShrink:0, marginTop:'3px' }} />
              123 Main St, City, Country
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bot">
        <p className="footer-bot-txt">
          © {new Date().getFullYear()} Appointly. All rights reserved.
        </p>
        <p className="footer-bot-txt" style={{ display:'flex', alignItems:'center', gap:'.35rem' }}>
          <Calendar size={13} style={{ color:'var(--primary)' }} />
          Built with ❤️ for seamless scheduling
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
