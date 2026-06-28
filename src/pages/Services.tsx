import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Shield, Star, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

const getEmoji = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult') || n.includes('konsult'))  return '🧑‍💼';
  if (n.includes('hair') || n.includes('rambut'))     return '✂️';
  if (n.includes('massage') || n.includes('pijat'))  return '💆';
  if (n.includes('dental') || n.includes('gigi'))   return '🦷';
  return '⭐';
};

const getImgClass = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult') || n.includes('konsult'))  return 'svc-img-consultation';
  if (n.includes('hair') || n.includes('rambut'))     return 'svc-img-haircut';
  if (n.includes('massage') || n.includes('pijat'))  return 'svc-img-massage';
  if (n.includes('dental') || n.includes('gigi'))   return 'svc-img-dental';
  return 'svc-img-default';
};

const ServicesPage: React.FC = () => {
  const { services } = useApp();

  return (
    <>
      <Navbar />

      <main id="main-content">
        {/* Page header */}
        <div style={{
          paddingTop:'8rem', paddingBottom:'3rem', textAlign:'center',
          background:'linear-gradient(140deg,#08080f 0%,#0d0b20 100%)',
          position:'relative', overflow:'hidden',
        }}>
          <div className="orb" style={{ width:400, height:400, background:'radial-gradient(circle,rgba(108,99,255,.2) 0%,transparent 70%)', top:-100, right:-50, position:'absolute', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none' }} />
          <div className="container" style={{ position:'relative', zIndex:1 }}>
            <span className="section-label">Layanan Kami</span>
            <h1 className="section-title" style={{ marginTop:'.5rem' }}>Daftar Layanan</h1>
            <p className="section-desc" style={{ margin:'0 auto' }}>
              Layanan terbaik yang dirancang untuk memenuhi setiap kebutuhan Anda. Pesan janji temu sekarang.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <section className="section">
          <div className="container">
            {services.length === 0 ? (
              <div className="empty-state">
                <div className="empty-ico">🛠️</div>
                <div className="empty-title">Memuat Layanan</div>
                <div className="empty-desc">Mengambil daftar layanan jasa aktif…</div>
              </div>
            ) : (
              <>
                <div className="services-grid">
                  {services.map(s => (
                    <div key={s.$id} className="svc-card">
                      <div className={`svc-img ${getImgClass(s.name)}`}>{getEmoji(s.name)}</div>
                      <div className="svc-body">
                        <div className="svc-name">{s.name}</div>
                        {s.category && (
                          <span className="badge badge-active" style={{ marginBottom:'.6rem' }}>{s.category}</span>
                        )}
                        <div className="svc-desc">{s.description}</div>
                        <div className="svc-meta">
                          <div className="svc-price" style={{ display:'flex', alignItems:'center', gap:'.25rem' }}>
                            Rp {s.price.toLocaleString('id-ID')}
                          </div>
                          <div className="svc-dur"><Clock size={13} /> {s.duration}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Why Choose Us */}
                <div style={{ marginTop:'4rem' }}>
                  <div className="section-head" style={{ textAlign:'center' }}>
                    <span className="section-label">Keunggulan Kami</span>
                    <h2 className="section-title">Mengapa Memilih Appointly?</h2>
                    <p className="section-desc">Kami berkomitmen memberikan pengalaman booking terbaik untuk Anda.</p>
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1.5rem', marginTop:'2rem' }}>
                    {[
                      { icon:Clock, title:'Booking Cepat', desc:'Lakukan booking dalam hitungan menit tanpa ribet.' },
                      { icon:Shield, title:'Aman & Terpercaya', desc:'Data dan transaksi Anda terlindungi dengan enkripsi.' },
                      { icon:Star, title:'Layanan Premium', desc:'Akses ke penyedia layanan profesional dan terverifikasi.' },
                      { icon:Users, title:'Dukungan 24/7', desc:'Tim support kami siap membantu kapan saja.' },
                    ].map(({ icon: Icon, title, desc }) => (
                      <div key={title} className="card" style={{ padding:'1.5rem', textAlign:'center' }}>
                        <div style={{ width:60, height:60, borderRadius:'50%', background:'rgba(108,99,255,.15)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
                          <Icon size={28} style={{ color:'var(--primary)' }} />
                        </div>
                        <div style={{ fontWeight:700, marginBottom:'.5rem' }}>{title}</div>
                        <div style={{ fontSize:'.85rem', color:'var(--text-2)', lineHeight:1.6 }}>{desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div style={{ marginTop:'4rem', textAlign:'center' }}>
                  <div className="card" style={{ padding:'2.5rem', maxWidth:600, margin:'0 auto', background:'linear-gradient(135deg,rgba(108,99,255,.1),rgba(247,37,133,.05))', border:'1px solid rgba(108,99,255,.25)' }}>
                    <h2 style={{ fontWeight:800, fontSize:'1.5rem', marginBottom:'1rem' }}>Siap untuk Booking?</h2>
                    <p style={{ color:'var(--text-2)', marginBottom:'1.5rem', lineHeight:1.7 }}>
                      Daftar sekarang dan nikmati kemudahan booking layanan jasa dengan Appointly.
                    </p>
                    <Link to="/register" className="btn btn-primary btn-lg">
                      Buat Akun Gratis
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ServicesPage;
