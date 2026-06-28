import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/',        label: 'Beranda'     },
  { to: '/about',   label: 'Tentang Kami' },
  { to: '/services',label: 'Layanan' },
  { to: '/contact', label: 'Kontak'  },
];

const Navbar: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dashboardPath = isAdmin ? '/admin/dashboard' : '/customer/dashboard';

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        {/* Brand */}
        <Link to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
          <Calendar size={22} style={{ color: 'var(--primary)' }} />
          Appointly
          <span className="dot" />
        </Link>

        {/* Desktop nav */}
        <div className="navbar-center">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="navbar-right">
          {user ? (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => navigate(dashboardPath)}
            >
              Dashboard
            </button>
          ) : (
            <>
              <Link to="/login"    className="btn btn-ghost btn-sm">Masuk</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Mulai</Link>
            </>
          )}

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Buka menu"
          >
            {menuOpen ? <X size={22} color="var(--text)" /> : (
              <>
                <span /><span /><span />
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
          <div className="divider" />
          {user ? (
            <button className="btn btn-primary w-full" onClick={() => navigate(dashboardPath)}>
              Dashboard
            </button>
          ) : (
            <>
              <Link to="/login"    className="btn btn-ghost    w-full">Masuk</Link>
              <Link to="/register" className="btn btn-primary  w-full">Mulai</Link>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Navbar;
