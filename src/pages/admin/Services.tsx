import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, AlertCircle, ToggleLeft, ToggleRight } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import StatusBadge from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import type { Service } from '../../types';

const getEmoji = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult')) return '🧑‍💼';
  if (n.includes('hair'))    return '✂️';
  if (n.includes('massage')) return '💆';
  if (n.includes('dental'))  return '🦷';
  return '⭐';
};

const EMPTY_FORM = { name:'', duration:'', price:'', description:'', category:'', status:'active' as 'active'|'inactive' };
type SvcForm = typeof EMPTY_FORM;

const AdminServices: React.FC = () => {
  const { services, createService, updateService, deleteService } = useApp();

  const [modal,   setModal]   = useState<'add'|'edit'|null>(null);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form,    setForm]    = useState<SvcForm>(EMPTY_FORM);
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState('');

  const openAdd = () => { setForm(EMPTY_FORM); setEditing(null); setModal('add'); setError(''); };
  const openEdit = (s: Service) => {
    setForm({ name:s.name, duration:s.duration, price:String(s.price), description:s.description, category:s.category||'', status:s.status });
    setEditing(s); setModal('edit'); setError('');
  };
  const closeModal = () => { setModal(null); setEditing(null); setError(''); };

  const setF = (k: keyof SvcForm) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value as any }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.duration.trim() || !form.price || !form.description.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    setSaving(true); setError('');
    const payload = { name: form.name.trim(), duration: form.duration.trim(), price: parseFloat(form.price), description: form.description.trim(), category: form.category.trim() || undefined, status: form.status, image: undefined };
    try {
      if (modal === 'add') {
        await createService(payload as any);
      } else if (editing) {
        await updateService(editing.$id, payload);
      }
      closeModal();
    } catch (err: any) {
      setError(err?.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try { await deleteService(id); }
    catch { setError('Failed to delete service.'); }
  };

  const handleToggle = async (s: Service) => {
    try { await updateService(s.$id, { status: s.status === 'active' ? 'inactive' : 'active' }); }
    catch { setError('Failed to update service status.'); }
  };

  return (
    <AdminLayout>
      <div className="page-pad">
        <div className="header-row">
          <div>
            <h1 className="page-title">Services</h1>
            <p className="page-sub">Manage what you offer to customers.</p>
          </div>
          <button className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} /> Add Service
          </button>
        </div>

        {error && <div className="alert alert-error mb-4"><AlertCircle size={15} />{error}</div>}

        {services.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-ico">🛠️</div>
            <div className="empty-title">No services yet</div>
            <div className="empty-desc" style={{ marginBottom:'1.25rem' }}>Add your first service to get started.</div>
            <button className="btn btn-primary" onClick={openAdd}><Plus size={15} /> Add Service</button>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th></th><th>Name</th><th>Duration</th><th>Price</th><th>Category</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {services.map(s => (
                  <tr key={s.$id}>
                    <td style={{ width:40, textAlign:'center', fontSize:'1.4rem' }}>{getEmoji(s.name)}</td>
                    <td>
                      <div style={{ fontWeight:600 }}>{s.name}</div>
                      <div style={{ fontSize:'.78rem', color:'var(--text-3)', marginTop:'.15rem' }}>
                        {s.description.slice(0, 50)}{s.description.length > 50 ? '…' : ''}
                      </div>
                    </td>
                    <td>{s.duration}</td>
                    <td style={{ fontWeight:700, color:'var(--primary)' }}>${s.price}</td>
                    <td>{s.category || '—'}</td>
                    <td><StatusBadge status={s.status} /></td>
                    <td>
                      <div className="actions-row">
                        <button className="btn btn-ghost btn-icon btn-sm" title={s.status === 'active' ? 'Deactivate' : 'Activate'} onClick={() => handleToggle(s)}>
                          {s.status === 'active' ? <ToggleRight size={17} style={{ color:'var(--success)' }} /> : <ToggleLeft size={17} />}
                        </button>
                        <button className="btn btn-ghost btn-icon btn-sm" title="Edit" onClick={() => openEdit(s)}>
                          <Pencil size={15} />
                        </button>
                        <button className="btn btn-danger btn-icon btn-sm" title="Delete" onClick={() => handleDelete(s.$id, s.name)}>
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

      {/* Add / Edit Modal */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" style={{ maxWidth:520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-hd">
              <span className="modal-title">{modal === 'add' ? 'Add New Service' : `Edit: ${editing?.name}`}</span>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={closeModal}><X size={18} /></button>
            </div>

            {error && <div className="alert alert-error mb-4"><AlertCircle size={14} />{error}</div>}

            <form className="modal-form" onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Service Name *</label>
                <input id="svc-name" type="text" className="form-input" placeholder="e.g. Consultation" value={form.name} onChange={setF('name')} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Duration *</label>
                  <input id="svc-duration" type="text" className="form-input" placeholder="e.g. 60 min" value={form.duration} onChange={setF('duration')} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Price ($) *</label>
                  <input id="svc-price" type="number" min="0" step="0.01" className="form-input" placeholder="50" value={form.price} onChange={setF('price')} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <input id="svc-category" type="text" className="form-input" placeholder="e.g. General" value={form.category} onChange={setF('category')} />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select id="svc-status" className="form-select" value={form.status} onChange={setF('status')}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea id="svc-desc" className="form-textarea" rows={3} placeholder="Describe this service…" value={form.description} onChange={setF('description')} required />
              </div>
              <div className="modal-ft">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button id="svc-save" type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving…' : modal === 'add' ? 'Add Service' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminServices;
