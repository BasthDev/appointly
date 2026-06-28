import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, DollarSign, AlertCircle, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import CustomerLayout from '../../components/CustomerLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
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

const STEPS = ['Layanan', 'Tanggal', 'Waktu', 'Review'];

const fmtDate = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('id-ID', {
    weekday:'long', day:'numeric', month:'long', year:'numeric',
  });

const BookAppointment: React.FC = () => {
  const { user } = useAuth();
  const { services, createBooking, getAvailableSlots } = useApp();
  const navigate = useNavigate();

  const [step,    setStep]    = useState(1);
  const [service, setService] = useState<Service | null>(null);
  const [date,    setDate]    = useState('');
  const [time,    setTime]    = useState('');
  const [notes,   setNotes]   = useState('');
  const [slots,   setSlots]   = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [submitting,   setSubmitting]   = useState(false);
  const [error,        setError]        = useState('');
  const [done,         setDone]         = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (step === 3 && service && date) {
      setSlotsLoading(true);
      setSlots([]);
      getAvailableSlots(service.$id, date)
        .then(s => setSlots(s))
        .catch(() => setSlots([]))
        .finally(() => setSlotsLoading(false));
    }
  }, [step, service, date]);

  const canNext = () => {
    if (step === 1) return !!service;
    if (step === 2) return !!date;
    if (step === 3) return !!time;
    return true;
  };

  const goNext = () => { setError(''); setStep(s => s + 1); };
  const goPrev = () => { setError(''); setStep(s => s - 1); };

  const handleSubmit = async () => {
    if (!user || !service) return;
    setSubmitting(true);
    setError('');
    try {
      await createBooking({
        customerId:    user.$id,
        customerName:  user.name,
        customerEmail: user.email,
        serviceId:     service.$id,
        serviceName:   service.name,
        date,
        time,
        notes,
        status: 'pending',
      });
      setDone(true);
    } catch (e: any) {
      setError(e?.message || 'Pemesanan gagal. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setDone(false); setStep(1); setService(null);
    setDate(''); setTime(''); setNotes(''); setError('');
  };

  // ── Success Screen ───────────────────────────────────────────────────────
  if (done) {
    return (
      <CustomerLayout>
        <div className="page-pad">
          <div className="card" style={{ maxWidth:480, margin:'3rem auto', textAlign:'center', padding:'2.75rem' }}>
            <div style={{ width:70, height:70, borderRadius:'50%', background:'rgba(16,185,129,.14)', border:'2px solid rgba(16,185,129,.3)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.35rem' }}>
              <CheckCircle size={30} style={{ color:'var(--success)' }} />
            </div>
            <h2 style={{ fontWeight:800, fontSize:'1.45rem', marginBottom:'.55rem' }}>Pemesanan Berhasil!</h2>
            <p style={{ color:'var(--text-2)', lineHeight:1.75, marginBottom:'1.75rem', fontSize:'.92rem' }}>
              Janji temu <strong>{service?.name}</strong> Anda pada <strong>{fmtDate(date)}</strong> pukul{' '}
              <strong>{time}</strong> telah berhasil dikirim.<br />
              Admin akan meninjau dan menyetujuinya segera.
            </p>
            <div style={{ display:'flex', gap:'.75rem', justifyContent:'center', flexWrap:'wrap' }}>
              <button className="btn btn-primary" onClick={() => navigate('/customer/bookings')}>
                Lihat Janji Temu Saya
              </button>
              <button className="btn btn-secondary" onClick={resetForm}>Pesan Lagi</button>
            </div>
          </div>
        </div>
      </CustomerLayout>
    );
  }

  // ── Main Form ────────────────────────────────────────────────────────────
  return (
    <CustomerLayout>
      <div className="page-pad">
        <div className="page-head">
          <h1 className="page-title">Pesan Janji Temu</h1>
          <p className="page-sub">Ikuti langkah-langkah untuk menjadwalkan layanan Anda.</p>
        </div>

        {/* Step indicator */}
        <div className="book-steps mb-6" style={{ maxWidth:580 }}>
          {STEPS.map((label, i) => {
            const sn = i + 1;
            const isDone   = step > sn;
            const isActive = step === sn;
            return (
              <React.Fragment key={label}>
                <div className="book-step">
                  <div className={`book-step-circle ${isDone ? 'bsc-done' : isActive ? 'bsc-active' : 'bsc-idle'}`}>
                    {isDone ? <CheckCircle size={15} /> : sn}
                  </div>
                  <span className={`book-step-lbl${isActive ? ' act' : ''}`}>{label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`book-connector${step > sn ? ' done' : ''}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="card" style={{ maxWidth:700 }}>

          {/* ── Step 1: Service ── */}
          {step === 1 && (
            <div>
              <h3 style={{ fontWeight:700, marginBottom:'1.2rem' }}>Pilih Layanan</h3>
              {services.length === 0 ? (
                <div className="empty-state"><div className="empty-ico">🔄</div><div>Memuat layanan…</div></div>
              ) : (
                <div className="book-service-grid">
                  {services.map(s => (
                    <div
                      key={s.$id}
                      className={`book-svc-card${service?.$id === s.$id ? ' selected' : ''}`}
                      onClick={() => setService(s)}
                    >
                      <div style={{ fontSize:'2rem', marginBottom:'.55rem' }}>{getEmoji(s.name)}</div>
                      <div style={{ fontWeight:700, marginBottom:'.3rem' }}>{s.name}</div>
                      <div style={{ fontSize:'.79rem', color:'var(--text-2)', marginBottom:'.6rem', lineHeight:1.5 }}>
                        {s.description.slice(0, 65)}{s.description.length > 65 ? '…' : ''}
                      </div>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                        <span style={{ color:'var(--primary)', fontWeight:700 }}>
                          Rp {s.price.toLocaleString('id-ID')}
                        </span>
                        <span style={{ color:'var(--text-3)', fontSize:'.77rem', display:'flex', alignItems:'center', gap:'.2rem' }}>
                          <Clock size={11} />{s.duration}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Step 2: Date ── */}
          {step === 2 && (
            <div>
              <h3 style={{ fontWeight:700, marginBottom:'1.2rem' }}>Pilih Tanggal</h3>

              {/* Selected service recap */}
              <div style={{ background:'var(--surface)', border:'1px solid var(--glass-border)', borderRadius:'var(--radius-lg)', padding:'1rem 1.2rem', marginBottom:'1.35rem', display:'flex', alignItems:'center', gap:'.85rem' }}>
                <div style={{ fontSize:'1.8rem' }}>{getEmoji(service!.name)}</div>
                <div>
                  <div style={{ fontWeight:700 }}>{service!.name}</div>
                  <div style={{ fontSize:'.8rem', color:'var(--text-2)' }}>
                    Rp {service!.price.toLocaleString('id-ID')} · {service!.duration}
                  </div>
                </div>
              </div>

              <div className="form-group" style={{ maxWidth:260 }}>
                <label className="form-label">Pilih tanggal Anda</label>
                <div className="input-wrapper">
                  <Calendar size={15} className="input-icon" />
                  <input
                    id="book-date"
                    type="date"
                    className="form-input"
                    min={today}
                    value={date}
                    onChange={e => { setDate(e.target.value); setTime(''); }}
                    style={{ paddingLeft:'2.7rem', colorScheme:'dark' }}
                  />
                </div>
              </div>

              {date && (
                <div className="alert alert-info" style={{ marginTop:'1rem', maxWidth:400 }}>
                  <Calendar size={14} />
                  <strong>{fmtDate(date)}</strong>
                </div>
              )}
            </div>
          )}

          {/* ── Step 3: Time ── */}
          {step === 3 && (
            <div>
              <h3 style={{ fontWeight:700, marginBottom:'.4rem' }}>Pilih Waktu</h3>
              <p style={{ color:'var(--text-2)', fontSize:'.84rem', marginBottom:'1.25rem' }}>
                Slot tersedia untuk <strong>{fmtDate(date)}</strong>
              </p>
              {slotsLoading ? (
                <div style={{ textAlign:'center', padding:'2rem' }}>
                  <LoadingSpinner /><p style={{ color:'var(--text-2)', fontSize:'.84rem', marginTop:'.75rem' }}>Memeriksa ketersediaan…</p>
                </div>
              ) : slots.length === 0 ? (
                <div className="alert alert-error">
                  <AlertCircle size={15} />
                  Tidak ada slot tersedia untuk tanggal ini. Silakan kembali dan pilih tanggal lain.
                </div>
              ) : (
                <>
                  <div className="time-grid">
                    {slots.map(slot => (
                      <button
                        key={slot}
                        className={`time-slot${time === slot ? ' selected' : ''}`}
                        onClick={() => setTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <p style={{ color:'var(--text-3)', fontSize:'.77rem', marginTop:'.9rem' }}>
                    ● Hanya menampilkan slot tersedia. Waktu yang sudah dipesan disembunyikan.
                  </p>
                </>
              )}
            </div>
          )}

          {/* ── Step 4: Notes & Review ── */}
          {step === 4 && (
            <div>
              <h3 style={{ fontWeight:700, marginBottom:'1.2rem' }}>Review & Konfirmasi</h3>

              {/* Summary */}
              <div style={{ display:'flex', flexDirection:'column', gap:'.5rem', marginBottom:'1.4rem' }}>
                {[
                  { k:'Layanan',  v:`${getEmoji(service!.name)} ${service!.name}` },
                  { k:'Harga',    v:`Rp ${service!.price.toLocaleString('id-ID')}`          },
                  { k:'Durasi', v: service!.duration            },
                  { k:'Tanggal',     v: fmtDate(date)                },
                  { k:'Waktu',     v: time                         },
                ].map(({ k, v }) => (
                  <div key={k} className="review-row">
                    <span className="review-key">{k}</span>
                    <span className="review-val">{v}</span>
                  </div>
                ))}
              </div>

              <div className="form-group">
                <label className="form-label">Catatan Tambahan (opsional)</label>
                <textarea
                  id="book-notes"
                  className="form-textarea"
                  placeholder="Permintaan khusus, preferensi, atau info untuk penyedia layanan…"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={3}
                />
              </div>

              {error && (
                <div className="alert alert-error" style={{ marginTop:'1rem' }}>
                  <AlertCircle size={15} />{error}
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:'1.75rem', gap:'.75rem' }}>
            {step > 1 ? (
              <button className="btn btn-secondary" onClick={goPrev}>
                <ChevronLeft size={15} /> Kembali
              </button>
            ) : <div />}

            {step < 4 ? (
              <button className="btn btn-primary" onClick={goNext} disabled={!canNext()}>
                Lanjut <ChevronRight size={15} />
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
                <CheckCircle size={15} />
                {submitting ? 'Mengirim…' : 'Pesan Sekarang'}
              </button>
            )}
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default BookAppointment;
