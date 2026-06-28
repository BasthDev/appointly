import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarPlus, Sparkles, Star, ChevronDown, ChevronUp,
  Clock, DollarSign, CheckCircle, Phone, Mail, MapPin, Send, AlertCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

// ── Helpers ────────────────────────────────────────────────────────────────────

const getServiceEmoji = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult') || n.includes('konsult'))  return '🧑‍💼';
  if (n.includes('hair') || n.includes('rambut'))     return '✂️';
  if (n.includes('massage') || n.includes('pijat'))  return '💆';
  if (n.includes('dental') || n.includes('gigi'))   return '🦷';
  return '⭐';
};

const getServiceImgClass = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('consult') || n.includes('konsult'))  return 'svc-img-consultation';
  if (n.includes('hair') || n.includes('rambut'))     return 'svc-img-haircut';
  if (n.includes('massage') || n.includes('pijat'))  return 'svc-img-massage';
  if (n.includes('dental') || n.includes('gigi'))   return 'svc-img-dental';
  return 'svc-img-default';
};

// ── Data Statis Bahasa Indonesia ───────────────────────────────────────────────

const TESTIMONIALS = [
  {
    text: 'Appointly membuat pemesanan konsultasi saya menjadi sangat mudah! Tampilannya sangat estetis dan seluruh proses memakan waktu kurang dari 2 menit.',
    name: 'Sarah M.', role: 'Manajer Pemasaran', rating: 5, color: '#6c63ff',
  },
  {
    text: 'Saya suka bagaimana saya bisa melihat ketersediaan jadwal secara langsung dan memesan janji temu tanpa perlu bertukar email. Sangat direkomendasikan!',
    name: 'James K.', role: 'Software Engineer', rating: 5, color: '#f72585',
  },
  {
    text: 'Dashboard admin adalah penyelamat untuk mengelola salon saya. Klien saya memesan langsung dan saya langsung menerima notifikasi saat itu juga.',
    name: 'Lena P.', role: 'Pemilik Salon', rating: 5, color: '#4cc9f0',
  },
];

const FAQS = [
  { q: 'Bagaimana cara memesan janji temu?', a: 'Daftar atau masuk ke akun Anda, buka menu "Buat Janji", pilih layanan yang Anda inginkan, pilih tanggal dan slot waktu yang tersedia, tambahkan catatan jika ada, lalu kirim. Proses ini memakan waktu kurang dari 2 menit.' },
  { q: 'Apakah saya bisa membatalkan pesanan?', a: 'Ya! Anda dapat membatalkan pesanan yang masih dalam status "Menunggu Persetujuan". Jika pesanan sudah disetujui atau selesai, silakan hubungi kami secara langsung.' },
  { q: 'Berapa lama proses persetujuan?', a: 'Tim kami biasanya meninjau dan menyetujui pesanan dalam beberapa jam. Anda akan melihat pembaruan status secara langsung di halaman dashboard "Janji Temu Saya".' },
  { q: 'Apakah informasi saya aman?', a: 'Tentu saja. Kami menggunakan sistem otentikasi aman dari Appwrite dan semua data dienkripsi. Informasi pribadi Anda tidak akan pernah dibagikan kepada pihak ketiga.' },
  { q: 'Metode pembayaran apa saja yang diterima?', a: 'Pembayaran dilakukan secara langsung di tempat saat janji temu berlangsung. Kami menerima uang tunai, kartu debit/kredit, serta pembayaran seluler (Qris/e-wallet).' },
  { q: 'Apakah saya bisa mengubah jadwal?', a: 'Untuk saat ini, silakan batalkan pesanan Anda yang masih pending lalu buat pesanan baru pada waktu yang diinginkan. Fitur ubah jadwal secara langsung akan segera hadir.' },
];

// ── Sub-Bagian Halaman ─────────────────────────────────────────────────────────

const HeroSection: React.FC = () => (
  <section className="hero" id="home">
    <div className="orb orb-1" />
    <div className="orb orb-2" />
    <div className="orb orb-3" />

    <div className="hero-content">
      <div>
        <div className="hero-pill">
          <Sparkles size={13} /> Pesan lebih pintar, hidup lebih mudah
        </div>
        <h1 className="hero-title">
          Janji Temu<br />
          <span className="gradient-text">Terjadwal</span><br />
          Tanpa Ribet
        </h1>
        <p className="hero-desc">
          Temukan dan pesan layanan premium dalam hitungan detik. Mulai dari konsultasi 
          hingga perawatan kesehatan — semua dalam satu platform yang elegan.
        </p>
        <div className="hero-cta">
          <Link to="/register" className="btn btn-primary btn-lg">
            <CalendarPlus size={17} /> Pesan Sekarang
          </Link>
          <a href="#services" className="btn btn-secondary btn-lg">
            Jelajahi Layanan
          </a>
        </div>
        <div className="hero-stats">
          {[
            { val:'500+',   lbl:'Klien Puas'  },
            { val:'4.9★',   lbl:'Rating Rata-rata' },
            { val:'4',      lbl:'Layanan Ahli' },
            { val:'<2 Menit', lbl:'Waktu Pesan' },
          ].map(({ val, lbl }) => (
            <div key={lbl} className="hero-stat-item" style={{ textAlign:'center' }}>
              <div className="hero-stat-val">{val}</div>
              <div className="hero-stat-lbl">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual mockup kartu booking */}
      <div className="hero-visual">
        <div className="float-card">
          <div style={{ display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'1.1rem' }}>
            <CalendarPlus size={19} style={{ color:'var(--primary)' }} />
            <span style={{ fontWeight:700 }}>Buat Janji Temu</span>
          </div>
          {[
            { k:'Layanan', v:'Konsultasi Bisnis' },
            { k:'Tanggal', v:'28 Jun 2026' },
            { k:'Waktu',   v:'10:00 AM'     },
          ].map(({ k, v }) => (
            <div key={k} className="review-row">
              <span className="review-key">{k}</span>
              <span className="review-val">{v}</span>
            </div>
          ))}
          <button className="btn btn-primary w-full" style={{ marginTop:'1rem' }}>
            <CheckCircle size={15} /> Konfirmasi Pemesanan
          </button>
        </div>
        <div className="float-card-sm fc-top">
          <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
            <div style={{ width:30, height:30, borderRadius:'50%', background:'var(--success)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <CheckCircle size={15} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:'.82rem' }}>Dikonfirmasi!</div>
              <div style={{ color:'var(--text-3)', fontSize:'.73rem' }}>Potong Rambut · 2:00 PM</div>
            </div>
          </div>
        </div>
        <div className="float-card-sm fc-bot">
          <div style={{ display:'flex', alignItems:'center', gap:'.5rem' }}>
            <span style={{ fontSize:'1.35rem' }}>⭐</span>
            <div>
              <div style={{ fontWeight:700, fontSize:'.82rem' }}>Rating 4.9 / 5</div>
              <div style={{ color:'var(--text-3)', fontSize:'.73rem' }}>500+ ulasan</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutSection: React.FC = () => (
  <section className="section section-dark" id="about">
    <div className="container">
      <div className="section-head">
        <span className="section-label">Tentang Kami</span>
        <h2 className="section-title">Mengapa Memilih Appointly?</h2>
        <p className="section-desc">
          Kami membangun Appointly untuk menghilangkan hambatan dalam menjadwalkan janji temu — baik bagi pelanggan maupun penyedia jasa.
        </p>
      </div>
      <div className="about-grid" style={{ maxWidth:900, margin:'0 auto' }}>
        <div>
          <h3 style={{ fontSize:'1.35rem', fontWeight:800, marginBottom:'1rem', lineHeight:1.3 }}>
            Didesain khusus untuk industri jasa modern
          </h3>
          <p style={{ color:'var(--text-2)', lineHeight:1.8, marginBottom:'1.25rem', fontSize:'.93rem' }}>
            Baik Anda seorang pelanggan yang mencari kepraktisan booking atau pemilik bisnis yang ingin menyederhanakan 
            operasional harian, Appointly hadir memberikan solusi terbaik. Platform kami menggabungkan keindahan desain 
            dengan fitur fungsional yang andal.
          </p>
          <p style={{ color:'var(--text-2)', lineHeight:1.8, fontSize:'.93rem' }}>
            Didukung oleh basis data waktu nyata, setiap pemesanan dilacak langsung mulai dari pengajuan hingga selesai, 
            memberikan transparansi penuh bagi pelanggan dan administrator.
          </p>
        </div>
        <div className="about-feats">
          {[
            { icon:'⚡', title:'Booking Instan',   desc:'Pesan waktu janji temu dalam waktu kurang dari 2 menit saja.' },
            { icon:'🔒', title:'Aman & Privat',    desc:'Data pribadi Anda dilindungi dengan standar keamanan tingkat tinggi.' },
            { icon:'📊', title:'Pelacakan Nyata',  desc:'Pantau status persetujuan jadwal Anda secara waktu nyata.' },
            { icon:'🤝', title:'Layanan Ahli',     desc:'Semua penyedia jasa di platform kami telah terverifikasi secara resmi.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="about-feat">
              <div className="af-icon" style={{ fontSize:'1.2rem' }}>{icon}</div>
              <div className="af-title">{title}</div>
              <div className="af-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ServicesSection: React.FC = () => {
  const { services } = useApp();
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <span className="section-label">Layanan Kami</span>
          <h2 className="section-title">Layanan Terbaik Untuk Anda</h2>
          <p className="section-desc">
            Pilihlah salah satu dari berbagai jasa terbaik kami yang disiapkan khusus untuk melebihi ekspektasi Anda.
          </p>
        </div>
        <div className="services-grid">
          {services.length > 0 ? services.map(s => (
            <div key={s.$id} className="svc-card">
              <div className={`svc-img ${getServiceImgClass(s.name)}`}>
                {getServiceEmoji(s.name)}
              </div>
              <div className="svc-body">
                <div className="svc-name">{s.name}</div>
                <div className="svc-desc">{s.description}</div>
                <div className="svc-meta">
                  <div className="svc-price">Rp {s.price.toLocaleString('id-ID')}</div>
                  <div className="svc-dur"><Clock size={13} /> {s.duration}</div>
                </div>
              </div>
            </div>
          )) : (
            // Fallback kartu bawaan jika data dari Appwrite sedang dimuat
            ['Konsultasi Bisnis','Potong Rambut & Styling','Pijat Relaksasi Tubuh','Pemeriksaan Gigi'].map((name, i) => (
              <div key={i} className="svc-card">
                <div className={`svc-img ${getServiceImgClass(name)}`}>{getServiceEmoji(name)}</div>
                <div className="svc-body">
                  <div className="svc-name">{name}</div>
                  <div className="svc-desc" style={{ color:'var(--text-3)', fontSize:'.82rem' }}>Memuat layanan…</div>
                  <div className="svc-meta">
                    <div className="svc-price">—</div>
                    <div className="svc-dur"><Clock size={13} /> — menit</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{ textAlign:'center', marginTop:'2.5rem' }}>
          <Link to="/register" className="btn btn-primary btn-lg">
            <CalendarPlus size={17} /> Pesan Sekarang
          </Link>
        </div>
      </div>
    </section>
  );
};

const HowItWorksSection: React.FC = () => (
  <section className="section section-dark" id="how-it-works">
    <div className="container">
      <div className="section-head">
        <span className="section-label">Alur Pemesanan</span>
        <h2 className="section-title">Cara Kerja Appointly</h2>
        <p className="section-desc">Pesan janji temu Anda hanya dengan 3 langkah praktis.</p>
      </div>
      <div className="steps-grid">
        {[
          { n:'1', title:'Pilih Layanan',   desc:'Jelajahi berbagai jasa pilihan kami dan tentukan yang Anda butuhkan.', icon:'🛠️' },
          { n:'2', title:'Pilih Slot Waktu', desc:'Tentukan tanggal dan jam slot kosong yang tersedia secara langsung.', icon:'📅' },
          { n:'3', title:'Dapatkan Jadwal',  desc:'Kirim pesanan dan tunggu konfirmasi persetujuan dari admin kami.', icon:'✅' },
        ].map(({ n, title, desc, icon }) => (
          <div key={n} className="step-card">
            <div className="step-num">{n}</div>
            <div style={{ fontSize:'1.5rem', marginBottom:'.6rem' }}>{icon}</div>
            <div className="step-title">{title}</div>
            <div className="step-desc">{desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsSection: React.FC = () => (
  <section className="section" id="testimonials">
    <div className="container">
      <div className="section-head">
        <span className="section-label">Ulasan Pelanggan</span>
        <h2 className="section-title">Dipercaya Oleh Ratusan Pengguna</h2>
        <p className="section-desc">Testimoni nyata dari pelanggan setia yang menggunakan Appointly setiap hari.</p>
      </div>
      <div className="testi-grid">
        {TESTIMONIALS.map(({ text, name, role, rating, color }) => (
          <div key={name} className="testi-card">
            <div className="testi-quote">"</div>
            <div className="testi-stars">
              {Array.from({ length: rating }).map((_, i) => (
                <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
            <p className="testi-text">{text}</p>
            <div className="testi-author">
              <div className="testi-av" style={{ background: color }}>{name.charAt(0)}</div>
              <div>
                <div className="testi-name">{name}</div>
                <div className="testi-role-txt">{role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section section-dark" id="faq">
      <div className="container">
        <div className="section-head">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Pertanyaan yang Sering Diajukan</h2>
          <p className="section-desc">Punya pertanyaan seputar layanan kami? Berikut jawabannya.</p>
        </div>
        <div className="faq-list">
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                {q}
                {open === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {open === i && <div className="faq-a">{a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection: React.FC = () => {
  const { createMessage } = useApp();
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await createMessage(form);
      setSent(true);
    } catch {
      setError('Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="section-label">Hubungi Kami</span>
          <h2 className="section-title">Kontak Kami</h2>
          <p className="section-desc">Punya pertanyaan atau butuh bantuan lebih lanjut? Kami siap mendengarkan.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-items">
            {[
              { icon: Phone,   label:'Telepon',   value:'+1 (555) 000-0000'        },
              { icon: Mail,    label:'Email',   value:'contact@appointly.com'    },
              { icon: MapPin,  label:'Alamat', value:'123 Main St, City, Country' },
              { icon: Clock,   label:'Jam Kerja',   value:'Senin–Jumat: 9 AM – 6 PM'     },
            ].map(({ icon:Icon, label, value }) => (
              <div key={label} className="ci-item">
                <div className="ci-icon"><Icon size={18} /></div>
                <div>
                  <div style={{ fontWeight:600, fontSize:'.88rem', marginBottom:'.15rem' }}>{label}</div>
                  <div style={{ color:'var(--text-2)', fontSize:'.84rem' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-form-card">
            {sent ? (
              <div style={{ textAlign:'center', padding:'2rem 0' }}>
                <CheckCircle size={48} style={{ color:'var(--success)', margin:'0 auto 1rem' }} />
                <h3 style={{ fontWeight:700, marginBottom:'.5rem' }}>Pesan Terkirim!</h3>
                <p style={{ color:'var(--text-2)', fontSize:'.88rem' }}>Terima kasih, kami akan menghubungi Anda kembali dalam waktu 24 jam.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                <h3 style={{ fontWeight:700, fontSize:'1.1rem', marginBottom:'.25rem' }}>Kirim Pesan</h3>
                {error && <div className="alert alert-error"><AlertCircle size={15} />{error}</div>}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Nama Anda</label>
                    <input id="contact-name" type="text" className="form-input" placeholder="John Doe"
                      value={form.name} onChange={set('name')} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Anda</label>
                    <input id="contact-email" type="email" className="form-input" placeholder="you@example.com"
                      value={form.email} onChange={set('email')} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subjek</label>
                  <input id="contact-subject" type="text" className="form-input" placeholder="Apa yang ingin Anda tanyakan?"
                    value={form.subject} onChange={set('subject')} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Pesan</label>
                  <textarea id="contact-message" className="form-textarea" placeholder="Tuliskan pesan Anda di sini…"
                    value={form.message} onChange={set('message')} required />
                </div>
                <button id="contact-submit" type="submit" className="btn btn-primary w-full" disabled={loading}>
                  <Send size={15} /> {loading ? 'Mengirim…' : 'Kirim Pesan'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Halaman Utama ─────────────────────────────────────────────────────────────

const Home: React.FC = () => (
  <>
    <Navbar />
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Home;
