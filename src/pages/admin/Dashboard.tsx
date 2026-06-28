import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, Clock, CheckCircle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import AdminLayout from '../../components/AdminLayout';
import StatusBadge from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';

const COLORS = ['#6c63ff','#f72585','#4cc9f0','#10b981','#f59e0b'];
const fmt    = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day:'numeric', month:'short' });

const BarTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'var(--bg-2)', border:'1px solid var(--glass-border)', borderRadius:'var(--radius)', padding:'.6rem .9rem', fontSize:'.82rem' }}>
      <p style={{ fontWeight:600, marginBottom:'.15rem' }}>{label}</p>
      <p style={{ color:'var(--primary)' }}>{payload[0].value} janji temu</p>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const { bookings, customers } = useApp();

  const today = new Date().toISOString().split('T')[0];

  const todayCount = bookings.filter(b => b.date === today).length;
  const pending    = bookings.filter(b => b.status === 'pending').length;
  const approved   = bookings.filter(b => b.status === 'approved').length;

  // Last 7 days
  const weekData = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const ds = d.toISOString().split('T')[0];
    return {
      day:      d.toLocaleDateString('id-ID', { weekday:'short' }),
      bookings: bookings.filter(b => b.date === ds).length,
    };
  }), [bookings]);

  // By service
  const serviceData = useMemo(() => {
    const counts: Record<string,number> = {};
    bookings.forEach(b => { counts[b.serviceName] = (counts[b.serviceName] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [bookings]);

  const recent = [...bookings]
    .sort((a, b) => new Date(b.$createdAt).getTime() - new Date(a.$createdAt).getTime())
    .slice(0, 8);

  return (
    <AdminLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-sub">Ringkasan bisnis Anda dalam satu pandangan.</p>
        </div>

        {/* Stat Cards */}
        <div className="stats-grid">
          {[
            { label:'Total Pelanggan',  value: customers.length, icon: Users,       cls:'si-purple' },
            { label:"Janji Temu Hari Ini", value: todayCount,       icon: Calendar,    cls:'si-pink'   },
            { label:'Menunggu Review',   value: pending,          icon: Clock,       cls:'si-orange' },
            { label:'Disetujui',         value: approved,         icon: CheckCircle, cls:'si-green'  },
          ].map(({ label, value, icon: Icon, cls }) => (
            <div key={label} className="stat-card">
              <div className={`stat-icon ${cls}`}><Icon size={22} /></div>
              <div className="stat-content">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="charts-grid mb-6" style={{ marginTop:'1.5rem' }}>
          {/* Weekly bar chart */}
          <div className="chart-card">
            <div className="chart-title">📊 Janji Temu Minggu Ini</div>
            <ResponsiveContainer width="100%" height={215}>
              <BarChart data={weekData} margin={{ top:0, right:0, left:-22, bottom:0 }}>
                <defs>
                  <linearGradient id="bGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6c63ff" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.7} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.055)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill:'var(--text-3)', fontSize:11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:'var(--text-3)', fontSize:11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<BarTip />} cursor={{ fill:'rgba(108,99,255,.07)' }} />
                <Bar dataKey="bookings" fill="url(#bGrad)" radius={[6,6,0,0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="chart-card">
            <div className="chart-title">🎯 Janji Temu per Layanan</div>
            {serviceData.length === 0 ? (
              <div className="empty-state" style={{ padding:'2.5rem 0' }}>
                <div className="empty-ico">📋</div>
                <div className="empty-desc">Belum ada data janji temu</div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={215}>
                <PieChart>
                  <Pie
                    data={serviceData} cx="50%" cy="50%"
                    innerRadius={52} outerRadius={88}
                    paddingAngle={4} dataKey="value"
                  >
                    {serviceData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v, n) => [`${v} janji temu`, n]}
                    contentStyle={{ background:'var(--bg-2)', border:'1px solid var(--glass-border)', borderRadius:'var(--radius)', fontSize:'.8rem' }}
                  />
                  <Legend
                    iconType="circle" iconSize={8}
                    formatter={v => <span style={{ color:'var(--text-2)', fontSize:'.78rem' }}>{v}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent bookings */}
        <div className="header-row">
          <h2 style={{ fontWeight:700, fontSize:'1.05rem' }}>Janji Temu Terbaru</h2>
          <Link to="/admin/bookings" className="btn btn-ghost btn-sm">Lihat Semua →</Link>
        </div>

        {recent.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-ico">📋</div>
            <div className="empty-title">Belum ada janji temu</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Pelanggan</th><th>Layanan</th><th>Tanggal</th><th>Waktu</th><th>Status</th></tr>
              </thead>
              <tbody>
                {recent.map(b => (
                  <tr key={b.$id}>
                    <td>
                      <div style={{ fontWeight:600 }}>{b.customerName}</div>
                      <div style={{ fontSize:'.77rem', color:'var(--text-3)' }}>{b.customerEmail}</div>
                    </td>
                    <td>{b.serviceName}</td>
                    <td>{fmt(b.date)}</td>
                    <td>{b.time}</td>
                    <td><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
