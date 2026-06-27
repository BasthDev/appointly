import React, { useState } from 'react';
import { Eye, Trash2, X, AlertCircle } from 'lucide-react';
import CustomerLayout from '../../components/CustomerLayout';
import StatusBadge from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import type { Booking } from '../../types';

const TABS = ['All','Pending','Approved','Rejected','Completed'];
const fmt  = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });

const MyBookings: React.FC = () => {
  const { bookings, deleteBooking, dataLoading } = useApp();
  const [tab,          setTab]          = useState('All');
  const [view,         setView]         = useState<Booking | null>(null);
  const [cancelling,   setCancelling]   = useState<string | null>(null);
  const [error,        setError]        = useState('');

  const filtered = tab === 'All'
    ? bookings
    : bookings.filter(b => b.status === tab.toLowerCase());

  const sorted = [...filtered].sort((a, b) =>
    new Date(b.$createdAt).getTime() - new Date(a.$createdAt).getTime()
  );

  const handleCancel = async (id: string) => {
    if (!window.confirm('Cancel this booking? This cannot be undone.')) return;
    setCancelling(id);
    setError('');
    try {
      await deleteBooking(id);
      if (view?.$id === id) setView(null);
    } catch {
      setError('Failed to cancel booking. Please try again.');
    } finally {
      setCancelling(null);
    }
  };

  return (
    <CustomerLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">My Bookings</h1>
          <p className="page-sub">Track all your appointments in one place.</p>
        </div>

        {error && (
          <div className="alert alert-error mb-4"><AlertCircle size={15} />{error}</div>
        )}

        {/* Filter tabs */}
        <div style={{ display:'flex', gap:'.4rem', flexWrap:'wrap', marginBottom:'1.25rem' }}>
          {TABS.map(t => (
            <button key={t} className={`btn btn-sm ${tab === t ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab(t)}>
              {t}
              {t !== 'All' && (
                <span style={{ marginLeft:'.3rem', opacity:.7 }}>
                  ({bookings.filter(b => t === 'All' || b.status === t.toLowerCase()).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {dataLoading ? (
          <div style={{ textAlign:'center', padding:'3rem', color:'var(--text-2)' }}>Loading bookings…</div>
        ) : sorted.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-ico">📅</div>
            <div className="empty-title">No {tab !== 'All' ? tab.toLowerCase() + ' ' : ''}bookings</div>
            <div className="empty-desc">
              {tab === 'All' ? 'You haven\'t made any bookings yet.' : `No ${tab.toLowerCase()} bookings found.`}
            </div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Service</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {sorted.map(b => (
                  <tr key={b.$id}>
                    <td style={{ fontWeight:600 }}>{b.serviceName}</td>
                    <td>{fmt(b.date)}</td>
                    <td>{b.time}</td>
                    <td><StatusBadge status={b.status} /></td>
                    <td>
                      <div className="actions-row">
                        <button className="btn btn-ghost btn-icon btn-sm" title="View" onClick={() => setView(b)}>
                          <Eye size={15} />
                        </button>
                        {b.status === 'pending' && (
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleCancel(b.$id)}
                            disabled={cancelling === b.$id}
                          >
                            <Trash2 size={13} />
                            {cancelling === b.$id ? '…' : 'Cancel'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Booking Modal */}
      {view && (
        <div className="modal-overlay" onClick={() => setView(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-hd">
              <span className="modal-title">Booking Details</span>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setView(null)}>
                <X size={18} />
              </button>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'.5rem' }}>
              {[
                { k:'Service',   v: view.serviceName },
                { k:'Date',      v: fmt(view.date)   },
                { k:'Time',      v: view.time         },
                { k:'Notes',     v: view.notes || '—' },
                { k:'Booked on', v: new Date(view.$createdAt).toLocaleDateString() },
              ].map(({ k, v }) => (
                <div key={k} className="review-row">
                  <span className="review-key">{k}</span>
                  <span className="review-val">{v}</span>
                </div>
              ))}
              <div className="review-row">
                <span className="review-key">Status</span>
                <StatusBadge status={view.status} />
              </div>
            </div>
            <div className="modal-ft">
              <button className="btn btn-secondary" onClick={() => setView(null)}>Close</button>
              {view.status === 'pending' && (
                <button
                  className="btn btn-danger"
                  onClick={() => handleCancel(view.$id)}
                  disabled={cancelling === view.$id}
                >
                  <Trash2 size={14} /> Cancel Booking
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </CustomerLayout>
  );
};

export default MyBookings;
