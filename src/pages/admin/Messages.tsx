import React, { useState } from 'react';
import { Mail, Trash2, Eye, X, CheckCircle, AlertCircle } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import StatusBadge from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import type { Message } from '../../types';

const AdminMessages: React.FC = () => {
  const { messages, markMessageRead, fetchMessages } = useApp();
  // databases, DB_ID, COLLECTIONS are already imported dynamically inside the handleDelete function or can be imported directly if needed

  const [view,    setView]    = useState<Message | null>(null);
  const [filter,  setFilter]  = useState<'all'|'unread'|'read'>('all');
  const [deleting,setDeleting]= useState<string | null>(null);
  const [error,   setError]   = useState('');

  const filtered = messages.filter(m =>
    filter === 'all' ? true : m.status === filter
  );
  const sorted = [...filtered].sort((a, b) =>
    new Date(b.$createdAt).getTime() - new Date(a.$createdAt).getTime()
  );

  const handleView = async (m: Message) => {
    setView(m);
    if (m.status === 'unread') {
      try { await markMessageRead(m.$id); }
      catch { /* silent */ }
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus pesan ini?')) return;
    setDeleting(id); setError('');
    try {
      const { databases: db, DB_ID: dbId, COLLECTIONS: cols } = await import('../../lib/appwrite');
      await db.deleteDocument(dbId, cols.MESSAGES, id);
      await fetchMessages();
      if (view?.$id === id) setView(null);
    } catch {
      setError('Gagal menghapus pesan.');
    } finally {
      setDeleting(null);
    }
  };

  const unreadCount = messages.filter(m => m.status === 'unread').length;

  return (
    <AdminLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">
            Pesan
            {unreadCount > 0 && (
              <span className="badge badge-unread" style={{ marginLeft:'.65rem', verticalAlign:'middle', fontSize:'.7rem' }}>
                {unreadCount} baru
              </span>
            )}
          </h1>
          <p className="page-sub">Pesan yang dikirim melalui formulir kontak.</p>
        </div>

        {error && <div className="alert alert-error mb-4"><AlertCircle size={15} />{error}</div>}

        {/* Filter */}
        <div style={{ display:'flex', gap:'.4rem', marginBottom:'1.25rem' }}>
          {[['all','Semua'],['unread','Belum Dibaca'],['read','Dibaca']].map(([v, label]) => (
            <button key={v} className={`btn btn-sm ${filter === v ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(v as any)}>
              {label}
            </button>
          ))}
        </div>

        {sorted.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-ico">💬</div>
            <div className="empty-title">Tidak ada pesan</div>
            <div className="empty-desc">{filter === 'all' ? 'Belum ada pesan kontak.' : `Tidak ada pesan ${filter}.`}</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Dari</th><th>Subjek</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {sorted.map(m => (
                  <tr key={m.$id} style={{ opacity: m.status === 'read' ? .75 : 1 }}>
                    <td>
                      <div style={{ fontWeight: m.status === 'unread' ? 700 : 500 }}>{m.name}</div>
                      <div style={{ fontSize:'.77rem', color:'var(--text-3)' }}>{m.email}</div>
                    </td>
                    <td style={{ fontWeight: m.status === 'unread' ? 600 : 400, maxWidth:220 }}>
                      <span style={{ display:'block', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                        {m.subject}
                      </span>
                    </td>
                    <td style={{ whiteSpace:'nowrap' }}>{new Date(m.$createdAt).toLocaleDateString()}</td>
                    <td><StatusBadge status={m.status} /></td>
                    <td>
                      <div className="actions-row">
                        <button className="btn btn-ghost btn-icon btn-sm" title="View" onClick={() => handleView(m)}>
                          <Eye size={15} />
                        </button>
                        {m.status === 'unread' && (
                          <button className="btn btn-success btn-sm" title="Tandai dibaca" onClick={() => markMessageRead(m.$id)}>
                            <CheckCircle size={13} />
                          </button>
                        )}
                        <button
                          className="btn btn-danger btn-icon btn-sm"
                          title="Delete"
                          disabled={deleting === m.$id}
                          onClick={() => handleDelete(m.$id)}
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

      {/* View Message Modal */}
      {view && (
        <div className="modal-overlay" onClick={() => setView(null)}>
          <div className="modal" style={{ maxWidth:520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-hd">
              <span className="modal-title">Pesan</span>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setView(null)}><X size={18} /></button>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'.5rem', marginBottom:'1.25rem' }}>
              {[
                { k:'Dari',    v: `${view.name} (${view.email})` },
                { k:'Subjek', v: view.subject                    },
                { k:'Tanggal',    v: new Date(view.$createdAt).toLocaleString() },
              ].map(({ k, v }) => (
                <div key={k} className="review-row">
                  <span className="review-key">{k}</span>
                  <span className="review-val" style={{ wordBreak:'break-word' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ background:'var(--surface)', border:'1px solid var(--glass-border)', borderRadius:'var(--radius)', padding:'1rem', fontSize:'.9rem', color:'var(--text)', lineHeight:1.75 }}>
              {view.message}
            </div>
            <div className="modal-ft">
              <a href={`mailto:${view.email}?subject=Re: ${view.subject}`} className="btn btn-primary">
                <Mail size={14} /> Balas via Email
              </a>
              <button className="btn btn-secondary" onClick={() => setView(null)}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminMessages;
