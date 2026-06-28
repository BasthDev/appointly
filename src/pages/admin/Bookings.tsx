import React, { useState } from 'react';
import { CheckCircle, XCircle, Trash2, Eye, X, AlertCircle, Check, Ban } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import StatusBadge from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import type { Booking } from '../../types';

const TABS = ['Semua','Menunggu','Disetujui','Ditolak','Selesai'];
const fmt  = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' });

const AdminBookings: React.FC = () => {
  const { bookings, updateBookingStatus, deleteBooking, dataLoading } = useApp();

  const [tab,     setTab]     = useState('All');
  const [search,  setSearch]  = useState('');
  const [view,    setView]    = useState<Booking | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [error,   setError]   = useState('');

  const filtered = bookings.filter(b => {
    const matchTab    = tab === 'All' || b.status === tab.toLowerCase();
    const matchSearch = !search ||
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.serviceName.toLowerCase().includes(search.toLowerCase()) ||
      b.customerEmail.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const sorted = [...filtered].sort((a, b) =>
    new Date(b.$createdAt).getTime() - new Date(a.$createdAt).getTime()
  );

  const doAction = async (id: string, action: () => Promise<void>) => {
    setLoading(id); setError('');
    try { await action(); }
    catch { setError('Aksi gagal. Silakan coba lagi.'); }
    finally { setLoading(null); }
  };

  return (
    <AdminLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">Janji Temu</h1>
          <p className="page-sub">Tinjau, setujui, dan kelola semua janji temu pelanggan.</p>
        </div>

        {error && <div className="alert alert-error mb-4"><AlertCircle size={15} />{error}</div>}

        {/* Controls */}
        <div style={{ display:'flex', gap:'.75rem', flexWrap:'wrap', alignItems:'center', marginBottom:'1.25rem' }}>
          <div style={{ display:'flex', gap:'.4rem', flexWrap:'wrap' }}>
            {TABS.map(t => (
              <button key={t} className={`btn btn-sm ${tab === t ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab(t)}>
                {t}
                {' '}
                <span style={{ opacity:.7 }}>
                  ({t === 'Semua' ? bookings.length : bookings.filter(b => b.status === t.toLowerCase()).length})
                </span>
              </button>
            ))}
          </div>
          <input
            type="text"
            className="form-input"
            placeholder="Cari pelanggan atau layanan…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ maxWidth:240 }}
          />
        </div>

        {dataLoading ? (
          <div style={{ textAlign:'center', padding:'3rem', color:'var(--text-2)' }}>Memuat janji temu…</div>
        ) : sorted.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-ico">📋</div>
            <div className="empty-title">Tidak ada {tab !== 'Semua' ? tab.toLowerCase() + ' ' : ''}janji temu ditemukan</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Pelanggan</th><th>Layanan</th><th>Tanggal</th><th>Waktu</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {sorted.map(b => (
                  <tr key={b.$id}>
                    <td>
                      <div style={{ fontWeight:600 }}>{b.customerName}</div>
                      <div style={{ fontSize:'.77rem', color:'var(--text-3)' }}>{b.customerEmail}</div>
                    </td>
                    <td>{b.serviceName}</td>
                    <td>{fmt(b.date)}</td>
                    <td>{b.time}</td>
                    <td><StatusBadge status={b.status} /></td>
                    <td>
                      <div className="actions-row">
                        <button className="btn btn-ghost btn-icon btn-sm" title="View" onClick={() => setView(b)}>
                          <Eye size={15} />
                        </button>
                        {b.status === 'pending' && (
                          <>
                            <button
                              className="btn btn-success btn-sm"
                              title="Approve"
                              disabled={loading === b.$id}
                              onClick={() => doAction(b.$id, () => updateBookingStatus(b.$id, 'approved'))}
                            >
                              <Check size={13} /> Setujui
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              title="Reject"
                              disabled={loading === b.$id}
                              onClick={() => doAction(b.$id, () => updateBookingStatus(b.$id, 'rejected'))}
                            >
                              <Ban size={13} /> Tolak
                            </button>
                          </>
                        )}
                        {b.status === 'approved' && (
                          <button
                            className="btn btn-info btn-sm"
                            disabled={loading === b.$id}
                            onClick={() => doAction(b.$id, () => updateBookingStatus(b.$id, 'completed'))}
                          >
                            <CheckCircle size={13} /> Selesai
                          </button>
                        )}
                        <button
                          className="btn btn-danger btn-icon btn-sm"
                          title="Delete"
                          disabled={loading === b.$id}
                          onClick={() => window.confirm('Hapus janji temu ini?') && doAction(b.$id, () => deleteBooking(b.$id))}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View modal */}
      {view && (
        <div className="modal-overlay" onClick={() => setView(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-hd">
              <span className="modal-title">Detail Janji Temu</span>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setView(null)}>
                <X size={18} />
              </button>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'.5rem' }}>
              {[
                { k:'Pelanggan', v:`${view.customerName} (${view.customerEmail})` },
                { k:'Layanan',  v: view.serviceName },
                { k:'Tanggal',     v: fmt(view.date)   },
                { k:'Waktu',     v: view.time         },
                { k:'Catatan',    v: view.notes || '—' },
                { k:'Dipesan',   v: new Date(view.$createdAt).toLocaleDateString() },
              ].map(({ k, v }) => (
                <div key={k} className="review-row">
                  <span className="review-key">{k}</span>
                  <span className="review-val" style={{ wordBreak:'break-all' }}>{v}</span>
                </div>
              ))}
              <div className="review-row">
                <span className="review-key">Status</span>
                <StatusBadge status={view.status} />
              </div>
            </div>
            <div className="modal-ft">
              {view.status === 'pending' && (
                <>
                  <button className="btn btn-success" onClick={() => { doAction(view.$id, () => updateBookingStatus(view.$id,'approved')); setView(null); }}>
                    <Check size={14} /> Setujui
                  </button>
                  <button className="btn btn-danger" onClick={() => { doAction(view.$id, () => updateBookingStatus(view.$id,'rejected')); setView(null); }}>
                    <Ban size={14} /> Tolak
                  </button>
                </>
              )}
              {view.status === 'approved' && (
                <button className="btn btn-info" onClick={() => { doAction(view.$id, () => updateBookingStatus(view.$id,'completed')); setView(null); }}>
                  <CheckCircle size={14} /> Tandai Selesai
                </button>
              )}
              <button className="btn btn-secondary" onClick={() => setView(null)}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminBookings;
