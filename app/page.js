"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, onSnapshot, collection } from "firebase/firestore";

// --- CONFIGURATION ---
const firebaseConfig = {
    apiKey: "AIzaSyB5VasDqVPIEWnucwgriEAQdFJhBPeUraw",
    authDomain: "rpl4-web.firebaseapp.com",
    projectId: "rpl4-web",
    storageBucket: "rpl4-web.firebasestorage.app",
    messagingSenderId: "978215539956",
    appId: "1:978215539956:web:a24b67201f43e7f19e3aa1",
    measurementId: "G-YT7JM5PW0D"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- DATA ---
const students = [
    "ADZKIYA SYAHLA CLARISA", "AINI", "ALIFAH FEBRIANTI", "ALYA AZZAHRA",
    "ANANTA FAKHRI FATHURRASYIDIN", "AQILAH FEBRIANI KUSMANA", "AULIA SYAHARBANU AZWARI",
    "BILQIS DAMATSA_ FAIRUZ", "CALLISTA ADILA MAKILA", "CITRA LISNA PUTRIANA",
    "DHEZINTA PUJIHASTUTI", "DILA KAMELIA MALIK", "EGIDIUS EKAKAP", "ELISABET EISI GIAL",
    "ENDIMINUS DEWELEK", "FARAH KHAIRUNNISA", "FITO MAULA PRATAMA", "GALIH RIZKI RAMADHAN",
    "IKRAM FARENDRA PUTRA", "JAMILLA", "KAILA SILVIA MAHARANI", "KEVIN ARKAN EFENDI",
    "LAYUNG PERMATASARI", "MEYDA CARISA SAFINA SUHERMAN", "MUHAMMAD JAFAR HANIF",
    "MUHAMAD SATRIO ANDRIANO", "MUHAMMAD FACHRY AL-INSANI", "MUHAMMAD KEYZA AL-FARIZI",
    "MUZDALIFAH", "NAJMA NUR ANJANI", "NAVISHA ZULAIKA", "NURI MAULIDA", "RAFLY IRWANSYAH",
    "RHEVAN HENDRIYENY", "ROHAYATUL JANAH", "ROSVITA Y. YOU", "SASKIRANA MAULID_DA",
    "SITI HALWA KHUMAIRA", "SULTHAN MUHAMMAD AL-FARUQIB. A. A", "VIAS RAMADHANI AL AJIJI"
];

const journeyData = []; // Data memori lama sudah siap dipindahkan ke Firebase

const backgrounds = [
    "WhatsApp Image 2026-04-07 at 21.35.19.jpeg",
    "WhatsApp Image 2026-04-07 at 21.35.41 (1).jpeg",
    "WhatsApp Image 2026-04-07 at 21.35.41.jpeg",
    "WhatsApp Image 2026-04-07 at 21.35.42.jpeg"
];

export default function Home() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('warta-content');
    const [currentBg, setCurrentBg] = useState(0);
    const [wartaData, setWartaData] = useState({
        deskripsi: "Menghubungkan ke pusat data...",
        waktu: null,
        items: []
    });
    const [dbMemories, setDbMemories] = useState([]);
    const [dbNews, setDbNews] = useState([]);
    const [dbSiswa, setDbSiswa] = useState(students);
    const [dbRoles, setDbRoles] = useState({});
    const [dbProfil, setDbProfil] = useState({ text: 'RPL 4 adalah keluarga besar pengembang perangkat lunak masa depan SMKN 1 Cilegon. Kami bertekad menjadi generasi yang kompeten, berintegritas, dan siap bersaing di kancah global.', quote: 'Coding with Heart, Building the Future' });
    const [dbJadwal, setDbJadwal] = useState({
        SENIN: [{ time: "07:00 - 08:00", subject: "Upacara" }, { time: "08:00 - 09:55", subject: "KK - Pak Muhabat" }, { time: "09:55 - 12:00", subject: "MTK - Miss Devin" }, { time: "13:00 - 14:25", subject: "P. Pancasila - Bu Yayuk" }, { time: "14:25 - 15:50", subject: "KK - Pak Lukman" }],
        SELASA: [{ time: "07:30 - 12:00", subject: "KK (BASDAT) - Bu Vina" }, { time: "13:00 - 13:45", subject: "BK - Bu Lina" }, { time: "13:45 - 15:10", subject: "Sejarah - Bu Ayu" }],
        RABU: [{ time: "07:30 - 09:40", subject: "KK (PEMWEB) - Pak Danang" }, { time: "09:40 - 12:00", subject: "PAI - Bu Dewi" }, { time: "13:00 - 15:50", subject: "KK (PBTGM) - Pak Lukman" }],
        KAMIS: [{ time: "07:30 - 08:55", subject: "PJOK - Pak Rizki" }, { time: "08:55 - 11:20", subject: "B.Indonesia - Bu Eni" }, { time: "11:20 - 14:25", subject: "PKK - Bu Ria Z" }, { time: "14:25 - 15:50", subject: "KK (PKK) - Pak Andri" }],
        JUMAT: [{ time: "07:00 - 08:00", subject: "Rojali" }, { time: "08:00 - 10:50", subject: "B.Inggris - Miss Vika" }, { time: "10:50 - 15:30", subject: "Mapil - Pak Husni" }]
    });

    // Handle Scroll
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Background Slideshow
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBg(prev => (prev + 1) % backgrounds.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    // Firebase Real-time
    useEffect(() => {
        const unsubscribeWarta = onSnapshot(doc(db, "warta", "info_utama"), (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                setWartaData({
                    deskripsi: data.deskripsi,
                    waktu: data.waktu?.toDate(),
                    items: data.items || []
                });

                // Notifications (Browser only)
                if (typeof window !== "undefined" && Notification.permission === "granted") {
                    new Notification("RPL 4: Ada Info Baru! 🔥", {
                        body: data.deskripsi,
                        icon: "https://ui-avatars.com/api/?name=RPL+4&background=00d2ff&color=fff"
                    });
                }
            }
        });

        const unsubscribeMemories = onSnapshot(collection(db, "memories"), (snapshot) => {
            const mems = [];
            snapshot.forEach((doc) => {
                mems.push(doc.data());
            });
            mems.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
            setDbMemories(mems);
        });

        const unsubscribeNews = onSnapshot(collection(db, "news"), (snapshot) => {
            const arr = [];
            snapshot.forEach((d) => arr.push({ id: d.id, ...d.data() }));
            arr.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
            setDbNews(arr);
        });

        const unsubscribeSiswa = onSnapshot(doc(db, "siswa", "data"), (d) => {
            if (d.exists()) {
                setDbSiswa(d.data().names || []);
                setDbRoles(d.data().roles || {});
            }
        });

        const unsubscribeProfil = onSnapshot(doc(db, "profil", "data"), (d) => {
            if (d.exists()) setDbProfil(d.data());
        });

        const unsubscribeJadwal = onSnapshot(collection(db, "jadwal"), (snapshot) => {
            const j = { SENIN: [], SELASA: [], RABU: [], KAMIS: [], JUMAT: [] };
            snapshot.forEach((d) => {
                const data = d.data();
                if (data.day && j[data.day.toUpperCase()] !== undefined) {
                    j[data.day.toUpperCase()] = data.items || [];
                }
            });
            // Only update if there's actually data
            if (snapshot.size > 0) setDbJadwal(j);
        });

        // Request Permission
        if (typeof window !== "undefined" && Notification.permission === "default") {
            Notification.requestPermission();
        }

        return () => {
            unsubscribeWarta();
            unsubscribeMemories();
            unsubscribeNews();
            unsubscribeSiswa();
            unsubscribeProfil();
            unsubscribeJadwal();
        };
    }, []);

    const scrollToSection = (id) => {
        setMenuOpen(false);
        const el = document.getElementById(id);
        if (el) {
            const offset = id === 'hero' ? 0 : el.offsetTop - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
        }
    };

    return (
        <main>
            {/* BACKGROUND SLIDESHOW */}
            <div className="bg-slideshow">
                {backgrounds.map((bg, index) => (
                    <div
                        key={index}
                        className={`bg-image ${index === currentBg ? 'active' : ''}`}
                        style={{ backgroundImage: `url('/img/background/${bg}')` }}
                    />
                ))}
                <div className="bg-overlay"></div>
            </div>

            {/* NAVBAR */}
            <nav className={scrolled ? 'scrolled' : ''}>
                <a onClick={() => scrollToSection('hero')} className="logo sticky-logo" style={{ textDecoration: 'none', cursor: 'pointer' }}>
                    SOFTWARE <span style={{ color: 'var(--primary)' }}>ENGINEERING</span> 4
                </a>
                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    <a onClick={() => scrollToSection('hero')}>Beranda</a>
                    <a onClick={() => scrollToSection('dashboard')}>Informasi</a>
                    <a onClick={() => scrollToSection('memories')}>Memori</a>
                </div>
                <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                    <i className={menuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
                </div>
            </nav>

            {/* HERO */}
            <header className="hero" id="hero">
                <div className="hero-decor-1"></div>
                <div className="hero-decor-2"></div>

                <div className="hero-badge">THE FUTURE OF TECH</div>
                <h1>
                    RPL 4 <br />
                    <span className="glow">SMK NEGERI 1</span>
                </h1>
                <p>
                    Rekayasa Perangkat Lunak 4 SMKN 1 Cilegon. Sebuah kolektif <span style={{ color: '#fff' }}>kreatif, inovatif, dan berintegritas</span> yang bertekad menjadi pemimpin masa depan di industri teknologi.
                </p>

                <div className="scroll-indicator" onClick={() => scrollToSection('dashboard')} style={{ cursor: 'pointer' }}>
                    <span style={{ opacity: 0.6 }}>SCROLL EXPLORE</span>
                    <div className="mouse"></div>
                </div>
            </header>

            {/* DASHBOARD */}
            <section id="dashboard" className="dashboard-section">
                <div className="section-title">
                    <h2>DASHBOARD KELAS</h2>

                    {/* Tab Navigation */}
                    <div className="tab-container">
                        <button className={`tab-btn ${activeTab === 'warta-content' ? 'active' : ''}`} onClick={() => setActiveTab('warta-content')}>
                            <i className="fas fa-bullhorn"></i> Info
                        </button>
                        <button className={`tab-btn ${activeTab === 'news-content' ? 'active' : ''}`} onClick={() => setActiveTab('news-content')}>
                            <i className="fas fa-newspaper"></i> Berita
                        </button>
                        <button className={`tab-btn ${activeTab === 'siswa-content' ? 'active' : ''}`} onClick={() => setActiveTab('siswa-content')}>
                            <i className="fas fa-users"></i> Siswa
                        </button>
                        <button className={`tab-btn ${activeTab === 'jadwal-content' ? 'active' : ''}`} onClick={() => setActiveTab('jadwal-content')}>
                            <i className="fas fa-calendar-alt"></i> Jadwal
                        </button>
                        <button className={`tab-btn ${activeTab === 'profil-content' ? 'active' : ''}`} onClick={() => setActiveTab('profil-content')}>
                            <i className="fas fa-info-circle"></i> Tentang Kelas
                        </button>
                    </div>
                </div>

                <div className="dashboard-inner">
                    {/* TAB 1: WARTA KELAS */}
                    {activeTab === 'warta-content' && (
                        <div id="warta-content" className="tab-content active">
                            <div className="info-container">
                                <div className="info-card">
                                    <div className="info-header">
                                        <div className="info-tag today">TERBARU</div>
                                        <div className="info-date">
                                            <i className="far fa-clock"></i>
                                            {wartaData.waktu ? ` Diperbarui jam ${wartaData.waktu.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}` : ' Sinkronisasi...'}
                                        </div>
                                    </div>
                                    <div className="info-content">
                                        <h3>Pengumuman Kelas</h3>
                                        <p>{wartaData.deskripsi}</p>
                                        <ul className="info-list">
                                            {wartaData.items.length > 0 ? (
                                                wartaData.items.map((item, i) => (
                                                    <li key={i}><i className="fas fa-check-circle"></i> {item}</li>
                                                ))
                                            ) : (
                                                <li><i className="fas fa-spinner fa-spin"></i> Mencari update...</li>
                                            )}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB BERITA */}
                    {activeTab === 'news-content' && (
                        <div id="news-content" className="tab-content active">
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                                {dbNews.length === 0 ? (
                                    <p style={{ color: '#94a3b8', textAlign: 'center', gridColumn: '1 / -1' }}>Belum ada berita yang tersedia.</p>
                                ) : dbNews.map(news => (
                                    <div key={news.id} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column' }}>
                                        <div style={{ position: 'relative', width: '100%', height: '180px' }}>
                                            <Image src={`/img/memori/${news.img}`} alt={news.title} fill style={{ objectFit: 'cover' }} />
                                        </div>
                                        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>{news.date}</span>
                                            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem', color: '#fff', lineHeight: '1.4' }}>{news.title}</h3>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1 }}>{news.tagline}</p>
                                            <a href={`/news/${news.id}`} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '8px 16px', background: 'var(--primary)', color: '#000', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.85rem', textAlign: 'center', transition: '0.2s' }}>
                                                Baca Selengkapnya <i className="fas fa-arrow-right" style={{ marginLeft: '5px' }}></i>
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* TAB 2: SISWA */}
                    {activeTab === 'siswa-content' && (
                        <div id="siswa-content" className="tab-content active">
                            <div className="walas-featured-container">
                                <div className="walas-card-v2">
                                    <div className="walas-img-wrapper">
                                        <Image src="/img/siswa/bu lina.jpeg" alt="Bu Lina Chaniago" width={150} height={150} />
                                        <span className="walas-tag">WALI KELAS</span>
                                    </div>
                                    <div className="walas-name">
                                        <h3>Bu Lina Chaniago</h3>
                                        <p>Wali Kelas RPL 4</p>
                                    </div>
                                </div>
                            </div>
                            <div className="student-grid">
                                {dbSiswa.map((name, index) => {
                                    let studentRole = null;
                                    Object.entries(dbRoles).forEach(([roleKey, roleName]) => {
                                        if (roleName && roleName.trim() !== "" && roleName.toLowerCase() === name.toLowerCase()) {
                                            studentRole = roleKey;
                                        }
                                    });
                                    return <StudentCard key={index} name={name} index={index} role={studentRole} />;
                                })}
                            </div>
                        </div>
                    )}

                    {/* TAB 3: JADWAL */}
                    {activeTab === 'jadwal-content' && (
                        <div id="jadwal-content" className="tab-content active">
                            <div className="jadwal-grid">
                                {["SENIN", "SELASA", "RABU", "KAMIS", "JUMAT"].map(day => (
                                    <JadwalCard key={day} day={day} items={dbJadwal[day] || []} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* TAB 4: TENTANG KELAS */}
                    {activeTab === 'profil-content' && (
                        <div id="profil-content" className="tab-content active">
                            <div style={{ maxWidth: '900px', margin: '40px auto', textAlign: 'center' }}>
                                <p style={{ fontSize: '1.4rem', color: '#fff', lineHeight: '1.8', textShadow: '0 2px 15px rgba(0,0,0,0.6)', fontWeight: '500' }}>
                                    {dbProfil.text}
                                    <br /><br />
                                    <strong>"{dbProfil.quote}"</strong>
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* MEMORIES */}
            <section id="memories">
                <div className="section-title">
                    <h2>PETA PERJALANAN</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Kumpulan cerita dan memori tak terlupakan</p>
                    <div className="underline"></div>
                </div>
                <div className="timeline">
                    {[...journeyData, ...dbMemories].map((item, index) => {
                        const allMemories = [...journeyData, ...dbMemories];
                        const dateStr = item.date || "";
                        const year = dateStr.split(" ").pop();
                        const prevDateStr = index > 0 ? allMemories[index - 1].date || "" : "";
                        const prevYear = index > 0 ? prevDateStr.split(" ").pop() : null;
                        const isNewYear = year !== prevYear;

                        return (
                            <div key={index} style={{ display: 'contents' }}>
                                {isNewYear && (
                                    <div className="timeline-year">
                                        <span>{year}</span>
                                    </div>
                                )}
                                <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                                    <div className="timeline-content">
                                        <span className="timeline-date">{item.date}</span>
                                        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', marginBottom: '15px' }}>
                                            <Image
                                                src={item.img.startsWith("http") ? item.img : `/img/memori/${item.img}`}
                                                alt={item.title}
                                                fill
                                                style={{ objectFit: 'cover', borderRadius: '12px' }}
                                            />
                                            {index === 0 && (
                                                <div className="achievement-toast">
                                                    <div className="achievement-icon">
                                                        <i className="fas fa-star"></i>
                                                    </div>
                                                    <div className="achievement-text">
                                                        <span className="achievement-label">Achievement Unlocked!</span>
                                                        <span className="achievement-name">The Beginning</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <h3>{item.title}</h3>
                                        <p>{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* FOOTER */}
            <footer style={{ padding: '80px 40px', textAlign: 'center', borderTop: '1px solid var(--glass-border)', marginTop: '100px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', position: 'relative' }}>
                <div className="social-links" style={{ marginBottom: '30px' }}>
                    <a href="https://www.instagram.com/xi.rplfour?igsh=MTZjM2twdWEwaG42OA==" className="social-icon ig" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                    <a href="https://www.tiktok.com/@erpeel4_" className="social-icon tt" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', letterSpacing: '2px', fontWeight: '500' }}>&copy; RPL 4 SMKN 1 CILEGON. 2024-2027</p>
                <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', marginTop: '15px', letterSpacing: '1px' }}>Coding with Heart, Building the Future</p>

                {/* TOMBOL RAHASIA ADMIN (Pojok Kanan Bawah Footer) */}
                <a href="/admin" aria-label="Admin Panel" style={{ position: 'absolute', bottom: '10px', right: '10px', width: '30px', height: '30px', opacity: 0, cursor: 'default' }}></a>
            </footer>
        </main>
    );
}

function JadwalCard({ day, items }) {
    return (
        <div className="jadwal-card">
            <h3>{day}</h3>
            <ul>
                {items.map((item, i) => (
                    <li key={i}>
                        <span>{item.time}</span>
                        {item.subject}
                    </li>
                ))}
            </ul>
        </div>
    );
}
function StudentCard({ name, index, role }) {
    const [imgSrc, setImgSrc] = useState(`/img/siswa/${name}.jpg`);

    const roleLabels = {
        km: "Ketua Murid",
        wkm: "Wakil Ketua Murid",
        bendahara1: "Bendahara 1",
        bendahara2: "Bendahara 2",
        sekretaris1: "Sekretaris 1",
        sekretaris2: "Sekretaris 2"
    };

    return (
        <div className="student-card">
            {role && (
                <span style={{ position: 'absolute', top: '15px', left: '15px', fontSize: '0.7rem', background: '#a855f7', padding: '2px 8px', borderRadius: '10px', color: 'white', fontWeight: 'bold', zIndex: 1 }}>
                    {roleLabels[role]}
                </span>
            )}
            <span style={{ position: 'absolute', top: '15px', right: '15px', fontSize: '0.85rem', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: '#fff', fontWeight: 'bold', zIndex: 1 }}>
                {index + 1}
            </span>
            <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 15px' }}>
                <Image
                    src={imgSrc}
                    alt={name}
                    width={120}
                    height={120}
                    style={{ borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary)', padding: '3px' }}
                    sizes="120px"
                    quality={60}
                    onError={() => setImgSrc(`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=00d2ff&color=000&size=128`)}
                    priority={index < 4}
                />
            </div>
            <h3>{name}</h3>
            <p>RPL 4 Student</p>
        </div>
    );
}
