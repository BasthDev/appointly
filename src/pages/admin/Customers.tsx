import React from 'react';
import { Users } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { useApp } from '../../context/AppContext';

const AdminCustomers: React.FC = () => {
  const { customers, bookings } = useApp();

  const getBookingCount = (userId: string) =>
    bookings.filter(b => b.customerId === userId).length;

  return (
    <AdminLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">Pelanggan</h1>
          <p className="page-sub">Lihat semua pelanggan terdaftar dan riwayat pemesanan mereka.</p>
        </div>

        {/* Summary stat */}
        <div className="stat-card mb-6" style={{ maxWidth:220 }}>
          <div className="stat-icon si-purple"><Users size={22} /></div>
          <div className="stat-content">
            <div className="stat-value">{customers.length}</div>
            <div className="stat-label">Total Pelanggan</div>
          </div>
        </div>

        {customers.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-ico">👥</div>
            <div className="empty-title">Belum ada pelanggan</div>
            <div className="empty-desc">Pelanggan akan muncul di sini setelah mendaftar.</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Pelanggan</th><th>Telepon</th><th>Bergabung</th><th>Total Janji Temu</th></tr>
              </thead>
              <tbody>
                {customers.map(c => {
                  const count = getBookingCount(c.userId);
                  return (
                    <tr key={c.$id}>
                      <td>
                        <div style={{ display:'flex', alignItems:'center', gap:'.75rem' }}>
                          <div style={{ width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg,var(--primary),var(--secondary))', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'.88rem', color:'#fff', flexShrink:0 }}>
                            {c.name?.charAt(0).toUpperCase() ?? 'C'}
                          </div>
                          <div>
                            <div style={{ fontWeight:600 }}>{c.name}</div>
                            <div style={{ fontSize:'.77rem', color:'var(--text-3)' }}>{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>{c.phone || '—'}</td>
                      <td>{c.$createdAt ? new Date(c.$createdAt).toLocaleDateString() : '—'}</td>
                      <td>
                        <span style={{ fontWeight:700, color: count > 0 ? 'var(--primary)' : 'var(--text-3)' }}>
                          {count} janji temu{count !== 1 ? '' : ''}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminCustomers;
