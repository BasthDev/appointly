import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Star, Clock, Users, Award } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TEAM = [
  { name:'Alex Johnson', role:'Pendiri & CEO',     emoji:'👨‍💼', bio:'10+ tahun pengalaman di industri teknologi.' },
  { name:'Maria Chen',   role:'Kepala Operasional', emoji:'👩‍💼', bio:'Ahli dalam manajemen operasional dan layanan pelanggan.' },
  { name:'Sam Davis',    role:'Developer Utama',     emoji:'👨‍💻', bio:'Spesialis dalam pengembangan web dan sistem backend.' },
  { name:'Linda Wang',   role:'Manajer Produk',      emoji:'👩‍💻', bio:'Fokus pada pengalaman pengguna dan desain produk.' },
];

const VALUES = [
  { icon:Shield,       title:'Kepercayaan & Keamanan', desc:'Data Anda selalu aman dengan perlindungan tingkat perusahaan.' },
  { icon:Star,         title:'Kualitas Utama',         desc:'Kami hanya bermitra dengan penyedia layanan jasa terbaik.'          },
  { icon:Clock,        title:'Waktu Anda Berharga',    desc:'Proses booking cepat yang menghargai waktu berharga Anda.'    },
  { icon:Users,        title:'Fokus Komunitas',        desc:'Didesain khusus untuk memenuhi kebutuhan pelanggan dan penyedia jasa.' },
  { icon:CheckCircle,  title:'Keandalan Sistem',       desc:'Sistem andal 99.9% dengan konfirmasi booking waktu nyata.'        },
  { icon:Award,        title:'Tenaga Ahli Bersertifikat', desc:'Semua penyedia jasa telah diverifikasi dan ditinjau berkala.'        },
];

const TIMELINE = [
  { year:'2023', title:'Ide Awal', desc:'Appointly lahir dari kebutuhan akan sistem booking yang lebih baik.' },
  { year:'2024', title:'Peluncuran Beta', desc:'Versi beta diluncurkan dengan 50 pengguna awal.' },
  { year:'2025', title:'Ekspansi Layanan', desc:'Menambahkan lebih banyak kategori layanan dan fitur.' },
  { year:'2026', title:'Pertumbuhan', desc:'Mencapai 500+ pelanggan aktif dan terus bertumbuh.' },
];

const TESTIMONIALS = [
  { name:'Budi Santoso', role:'Pemilik Salon', text:'Appointly mengubah cara saya mengelola janji temu. Sangat efisien!' },
  { name:'Siti Rahayu', role:'Pelanggan', text:'Sangat mudah digunakan. Booking jadi lebih cepat dan praktis.' },
  { name:'Andi Wijaya', role:'Dokter Gigi', text:'Sistem yang andal untuk klinik saya. Sangat membantu operasional.' },
];

const About: React.FC = () => (
  <>
    <Navbar />

    <main id="main-content">
      {/* Hero */}
      <div className="about-hero">
        <div className="orb" style={{ position:'absolute', width:500, height:500, background:'radial-gradient(circle,rgba(108,99,255,.22) 0%,transparent 70%)', top:-100, right:-80, borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none' }} />
        <div className="container" style={{ position:'relative', zIndex:1, textAlign:'center' }}>
          <span className="section-label">Cerita Kami</span>
          <h1 className="section-title" style={{ marginTop:'.5rem', marginBottom:'1rem' }}>
            Tentang <span className="gradient-text">Appointly</span>
          </h1>
          <p className="section-desc" style={{ margin:'0 auto', fontSize:'1.05rem', maxWidth:600 }}>
            Misi kami adalah membuat pemesanan janji temu menjadi mudah, transparan, dan menyenangkan bagi semua orang yang terlibat.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div>
              <span className="section-label">Misi Kami</span>
              <h2 style={{ fontSize:'1.85rem', fontWeight:800, margin:'.5rem 0 1rem', lineHeight:1.2 }}>
                Menyederhanakan cara orang memesan layanan jasa
              </h2>
              <p style={{ color:'var(--text-2)', lineHeight:1.82, marginBottom:'1.25rem', fontSize:'.95rem' }}>
                Appointly lahir dari sebuah rasa frustrasi sederhana: memesan janji temu tidak seharusnya rumit. Kami menghabiskan banyak waktu untuk menelepon bolak-balik, mengisi formulir kertas, dan sering kehilangan catatan jadwal. Karena itu, kami membangun solusi yang selalu kami inginkan.
              </p>
              <p style={{ color:'var(--text-2)', lineHeight:1.82, fontSize:'.95rem', marginBottom:'2rem' }}>
                Kini, Appointly mendukung pemesanan bagi ratusan pelanggan dan penyedia jasa, menghadirkan kejelasan serta kenyamanan di setiap interaksi.
              </p>
              <Link to="/register" className="btn btn-primary btn-lg">
                Mulai Booking Hari Ini
              </Link>
            </div>
            <div className="about-feats">
              {[
                { n:'500+', lbl:'Klien Puas'  },
                { n:'4.9',  lbl:'Rating Rata-rata' },
                { n:'4',    lbl:'Layanan Ahli' },
                { n:'24 Jam', lbl:'Respon Dukungan' },
              ].map(({ n, lbl }) => (
                <div key={lbl} className="about-feat" style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'2rem', fontWeight:900, background:'linear-gradient(135deg,var(--primary),var(--secondary))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:'.4rem' }}>{n}</div>
                  <div style={{ fontSize:'.88rem', color:'var(--text-2)' }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <span className="section-label">Prinsip Kami</span>
            <h2 className="section-title">Nilai-Nilai Kami</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1.25rem' }}>
            {VALUES.map(({ icon:Icon, title, desc }) => (
              <div key={title} className="about-feat">
                <div className="af-icon"><Icon size={20} /></div>
                <div className="af-title">{title}</div>
                <div className="af-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-label">Tim Kami</span>
            <h2 className="section-title">Kenali Tim Kami</h2>
            <p className="section-desc">Tim yang berdedikasi tinggi di balik pengembangan Appointly.</p>
          </div>
          <div style={{ display:'flex', justifyContent:'center', gap:'1.5rem', flexWrap:'wrap' }}>
            {TEAM.map(({ name, role, emoji, bio }) => (
              <div key={name} className="card" style={{ textAlign:'center', width:220, padding:'1.5rem' }}>
                <div style={{ fontSize:'3.5rem', marginBottom:'1rem' }}>{emoji}</div>
                <div style={{ fontWeight:700, marginBottom:'.25rem' }}>{name}</div>
                <div style={{ fontSize:'.82rem', color:'var(--primary)', fontWeight:600, marginBottom:'.5rem' }}>{role}</div>
                <div style={{ fontSize:'.78rem', color:'var(--text-2)', lineHeight:1.5 }}>{bio}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <span className="section-label">Perjalanan Kami</span>
            <h2 className="section-title">Sejarah Appointly</h2>
            <p className="section-desc">Dari ide sederhana menjadi platform terpercaya.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'1.5rem' }}>
            {TIMELINE.map(({ year, title, desc }) => (
              <div key={year} className="card" style={{ padding:'1.5rem', position:'relative' }}>
                <div style={{ fontSize:'2rem', fontWeight:900, color:'var(--primary)', marginBottom:'.5rem' }}>{year}</div>
                <div style={{ fontWeight:700, marginBottom:'.5rem' }}>{title}</div>
                <div style={{ fontSize:'.85rem', color:'var(--text-2)', lineHeight:1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-label">Kata Mereka</span>
            <h2 className="section-title">Testimoni Pelanggan</h2>
            <p className="section-desc">Apa kata pengguna tentang Appointly.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1.5rem' }}>
            {TESTIMONIALS.map(({ name, role, text }) => (
              <div key={name} className="card" style={{ padding:'1.5rem' }}>
                <div style={{ fontSize:'1.5rem', marginBottom:'1rem' }}>💬</div>
                <p style={{ fontStyle:'italic', color:'var(--text)', marginBottom:'1rem', lineHeight:1.7 }}>"{text}"</p>
                <div style={{ fontWeight:700 }}>{name}</div>
                <div style={{ fontSize:'.82rem', color:'var(--primary)' }}>{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-dark">
        <div className="container" style={{ textAlign:'center' }}>
          <h2 className="section-title">Siap untuk memulai?</h2>
          <p className="section-desc" style={{ margin:'0 auto 2rem' }}>
            Bergabunglah dengan ratusan pelanggan yang memesan lebih pintar dengan Appointly.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Buat Akun Gratis
          </Link>
        </div>
      </section>
    </main>

    <Footer />
  </>
);

export default About;
