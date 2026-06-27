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

const STEPS = ['Service', 'Date', 'Time', 'Review'];

const fmtDate = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
    weekday:'long', month:'long', day:'numeric', year:'numeric',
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
      setError(e?.message || 'Booking failed. Please try again.');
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
            <h2 style={{ fontWeight:800, fontSize:'1.45rem', marginBottom:'.55rem' }}>Booking Submitted!</h2>
            <p style={{ color:'var(--text-2)', lineHeight:1.75, marginBottom:'1.75rem', fontSize:'.92rem' }}>
              Your <strong>{service?.name}</strong> appointment on <strong>{fmtDate(date)}</strong> at{' '}
              <strong>{time}</strong> has been submitted successfully.<br />
              The admin will review and approve it shortly.
            </p>
            <div style={{ display:'flex', gap:'.75rem', justifyContent:'center', flexWrap:'wrap' }}>
              <button className="btn btn-primary" onClick={() => navigate('/customer/bookings')}>
                View My Bookings
              </button>
              <button className="btn btn-secondary" onClick={resetForm}>Book Another</button>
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
          <h1 className="page-title">Book Appointment</h1>
          <p className="page-sub">Follow the steps to schedule your service.</p>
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
              <h3 style={{ fontWeight:700, marginBottom:'1.2rem' }}>Select a Service</h3>
              {services.length === 0 ? (
                <div className="empty-state"><div className="empty-ico">🔄</div><div>Loading services…</div></div>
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
                          ${s.price}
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
              <h3 style={{ fontWeight:700, marginBottom:'1.2rem' }}>Select a Date</h3>

              {/* Selected service recap */}
              <div style={{ background:'var(--surface)', border:'1px solid var(--glass-border)', borderRadius:'var(--radius-lg)', padding:'1rem 1.2rem', marginBottom:'1.35rem', display:'flex', alignItems:'center', gap:'.85rem' }}>
                <div style={{ fontSize:'1.8rem' }}>{getEmoji(service!.name)}</div>
                <div>
                  <div style={{ fontWeight:700 }}>{service!.name}</div>
                  <div style={{ fontSize:'.8rem', color:'var(--text-2)' }}>
                    ${service!.price} · {service!.duration}
                  </div>
                </div>
              </div>

              <div className="form-group" style={{ maxWidth:260 }}>
                <label className="form-label">Choose your date</label>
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
              <h3 style={{ fontWeight:700, marginBottom:'.4rem' }}>Select a Time</h3>
              <p style={{ color:'var(--text-2)', fontSize:'.84rem', marginBottom:'1.25rem' }}>
                Available slots for <strong>{fmtDate(date)}</strong>
              </p>
              {slotsLoading ? (
                <div style={{ textAlign:'center', padding:'2rem' }}>
                  <LoadingSpinner /><p style={{ color:'var(--text-2)', fontSize:'.84rem', marginTop:'.75rem' }}>Checking availability…</p>
                </div>
              ) : slots.length === 0 ? (
                <div className="alert alert-error">
                  <AlertCircle size={15} />
                  No available slots for this date. Please go back and select a different date.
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
                    ● Only showing available slots. Booked times are hidden.
                  </p>
                </>
              )}
            </div>
          )}

          {/* ── Step 4: Notes & Review ── */}
          {step === 4 && (
            <div>
              <h3 style={{ fontWeight:700, marginBottom:'1.2rem' }}>Review & Confirm</h3>

              {/* Summary */}
              <div style={{ display:'flex', flexDirection:'column', gap:'.5rem', marginBottom:'1.4rem' }}>
                {[
                  { k:'Service',  v:`${getEmoji(service!.name)} ${service!.name}` },
                  { k:'Price',    v:`$${service!.price}`          },
                  { k:'Duration', v: service!.duration            },
                  { k:'Date',     v: fmtDate(date)                },
                  { k:'Time',     v: time                         },
                ].map(({ k, v }) => (
                  <div key={k} className="review-row">
                    <span className="review-key">{k}</span>
                    <span className="review-val">{v}</span>
                  </div>
                ))}
              </div>

              <div className="form-group">
                <label className="form-label">Additional Notes (optional)</label>
                <textarea
                  id="book-notes"
                  className="form-textarea"
                  placeholder="Any special requests, preferences, or info for the service provider…"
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
                <ChevronLeft size={15} /> Back
              </button>
            ) : <div />}

            {step < 4 ? (
              <button className="btn btn-primary" onClick={goNext} disabled={!canNext()}>
                Continue <ChevronRight size={15} />
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
                <CheckCircle size={15} />
                {submitting ? 'Submitting…' : 'Book Now'}
              </button>
            )}
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default BookAppointment;
