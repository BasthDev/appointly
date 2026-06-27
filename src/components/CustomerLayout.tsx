import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CalendarPlus, BookOpen, User, LogOut, Menu,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to: '/customer/dashboard', icon: LayoutDashboard, label: 'Dashboard'       },
  { to: '/customer/book',      icon: CalendarPlus,    label: 'Book Appointment' },
  { to: '/customer/bookings',  icon: BookOpen,        label: 'My Bookings'      },
  { to: '/customer/profile',   icon: User,            label: 'Profile'          },
];

const CustomerLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dash-layout">
      <div className={`sidebar-overlay${open ? ' show' : ''}`} onClick={() => setOpen(false)} />

      <aside className={`sidebar${open ? ' open' : ''}`}>
        <div className="sb-brand">
          <div className="sb-brand-name">Appointly</div>
          <div className="sb-brand-sub">Customer Portal</div>
        </div>

        <nav className="sb-nav">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `sb-item${isActive ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="sb-footer">
          <div className="sb-user">
            <div className="sb-avatar">{user?.name?.charAt(0).toUpperCase() ?? 'U'}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div className="sb-user-name">{user?.name ?? 'Customer'}</div>
              <div className="sb-user-role">{user?.email}</div>
            </div>
          </div>
          <button className="btn btn-ghost w-full" style={{ justifyContent:'flex-start', gap:'.6rem' }} onClick={handleLogout}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="main-area">
        <div className="topbar">
          <button className="btn btn-ghost btn-icon" onClick={() => setOpen(o => !o)}>
            <Menu size={20} />
          </button>
          <span className="topbar-title">My Account</span>
        </div>
        {children}
      </main>
    </div>
  );
};

export default CustomerLayout;
