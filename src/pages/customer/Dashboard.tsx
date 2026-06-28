import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, CheckCircle, CalendarPlus } from 'lucide-react';
import CustomerLayout from '../../components/CustomerLayout';
import StatusBadge from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

const fmt = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' });

const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { bookings, dataLoading } = useApp();

  const today = new Date().toISOString().split('T')[0];
  const upcoming  = bookings.filter(b => b.status === 'approved' && b.date >= today);
  const pending   = bookings.filter(b => b.status === 'pending');
  const completed = bookings.filter(b => b.status === 'completed');
  const recent    = [...bookings]
    .sort((a, b) => new Date(b.$createdAt).getTime() - new Date(a.$createdAt).getTime())
    .slice(0, 6);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Selamat pagi' : hour < 17 ? 'Selamat siang' : 'Selamat malam';

  return (
    <CustomerLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">{greeting}, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="page-sub">Berikut ringkasan janji temu Anda.</p>
        </div>

        {/* Stats */}
        <div className="stats-grid mb-6">
          {[
            { label:'Akan Datang',  value: upcoming.length,  icon: Calendar,     cls:'si-purple' },
            { label:'Menunggu',   value: pending.length,   icon: Clock,        cls:'si-orange'  },
            { label:'Selesai', value: completed.length, icon: CheckCircle,  cls:'si-green'  },
            { label:'Total',     value: bookings.length,  icon: CalendarPlus, cls:'si-blue'   },
          ].map(({ label, value, icon: Icon, cls }) => (
            <div key={label} className="stat-card">
              <div className={`stat-icon ${cls}`}><Icon size={22} /></div>
              <div className="stat-content">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label} Janji Temu</div>
              </div>
            </div>
          ))}
        </div>

        {/* Next appointment highlight */}
        {upcoming.length > 0 && (
          <div className="card mb-6" style={{ background:'linear-gradient(135deg,rgba(108,99,255,.1),rgba(247,37,133,.05))', border:'1px solid rgba(108,99,255,.25)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'.9rem' }}>
                <div className="stat-icon si-purple"><Calendar size={22} /></div>
                <div>
                  <div style={{ fontSize:'.76rem', color:'var(--primary)', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase', marginBottom:'.15rem' }}>
                    JANJI TEMU BERIKUTNYA
                  </div>
                  <div style={{ fontWeight:700, fontSize:'1.05rem' }}>{upcoming[0].serviceName}</div>
                  <div style={{ color:'var(--text-2)', fontSize:'.84rem', marginTop:'.1rem' }}>
                    {fmt(upcoming[0].date)} · {upcoming[0].time}
                  </div>
                </div>
              </div>
              <StatusBadge status="approved" />
            </div>
          </div>
        )}

        {/* Recent bookings */}
        <div className="header-row">
          <h2 style={{ fontWeight:700, fontSize:'1.05rem' }}>Janji Temu Terbaru</h2>
          <Link to="/customer/bookings" className="btn btn-ghost btn-sm">Lihat Semua →</Link>
        </div>

        {dataLoading ? (
          <div style={{ textAlign:'center', padding:'2.5rem', color:'var(--text-2)' }}>Memuat janji temu…</div>
        ) : recent.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-ico">📅</div>
            <div className="empty-title">Belum ada janji temu</div>
            <div className="empty-desc" style={{ marginBottom:'1.25rem' }}>Pesan janji temu pertama Anda untuk memulai.</div>
            <Link to="/customer/book" className="btn btn-primary">Pesan Sekarang</Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Layanan</th><th>Tanggal</th><th>Waktu</th><th>Status</th></tr>
              </thead>
              <tbody>
                {recent.map(b => (
                  <tr key={b.$id}>
                    <td style={{ fontWeight:600 }}>{b.serviceName}</td>
                    <td>{fmt(b.date)}</td>
                    <td>{b.time}</td>
                    <td><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div style={{ display:'flex', gap:'.75rem', marginTop:'1.75rem', flexWrap:'wrap' }}>
          <Link to="/customer/book" className="btn btn-primary">
            <CalendarPlus size={15} /> Pesan Janji Temu Baru
          </Link>
          <Link to="/customer/bookings" className="btn btn-secondary">Lihat Semua Janji Temu</Link>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default CustomerDashboard;
