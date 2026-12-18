import { useState } from 'react'
import {
  ArrowRight, Menu, X, GraduationCap, Users, BookOpen, BriefcaseBusiness,
  CalendarDays, Handshake, Instagram, Mail, MapPin, ChevronDown, Quote,
  Lightbulb, Target, Award, HeartHandshake, ExternalLink
} from 'lucide-react'

const navItems = [
  ['Beranda', 'beranda'], ['Tentang Kami', 'tentang'], ['Divisi', 'divisi'],
  ['Program Kerja', 'program'], ['Kegiatan', 'kegiatan'], ['Kontak', 'kontak']
]

const divisions = [
  { no: '01', title: 'Pendidikan', text: 'Mengembangkan wawasan akademik dan pengetahuan mahasiswa di bidang logistik.', icon: BookOpen },
  { no: '02', title: 'Kaderisasi', text: 'Membangun karakter, kepemimpinan, dan regenerasi organisasi yang berkelanjutan.', icon: Users },
  { no: '03', title: 'Hubungan Masyarakat', text: 'Menjalin komunikasi, kolaborasi, dan hubungan baik dengan pihak internal maupun eksternal.', icon: Handshake },
  { no: '04', title: 'Minat dan Bakat', text: 'Menjadi ruang pengembangan kreativitas, potensi, dan kebersamaan mahasiswa.', icon: Lightbulb },
]

const programs = [
  { tag: 'PENGEMBANGAN WAWASAN', title: 'Logistics Talk', text: 'Ruang berbagi ilmu bersama praktisi, alumni, dan akademisi untuk mengenal dunia logistik lebih dekat.', icon: BriefcaseBusiness },
  { tag: 'PENINGKATAN KETERAMPILAN', title: 'Skill Class', text: 'Kelas pengembangan keterampilan yang relevan dengan kebutuhan perkuliahan dan industri logistik.', icon: GraduationCap },
  { tag: 'PENGALAMAN INDUSTRI', title: 'Company Visit', text: 'Kunjungan industri untuk melihat secara langsung proses pergudangan, transportasi, dan rantai pasok.', icon: Target },
]

const activities = [
  { date: 'KEGIATAN AKADEMIK', title: 'Diskusi dan Sharing Session', text: 'Berbagi pengalaman perkuliahan, organisasi, dan peluang karier di bidang logistik.' },
  { date: 'KEGIATAN KEBERSAMAAN', title: 'HIMA PRO Futsal', text: 'Membangun kekompakan, sportivitas, dan hubungan antarmahasiswa.' },
  { date: 'KEGIATAN INTERAKTIF', title: 'Logistic Fun Quiz', text: 'Belajar konsep logistik melalui kuis yang ringan, menarik, dan edukatif.' },
]

function App() {
  const [active, setActive] = useState('beranda')
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)

  const goTo = (id: string) => {
    setActive(id)
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#beranda" onClick={() => setActive('beranda')}>
          <span className="brand-mark"><span>H</span><i /></span>
          <span className="brand-copy"><strong>HIMA TEKNIK LOGISTIK</strong><small>UNIVERSITAS SAINS DAN TEKNOLOGI INDONESIA</small></span>
        </a>
        <button className="menu-toggle" aria-label="Buka navigasi" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, id]) => <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => goTo(id)}>{label}</button>)}
          <button className="nav-cta" onClick={() => goTo('kontak')}>Gabung HIMA <ArrowRight size={16} /></button>
        </nav>
      </header>

      <main>
        <section className="hero" id="beranda">
          <div className="hero-pattern" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> ORGANISASI MAHASISWA · USTI</div>
            <h1>Membangun Generasi<br /><em>Logistik</em> yang Unggul.</h1>
            <p className="hero-lead">Bersama HIMA Teknik Logistik, tumbuh menjadi mahasiswa yang inovatif, profesional, dan siap menghadapi tantangan industri masa depan.</p>
            <div className="hero-actions">
              <button className="button button-lime" onClick={() => goTo('tentang')}>Kenali HIMA Kami <ArrowRight size={18} /></button>
              <button className="button button-outline" onClick={() => goTo('program')}>Lihat Program Kerja</button>
            </div>
            <div className="hero-note"><span className="note-line" /> WADAH KOLABORASI DAN PENGEMBANGAN MAHASISWA</div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-center"><div className="visual-symbol">H<span>+</span></div><div className="visual-caption">LOGISTICS<br />MOVES THE FUTURE</div></div>
            <div className="float-card card-top"><span className="float-icon"><GraduationCap size={18}/></span><span><b>Grow Together</b><small>Belajar & berkembang</small></span></div>
            <div className="float-card card-bottom"><span className="float-icon"><Users size={18}/></span><span><b>One Community</b><small>Kolaborasi tanpa batas</small></span></div>
            <div className="visual-index">USTI <b> / </b> HIMA PRO</div>
          </div>
          <div className="hero-bottom"><span>01 — ORGANISASI</span><span>BERGERAK · BERKARYA · BERDAMPAK</span><span>SCROLL UNTUK MENJELAJAH <ChevronDown size={14}/></span></div>
        </section>

        <section className="intro section-pad" id="tentang">
          <div className="section-kicker">01 / TENTANG KAMI</div>
          <div className="intro-grid">
            <div><h2>Lebih dari sekadar<br /><em>organisasi.</em></h2></div>
            <div className="intro-copy"><p className="large-copy">HIMA Teknik Logistik USTI merupakan wadah bagi mahasiswa untuk belajar, berkolaborasi, menyampaikan aspirasi, dan mengembangkan potensi diri.</p><p>Kami percaya bahwa pengalaman berorganisasi adalah bagian penting dari proses membentuk generasi logistik yang memiliki wawasan, kepedulian, dan kemampuan untuk memberikan kontribusi nyata.</p><button className="text-link" onClick={() => goTo('visi-misi')}>Kenali arah gerak kami <ArrowRight size={17}/></button></div>
          </div>
          <div className="stats-row">
            <div className="stat"><strong>01</strong><span>Wadah aspirasi<br />mahasiswa</span></div>
            <div className="stat"><strong>02</strong><span>Ruang belajar dan<br />pengembangan diri</span></div>
            <div className="stat"><strong>03</strong><span>Jaringan kolaborasi<br />dan kebersamaan</span></div>
            <div className="stat stat-accent"><strong>USTI</strong><span>Universitas Sains dan<br />Teknologi Indonesia</span></div>
          </div>
        </section>

        <section className="vision section-pad" id="visi-misi">
          <div className="section-kicker light-kicker">02 / ARAH ORGANISASI</div>
          <div className="vision-grid">
            <div><span className="mini-label">VISI KAMI</span><h2>Aktif dalam gerakan.<br /><em>Inovatif</em> dalam gagasan.<br />Profesional dalam tindakan.</h2></div>
            <div className="mission-card"><div className="mission-icon"><Target /></div><span className="mini-label">MISI KAMI</span><ul><li>Mendorong peningkatan kualitas akademik dan wawasan mahasiswa Teknik Logistik.</li><li>Membangun karakter kepemimpinan, solidaritas, dan tanggung jawab.</li><li>Mengembangkan kreativitas serta potensi mahasiswa melalui kegiatan positif.</li><li>Memperluas relasi dan kolaborasi dengan lingkungan kampus maupun dunia industri.</li></ul></div>
          </div>
        </section>

        <section className="division section-pad" id="divisi">
          <div className="section-kicker">03 / STRUKTUR KERJA</div>
          <div className="section-heading"><div><h2>Satu tujuan,<br /><em>empat peran.</em></h2></div><p>Setiap divisi memiliki peran dan tanggung jawab untuk menjalankan roda organisasi serta menghadirkan kegiatan yang bermanfaat.</p></div>
          <div className="division-grid">{divisions.map(d => { const Icon = d.icon; return <article className="division-card" key={d.no}><div className="division-top"><span>{d.no} / DIVISI</span><Icon size={24}/></div><h3>{d.title}</h3><p>{d.text}</p><div className="card-arrow"><ArrowRight size={18}/></div></article> })}</div>
        </section>

        <section className="program section-pad" id="program">
          <div className="section-kicker light-kicker">04 / PROGRAM KERJA</div>
          <div className="section-heading program-heading"><div><h2>Ide menjadi aksi.<br /><em>Aksi menjadi dampak.</em></h2></div><p>Program kerja dirancang sebagai ruang belajar dan pengalaman untuk mengembangkan kemampuan mahasiswa Teknik Logistik.</p></div>
          <div className="program-grid">{programs.map((p, i) => { const Icon = p.icon; return <article className="program-card" key={p.title}><div className="program-number">0{i+1}</div><Icon className="program-icon" size={30}/><span className="program-tag">{p.tag}</span><h3>{p.title}</h3><p>{p.text}</p><div className="program-line"/></article> })}</div>
        </section>

        <section className="activities section-pad" id="kegiatan">
          <div className="section-kicker">05 / RUANG KEBERSAMAAN</div>
          <div className="section-heading"><div><h2>Belajar, bergerak,<br /><em>dan bertumbuh.</em></h2></div><p>Organisasi hidup melalui partisipasi. Berikut contoh kegiatan yang dapat menjadi ruang interaksi dan pengembangan mahasiswa.</p></div>
          <div className="activity-list">{activities.map((a, i) => <article className="activity-item" key={a.title}><span className="activity-no">0{i+1}</span><div className="activity-info"><span>{a.date}</span><h3>{a.title}</h3><p>{a.text}</p></div><div className="activity-icon"><CalendarDays size={22}/></div></article>)}</div>
          <div className="quote-band"><Quote size={28}/><p>Organisasi bukan hanya tentang siapa yang memimpin, tetapi tentang bagaimana kita <em>tumbuh dan bergerak bersama.</em></p></div>
        </section>

        <section className="faq section-pad">
          <div className="section-kicker">06 / PERTANYAAN UMUM</div>
          <div className="faq-grid"><div><h2>Mulai dari<br /><em>rasa ingin tahu.</em></h2><p>Kenali lebih dekat HIMA Teknik Logistik dan ruang yang bisa kamu temukan di dalamnya.</p></div><div className="faq-list">
            {[
              ['Apa itu HIMA Teknik Logistik?', 'HIMA Teknik Logistik adalah wadah organisasi mahasiswa Program Studi Teknik Logistik untuk mengembangkan potensi, aspirasi, dan kebersamaan mahasiswa.'],
              ['Siapa yang bisa terlibat?', 'Mahasiswa Teknik Logistik dapat mencari informasi mengenai keanggotaan dan kegiatan melalui pengurus HIMA atau kanal komunikasi resmi organisasi.'],
              ['Apa manfaat mengikuti kegiatan HIMA?', 'Kegiatan HIMA dapat menjadi ruang untuk belajar bekerja sama, melatih komunikasi dan kepemimpinan, memperluas wawasan, serta membangun relasi.']
            ].map(([q, a], i) => <div className={faqOpen === i ? 'faq-item expanded' : 'faq-item'} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)}><span>{q}</span><span className="faq-plus">{faqOpen === i ? '−' : '+'}</span></button>{faqOpen === i && <p>{a}</p>}</div>)}
          </div></div>
        </section>

        <section className="contact section-pad" id="kontak">
          <div className="contact-glow"/>
          <div className="section-kicker light-kicker">07 / TERHUBUNG BERSAMA KAMI</div>
          <div className="contact-content"><div><h2>Masa depan logistik<br />dimulai dari <em>kolaborasi.</em></h2><p>Jadilah bagian dari lingkungan yang saling mendukung untuk belajar, bertumbuh, dan berkarya.</p><a className="button button-lime" href="mailto:himatikniklogistik@usti.ac.id">Hubungi HIMA <ArrowRight size={18}/></a></div><div className="contact-details"><div><Instagram/><span><small>INSTAGRAM</small><b>@hima.tekniklogistik</b></span><ExternalLink size={15}/></div><div><Mail/><span><small>EMAIL</small><b>Kontak resmi HIMA</b></span><ExternalLink size={15}/></div><div><MapPin/><span><small>LOKASI</small><b>USTI · Pekanbaru, Riau</b></span></div></div></div>
          <div className="contact-foot"><span>HIMA TEKNIK LOGISTIK USTI</span><span>BERSAMA MEMBANGUN MASA DEPAN</span></div>
        </section>
      </main>

      <footer className="footer"><a className="footer-brand" href="#beranda">HIMA<span>PRO.</span></a><span>© {new Date().getFullYear()} HIMA Teknik Logistik USTI. All rights reserved.</span><button onClick={() => goTo('beranda')}>Kembali ke atas ↑</button></footer>
    </div>
  )
}

export default App
