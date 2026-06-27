import React from 'react';
import { Clock, DollarSign } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

const getEmoji = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult'))  return '🧑‍💼';
  if (n.includes('hair'))     return '✂️';
  if (n.includes('massage'))  return '💆';
  if (n.includes('dental'))   return '🦷';
  return '⭐';
};

const getImgClass = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult'))  return 'svc-img-consultation';
  if (n.includes('hair'))     return 'svc-img-haircut';
  if (n.includes('massage'))  return 'svc-img-massage';
  if (n.includes('dental'))   return 'svc-img-dental';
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
            <span className="section-label">What We Offer</span>
            <h1 className="section-title" style={{ marginTop:'.5rem' }}>Our Services</h1>
            <p className="section-desc" style={{ margin:'0 auto' }}>
              Premium services designed to meet your every need. Book any service instantly.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <section className="section">
          <div className="container">
            {services.length === 0 ? (
              <div className="empty-state">
                <div className="empty-ico">🛠️</div>
                <div className="empty-title">Loading Services</div>
                <div className="empty-desc">Fetching available services…</div>
              </div>
            ) : (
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
                          <DollarSign size={14} />{s.price}
                        </div>
                        <div className="svc-dur"><Clock size={13} /> {s.duration}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ServicesPage;
