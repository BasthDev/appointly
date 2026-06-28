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
            Platform pemesanan janji temu all-in-one Anda. Pesan layanan premium dengan mudah,
            kelola jadwal Anda, dan rasakan penjadwalan yang lancar.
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
          <div className="footer-col-title">Tautan Cepat</div>
          <ul className="footer-links">
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/about">Tentang Kami</Link></li>
            <li><Link to="/services">Layanan</Link></li>
            <li><Link to="/contact">Kontak</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <div className="footer-col-title">Layanan</div>
          <ul className="footer-links">
            <li><Link to="/services">Konsultasi</Link></li>
            <li><Link to="/services">Potong Rambut & Styling</Link></li>
            <li><Link to="/services">Pijat Seluruh Tubuh</Link></li>
            <li><Link to="/services">Pemeriksaan Gigi</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-col-title">Kontak</div>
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
          © {new Date().getFullYear()} Appointly. Hak cipta dilindungi.
        </p>
        <p className="footer-bot-txt" style={{ display:'flex', alignItems:'center', gap:'.35rem' }}>
          <Calendar size={13} style={{ color:'var(--primary)' }} />
          Dibuat dengan ❤️ untuk penjadwalan yang lancar
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
