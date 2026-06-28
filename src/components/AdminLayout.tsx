import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, Briefcase, Users,
  MessageSquare, Settings, LogOut, Menu,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard'  },
  { to: '/admin/bookings',  icon: Calendar,        label: 'Janji Temu' },
  { to: '/admin/services',  icon: Briefcase,       label: 'Layanan Jasa' },
  { to: '/admin/customers', icon: Users,           label: 'Pelanggan'  },
  { to: '/admin/messages',  icon: MessageSquare,   label: 'Pesan Masuk'   },
  { to: '/admin/settings',  icon: Settings,        label: 'Pengaturan'   },
];

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dash-layout">
      {/* Mobile overlay */}
      <div className={`sidebar-overlay${open ? ' show' : ''}`} onClick={() => setOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar${open ? ' open' : ''}`}>
        <div className="sb-brand">
          <div className="sb-brand-name">Appointly</div>
          <div className="sb-brand-sub">Panel Admin</div>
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
            <div className="sb-avatar">{user?.name?.charAt(0).toUpperCase() ?? 'A'}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div className="sb-user-name">{user?.name ?? 'Admin'}</div>
              <div className="sb-user-role">Administrator</div>
            </div>
          </div>
          <button className="btn btn-ghost w-full" style={{ justifyContent:'flex-start', gap:'.6rem' }} onClick={handleLogout}>
            <LogOut size={16} /> Keluar
          </button>
        </div>
      </aside>

      {/* Main area */}
      <main className="main-area">
        <div className="topbar">
          <button className="btn btn-ghost btn-icon" onClick={() => setOpen(o => !o)}>
            <Menu size={20} />
          </button>
          <span className="topbar-title">Panel Admin</span>
        </div>
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
