"use client";

import { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, onSnapshot, doc, deleteDoc, updateDoc, setDoc } from "firebase/firestore";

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

export default function AdminPanel() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const [activeTab, setActiveTab] = useState("memori");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // === STATE MEMORI ===
    const [date, setDate] = useState("");
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [imgUrl, setImgUrl] = useState("");
    const [memories, setMemories] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // === STATE BERITA ===
    const [newsDate, setNewsDate] = useState("");
    const [newsTitle, setNewsTitle] = useState("");
    const [newsTagline, setNewsTagline] = useState("");
    const [newsContent, setNewsContent] = useState("");
    const [newsImg, setNewsImg] = useState("");
    const [newsList, setNewsList] = useState([]);
    const [isEditingNews, setIsEditingNews] = useState(false);
    const [editNewsId, setEditNewsId] = useState(null);

    // === STATE SISWA ===
    const [siswaRawText, setSiswaRawText] = useState("");
    const [roleKM, setRoleKM] = useState("");
    const [roleWKM, setRoleWKM] = useState("");
    const [roleBendahara1, setRoleBendahara1] = useState("");
    const [roleBendahara2, setRoleBendahara2] = useState("");
    const [roleSekretaris1, setRoleSekretaris1] = useState("");
    const [roleSekretaris2, setRoleSekretaris2] = useState("");

    // === STATE TENTANG KELAS ===
    const [profilText, setProfilText] = useState("");
    const [profilQuote, setProfilQuote] = useState("");

    // === STATE JADWAL ===
    const [jadwalDay, setJadwalDay] = useState("SENIN");
    const [jadwalRawText, setJadwalRawText] = useState("");

    useEffect(() => {
        if (isLoggedIn) {
            // Fetch Memories
            const unsubMemories = onSnapshot(collection(db, "memories"), (snapshot) => {
                const mems = [];
                snapshot.forEach((d) => mems.push({ id: d.id, ...d.data() }));
                mems.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
                setMemories(mems);
            });

            // Fetch News
            const unsubNews = onSnapshot(collection(db, "news"), (snapshot) => {
                const arr = [];
                snapshot.forEach((d) => arr.push({ id: d.id, ...d.data() }));
                arr.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
                setNewsList(arr);
            });

            // Fetch Siswa
            const unsubSiswa = onSnapshot(doc(db, "siswa", "data"), (d) => {
                if (d.exists()) {
                    const data = d.data();
                    const names = data.names || [];
                    setSiswaRawText(names.join("\n"));
                    
                    const roles = data.roles || {};
                    setRoleKM(roles.km || "");
                    setRoleWKM(roles.wkm || "");
                    setRoleBendahara1(roles.bendahara1 || "");
                    setRoleBendahara2(roles.bendahara2 || "");
                    setRoleSekretaris1(roles.sekretaris1 || "");
                    setRoleSekretaris2(roles.sekretaris2 || "");
                }
            });

            // Fetch Profil
            const unsubProfil = onSnapshot(doc(db, "profil", "data"), (d) => {
                if (d.exists()) {
                    setProfilText(d.data().text || "");
                    setProfilQuote(d.data().quote || "");
                }
            });

            // Fetch Jadwal
            const unsubJadwal = onSnapshot(doc(db, "jadwal", jadwalDay.toLowerCase()), (d) => {
                if (d.exists()) {
                    const items = d.data().items || [];
                    const text = items.map(i => `${i.time} | ${i.subject}`).join("\n");
                    setJadwalRawText(text);
                } else {
                    setJadwalRawText("");
                }
            });

            return () => { unsubMemories(); unsubNews(); unsubSiswa(); unsubProfil(); unsubJadwal(); };
        }
    }, [isLoggedIn, jadwalDay]);

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === "admin" && password === "minrpl4444") {
            setIsLoggedIn(true); setError("");
        } else {
            setError("Username atau password salah!");
        }
    };

    // ==========================================
    // LOGIKA MEMORI
    // ==========================================
    const handleAddMemory = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (isEditing) {
                await updateDoc(doc(db, "memories", editId), { date, title, desc, img: imgUrl });
                alert("Memori berhasil diperbarui!");
            } else {
                await addDoc(collection(db, "memories"), { date, title, desc, img: imgUrl, createdAt: new Date() });
                alert("Memori berhasil ditambahkan!");
            }
            cancelEditMemory();
        } catch (err) {
            console.error(err); alert("Gagal menyimpan memori");
        } finally { setIsSubmitting(false); }
    };
    const handleEditMemory = (mem) => {
        setIsEditing(true); setEditId(mem.id);
        setDate(mem.date || ""); setTitle(mem.title || ""); setDesc(mem.desc || ""); setImgUrl(mem.img || "");
    };
    const cancelEditMemory = () => {
        setIsEditing(false); setEditId(null);
        setDate(""); setTitle(""); setDesc(""); setImgUrl("");
    };
    const handleDeleteMemory = async (id) => {
        if (confirm("Yakin ingin menghapus memori ini?")) {
            await deleteDoc(doc(db, "memories", id));
        }
    };
    const handleMigrateOldData = async () => { /* ... keep existing ... */ };

    // ==========================================
    // LOGIKA BERITA
    // ==========================================
    const handleAddNews = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (isEditingNews) {
                await updateDoc(doc(db, "news", editNewsId), { date: newsDate, title: newsTitle, tagline: newsTagline, content: newsContent, img: newsImg });
                alert("Berita berhasil diperbarui!");
            } else {
                await addDoc(collection(db, "news"), { date: newsDate, title: newsTitle, tagline: newsTagline, content: newsContent, img: newsImg, createdAt: new Date() });
                alert("Berita berhasil ditambahkan!");
            }
            cancelEditNews();
        } catch (err) {
            console.error(err); alert("Gagal menyimpan berita");
        } finally { setIsSubmitting(false); }
    };
    const handleEditNews = (n) => {
        setIsEditingNews(true); setEditNewsId(n.id);
        setNewsDate(n.date || ""); setNewsTitle(n.title || ""); setNewsTagline(n.tagline || "");
        setNewsContent(n.content || ""); setNewsImg(n.img || "");
    };
    const cancelEditNews = () => {
        setIsEditingNews(false); setEditNewsId(null);
        setNewsDate(""); setNewsTitle(""); setNewsTagline(""); setNewsContent(""); setNewsImg("");
    };
    const handleDeleteNews = async (id) => {
        if (confirm("Yakin ingin menghapus berita ini?")) {
            await deleteDoc(doc(db, "news", id));
        }
    };
    const handleMigrateOldNews = async () => { /* ... keep existing ... */ };

    // ==========================================
    // LOGIKA SISWA
    // ==========================================
    const handleSaveSiswa = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const names = siswaRawText.split("\n").map(n => n.trim()).filter(n => n !== "");
            const roles = {
                km: roleKM,
                wkm: roleWKM,
                bendahara1: roleBendahara1,
                bendahara2: roleBendahara2,
                sekretaris1: roleSekretaris1,
                sekretaris2: roleSekretaris2
            };
            await setDoc(doc(db, "siswa", "data"), { names, roles }, { merge: true });
            alert("Data Siswa berhasil disimpan!");
        } catch (error) {
            console.error(error); alert("Gagal menyimpan data siswa");
        } finally { setIsSubmitting(false); }
    };

    const handleMigrateSiswa = async () => {
        if (!confirm("Migrasi data 40 siswa lama ke database?")) return;
        const oldStudents = [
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
        try {
            await setDoc(doc(db, "siswa", "data"), { names: oldStudents });
            alert("Siswa berhasil dimigrasi!");
        } catch (error) { alert("Gagal"); }
    }

    // ==========================================
    // LOGIKA TENTANG KELAS
    // ==========================================
    const handleSaveProfil = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await setDoc(doc(db, "profil", "data"), { text: profilText, quote: profilQuote });
            alert("Profil Kelas berhasil disimpan!");
        } catch (error) {
            console.error(error); alert("Gagal menyimpan profil");
        } finally { setIsSubmitting(false); }
    };
    const handleMigrateProfil = async () => {
        if (!confirm("Migrasi data profil kelas lama ke database?")) return;
        try {
            await setDoc(doc(db, "profil", "data"), { 
                text: "RPL 4 adalah keluarga besar pengembang perangkat lunak masa depan SMKN 1 Cilegon. Kami bertekad menjadi generasi yang kompeten, berintegritas, dan siap bersaing di kancah global.",
                quote: "Coding with Heart, Building the Future" 
            });
            alert("Profil berhasil dimigrasi!");
        } catch (error) { alert("Gagal"); }
    }

    // ==========================================
    // LOGIKA JADWAL
    // ==========================================
    const handleSaveJadwal = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const lines = jadwalRawText.split("\n").map(n => n.trim()).filter(n => n !== "");
            const items = lines.map(line => {
                const parts = line.split("|").map(p => p.trim());
                return { time: parts[0] || "", subject: parts[1] || "" };
            });
            await setDoc(doc(db, "jadwal", jadwalDay.toLowerCase()), { day: jadwalDay, items });
            alert(`Jadwal ${jadwalDay} berhasil disimpan!`);
        } catch (error) {
            console.error(error); alert("Gagal menyimpan jadwal");
        } finally { setIsSubmitting(false); }
    };
    const handleMigrateJadwal = async () => {
        if (!confirm("Migrasi SEMUA jadwal lama ke database? Ini akan me-replace data yang ada.")) return;
        const allJadwal = {
            senin: [ { time: "07:00 - 08:00", subject: "Upacara" }, { time: "08:00 - 09:55", subject: "KK - Pak Muhabat" }, { time: "09:55 - 12:00", subject: "MTK - Miss Devin" }, { time: "13:00 - 14:25", subject: "P. Pancasila - Bu Yayuk" }, { time: "14:25 - 15:50", subject: "KK - Pak Lukman" } ],
            selasa: [ { time: "07:30 - 12:00", subject: "KK (BASDAT) - Bu Vina" }, { time: "13:00 - 13:45", subject: "BK - Bu Lina" }, { time: "13:45 - 15:10", subject: "Sejarah - Bu Ayu" } ],
            rabu: [ { time: "07:30 - 09:40", subject: "KK (PEMWEB) - Pak Danang" }, { time: "09:40 - 12:00", subject: "PAI - Bu Dewi" }, { time: "13:00 - 15:50", subject: "KK (PBTGM) - Pak Lukman" } ],
            kamis: [ { time: "07:30 - 08:55", subject: "PJOK - Pak Rizki" }, { time: "08:55 - 11:20", subject: "B.Indonesia - Bu Eni" }, { time: "11:20 - 14:25", subject: "PKK - Bu Ria Z" }, { time: "14:25 - 15:50", subject: "KK (PKK) - Pak Andri" } ],
            jumat: [ { time: "07:00 - 08:00", subject: "Rojali" }, { time: "08:00 - 10:50", subject: "B.Inggris - Miss Vika" }, { time: "10:50 - 15:30", subject: "Mapil - Pak Husni" } ]
        };
        try {
            for (const [dayKey, items] of Object.entries(allJadwal)) {
                await setDoc(doc(db, "jadwal", dayKey), { day: dayKey.toUpperCase(), items });
            }
            alert("Berhasil migrasi semua jadwal!");
        } catch(e) { alert("Gagal migrasi jadwal"); }
    };

    if (!isLoggedIn) {
        return (
            <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f172a", color: "white", fontFamily: "sans-serif" }}>
                <form onSubmit={handleLogin} style={{ background: "rgba(255,255,255,0.05)", padding: "2rem", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "1rem", width: "100%", maxWidth: "350px", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                        <i className="fas fa-lock" style={{ fontSize: "2rem", color: "#0ea5e9" }}></i>
                        <h2 style={{ marginTop: "10px" }}>Admin Access</h2>
                    </div>
                    {error && <p style={{ color: "#ef4444", fontSize: "0.85rem", textAlign: "center", background: "rgba(239, 68, 68, 0.1)", padding: "8px", borderRadius: "4px" }}>{error}</p>}
                    <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.2)", color: "white", outline: "none" }} />
                    <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.2)", color: "white", outline: "none" }} />
                    <button type="submit" style={{ padding: "0.75rem", borderRadius: "6px", border: "none", background: "#0ea5e9", color: "white", cursor: "pointer", fontWeight: "bold", marginTop: "10px", transition: "0.2s" }}>Masuk</button>
                    <button type="button" onClick={() => window.location.href = '/'} style={{ padding: "0.75rem", borderRadius: "6px", border: "none", background: "transparent", color: "#94a3b8", cursor: "pointer", fontSize: "0.85rem" }}>Kembali ke Web</button>
                </form>
            </div>
        );
    }

    return (
        <div style={{ minHeight: "100vh", padding: "2rem", background: "#0f172a", color: "white", fontFamily: "sans-serif" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", background: "rgba(255,255,255,0.05)", padding: "2rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)" }}>
                
                {/* HEADER TABS */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "2rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1.5rem" }}>
                    <button onClick={() => setActiveTab("memori")} style={{ flex: "1 1 18%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: activeTab === "memori" ? "rgba(14, 165, 233, 0.2)" : "rgba(0,0,0,0.2)", color: activeTab === "memori" ? "#0ea5e9" : "#94a3b8", fontWeight: "bold", cursor: "pointer", transition: "0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "1rem" }}>
                        <i className="fas fa-history"></i> KELOLA MEMORI
                    </button>
                    <button onClick={() => setActiveTab("berita")} style={{ flex: "1 1 18%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: activeTab === "berita" ? "rgba(16, 185, 129, 0.2)" : "rgba(0,0,0,0.2)", color: activeTab === "berita" ? "#10b981" : "#94a3b8", fontWeight: "bold", cursor: "pointer", transition: "0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "1rem" }}>
                        <i className="fas fa-newspaper"></i> KELOLA BERITA
                    </button>
                    <button onClick={() => setActiveTab("siswa")} style={{ flex: "1 1 18%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: activeTab === "siswa" ? "rgba(168, 85, 247, 0.2)" : "rgba(0,0,0,0.2)", color: activeTab === "siswa" ? "#a855f7" : "#94a3b8", fontWeight: "bold", cursor: "pointer", transition: "0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "1rem" }}>
                        <i className="fas fa-users"></i> KELOLA SISWA
                    </button>
                    <button onClick={() => setActiveTab("jadwal")} style={{ flex: "1 1 18%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: activeTab === "jadwal" ? "rgba(245, 158, 11, 0.2)" : "rgba(0,0,0,0.2)", color: activeTab === "jadwal" ? "#f59e0b" : "#94a3b8", fontWeight: "bold", cursor: "pointer", transition: "0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "1rem" }}>
                        <i className="fas fa-calendar-alt"></i> KELOLA JADWAL
                    </button>
                    <button onClick={() => setActiveTab("tentang")} style={{ flex: "1 1 18%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: activeTab === "tentang" ? "rgba(236, 72, 153, 0.2)" : "rgba(0,0,0,0.2)", color: activeTab === "tentang" ? "#ec4899" : "#94a3b8", fontWeight: "bold", cursor: "pointer", transition: "0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "1rem" }}>
                        <i className="fas fa-info-circle"></i> TENTANG KELAS
                    </button>
                </div>

                {/* TAB MEMORI */}
                {activeTab === "memori" && (
                    <div className="tab-content active">
                        {/* KEEP EXISTING FORM */}
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.5rem" }}>
                            <i className={isEditing ? "fas fa-edit" : "fas fa-plus-circle"} style={{ fontSize: "1.5rem", color: isEditing ? "#eab308" : "#0ea5e9" }}></i>
                            <h2 style={{ margin: 0 }}>{isEditing ? "Edit Memori" : "Tambah Memori Perjalanan Waktu"}</h2>
                        </div>
                        <form onSubmit={handleAddMemory} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <input type="text" placeholder="Tanggal / Waktu (APRIL 2026)" value={date} onChange={e => setDate(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }} />
                            <input type="text" placeholder="Judul Momen" value={title} onChange={e => setTitle(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }} />
                            <textarea placeholder="Deskripsi Cerita" value={desc} onChange={e => setDesc(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)", minHeight: "100px" }} />
                            <input type="text" placeholder="URL / Nama File Gambar" value={imgUrl} onChange={e => setImgUrl(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }} />
                            <button type="submit" disabled={isSubmitting} style={{ padding: "0.85rem", borderRadius: "6px", border: "none", background: isSubmitting ? "#64748b" : (isEditing ? "#eab308" : "#0ea5e9"), color: "white", cursor: "pointer", fontWeight: "bold" }}>
                                {isSubmitting ? "Menyimpan..." : (isEditing ? "Simpan" : "Tambah")}
                            </button>
                            {isEditing && <button type="button" onClick={cancelEditMemory} style={{ padding: "0.85rem", borderRadius: "6px", background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>Batal</button>}
                        </form>
                        <hr style={{ borderColor: "rgba(255,255,255,0.1)", margin: "2rem 0" }} />
                        {memories.map(mem => (
                            <div key={mem.id} style={{ background: "rgba(0,0,0,0.2)", padding: "1rem", borderRadius: "8px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div><div style={{ color: "#0ea5e9", fontSize: "0.8rem" }}>{mem.date}</div><div>{mem.title}</div></div>
                                <div style={{ display: "flex", gap: "5px" }}>
                                    <button onClick={() => handleEditMemory(mem)} style={{ background: "#eab308", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Edit</button>
                                    <button onClick={() => handleDeleteMemory(mem.id)} style={{ background: "#ef4444", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* TAB BERITA */}
                {activeTab === "berita" && (
                    <div className="tab-content active">
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.5rem" }}>
                            <i className={isEditingNews ? "fas fa-edit" : "fas fa-plus-circle"} style={{ fontSize: "1.5rem", color: isEditingNews ? "#eab308" : "#10b981" }}></i>
                            <h2 style={{ margin: 0 }}>{isEditingNews ? "Edit Berita" : "Tambah Berita Baru"}</h2>
                        </div>
                        <form onSubmit={handleAddNews} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <input type="text" placeholder="Tanggal (17 Agustus 2025)" value={newsDate} onChange={e => setNewsDate(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }} />
                            <input type="text" placeholder="Judul Berita" value={newsTitle} onChange={e => setNewsTitle(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }} />
                            <input type="text" placeholder="Tagline" value={newsTagline} onChange={e => setNewsTagline(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }} />
                            <textarea placeholder="Isi Berita Lengkap" value={newsContent} onChange={e => setNewsContent(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)", minHeight: "150px" }} />
                            <input type="text" placeholder="URL / Nama File Gambar" value={newsImg} onChange={e => setNewsImg(e.target.value)} required style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }} />
                            <button type="submit" disabled={isSubmitting} style={{ padding: "0.85rem", borderRadius: "6px", border: "none", background: isSubmitting ? "#64748b" : (isEditingNews ? "#eab308" : "#10b981"), color: "white", cursor: "pointer", fontWeight: "bold" }}>
                                {isSubmitting ? "Menyimpan..." : (isEditingNews ? "Simpan" : "Tambah")}
                            </button>
                            {isEditingNews && <button type="button" onClick={cancelEditNews} style={{ padding: "0.85rem", borderRadius: "6px", background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>Batal</button>}
                        </form>
                        <hr style={{ borderColor: "rgba(255,255,255,0.1)", margin: "2rem 0" }} />
                        {newsList.map(n => (
                            <div key={n.id} style={{ background: "rgba(0,0,0,0.2)", padding: "1rem", borderRadius: "8px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div><div style={{ color: "#10b981", fontSize: "0.8rem" }}>{n.date}</div><div>{n.title}</div></div>
                                <div style={{ display: "flex", gap: "5px" }}>
                                    <button onClick={() => handleEditNews(n)} style={{ background: "#eab308", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Edit</button>
                                    <button onClick={() => handleDeleteNews(n.id)} style={{ background: "#ef4444", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* TAB SISWA */}
                {activeTab === "siswa" && (
                    <div className="tab-content active">
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <i className="fas fa-users" style={{ fontSize: "1.5rem", color: "#a855f7" }}></i>
                                <h2 style={{ margin: 0 }}>Daftar Nama Siswa</h2>
                            </div>
                            <button onClick={handleMigrateSiswa} style={{ background: "#6366f1", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer", fontSize: "0.8rem" }}>
                                <i className="fas fa-database"></i> Migrasi Data Lama
                            </button>
                        </div>
                        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "1rem" }}>Tuliskan nama siswa, pisahkan setiap siswa dengan baris baru (ENTER).</p>
                        
                        <form onSubmit={handleSaveSiswa} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <textarea value={siswaRawText} onChange={e => setSiswaRawText(e.target.value)} required style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.2)", color: "white", outline: "none", minHeight: "300px", fontFamily: "monospace", fontSize: "1rem" }} placeholder="NAMA SISWA 1&#10;NAMA SISWA 2&#10;NAMA SISWA 3..." />
                            
                            <h3 style={{ marginTop: "1rem", color: "#a855f7", marginBottom: "-0.5rem" }}>Pilih Jabatan Kelas</h3>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                {[{ label: "Ketua Murid (KM)", value: roleKM, setter: setRoleKM }, { label: "Wakil Ketua Murid (WKM)", value: roleWKM, setter: setRoleWKM }, { label: "Bendahara 1", value: roleBendahara1, setter: setRoleBendahara1 }, { label: "Bendahara 2", value: roleBendahara2, setter: setRoleBendahara2 }, { label: "Sekretaris 1", value: roleSekretaris1, setter: setRoleSekretaris1 }, { label: "Sekretaris 2", value: roleSekretaris2, setter: setRoleSekretaris2 }].map(role => (
                                    <div key={role.label} style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                                        <label style={{ fontSize: "0.85rem", color: "#cbd5e1" }}>{role.label}</label>
                                        <select value={role.value} onChange={e => role.setter(e.target.value)} style={{ padding: "0.75rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.1)", outline: "none" }}>
                                            <option value="" style={{ color: "black" }}>-- Pilih Siswa --</option>
                                            {siswaRawText.split("\n").map(n => n.trim()).filter(n => n !== "").map(name => (
                                                <option key={name} value={name} style={{ color: "black" }}>{name}</option>
                                            ))}
                                        </select>
                                    </div>
                                ))}
                            </div>

                            <button type="submit" disabled={isSubmitting} style={{ padding: "1rem", borderRadius: "8px", border: "none", background: "#a855f7", color: "white", cursor: "pointer", fontWeight: "bold", marginTop: "1rem" }}>
                                {isSubmitting ? "Menyimpan..." : "Simpan Daftar Siswa & Jabatan"}
                            </button>
                        </form>
                    </div>
                )}

                {/* TAB JADWAL */}
                {activeTab === "jadwal" && (
                    <div className="tab-content active">
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <i className="fas fa-calendar-alt" style={{ fontSize: "1.5rem", color: "#f59e0b" }}></i>
                                <h2 style={{ margin: 0 }}>Kelola Jadwal Pelajaran</h2>
                            </div>
                            <button onClick={handleMigrateJadwal} style={{ background: "#6366f1", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer", fontSize: "0.8rem" }}>
                                <i className="fas fa-database"></i> Migrasi Jadwal Lama
                            </button>
                        </div>
                        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "1rem" }}>Pilih hari, lalu masukkan jadwal dengan format `WAKTU | MATA PELAJARAN` per baris.</p>

                        <div style={{ display: "flex", gap: "10px", marginBottom: "1rem" }}>
                            {["SENIN", "SELASA", "RABU", "KAMIS", "JUMAT"].map(day => (
                                <button key={day} onClick={() => setJadwalDay(day)} type="button" style={{ flex: 1, padding: "0.5rem", borderRadius: "6px", background: jadwalDay === day ? "#f59e0b" : "rgba(255,255,255,0.1)", color: "white", border: "none", cursor: "pointer" }}>{day}</button>
                            ))}
                        </div>

                        <form onSubmit={handleSaveJadwal} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <textarea value={jadwalRawText} onChange={e => setJadwalRawText(e.target.value)} required style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.2)", color: "white", outline: "none", minHeight: "200px", fontFamily: "monospace", fontSize: "1rem" }} placeholder="07:00 - 08:00 | Upacara&#10;08:00 - 09:55 | Matematika" />
                            <button type="submit" disabled={isSubmitting} style={{ padding: "1rem", borderRadius: "8px", border: "none", background: "#f59e0b", color: "white", cursor: "pointer", fontWeight: "bold" }}>
                                {isSubmitting ? "Menyimpan..." : `Simpan Jadwal ${jadwalDay}`}
                            </button>
                        </form>
                    </div>
                )}

                {/* TAB TENTANG KELAS */}
                {activeTab === "tentang" && (
                    <div className="tab-content active">
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <i className="fas fa-info-circle" style={{ fontSize: "1.5rem", color: "#ec4899" }}></i>
                                <h2 style={{ margin: 0 }}>Profil & Tentang Kelas</h2>
                            </div>
                            <button onClick={handleMigrateProfil} style={{ background: "#6366f1", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer", fontSize: "0.8rem" }}>
                                <i className="fas fa-database"></i> Migrasi Profil Lama
                            </button>
                        </div>
                        
                        <form onSubmit={handleSaveProfil} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontSize: "0.85rem", color: "#cbd5e1" }}>Teks Deskripsi Kelas</label>
                                <textarea value={profilText} onChange={e => setProfilText(e.target.value)} required style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.2)", color: "white", outline: "none", minHeight: "150px", fontSize: "1rem", resize: "vertical" }} placeholder="RPL 4 adalah..." />
                            </div>
                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontSize: "0.85rem", color: "#cbd5e1" }}>Quote / Motto Kelas</label>
                                <input type="text" value={profilQuote} onChange={e => setProfilQuote(e.target.value)} required style={{ width: "100%", padding: "1rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.2)", color: "white", outline: "none", fontSize: "1rem" }} placeholder="Coding with Heart..." />
                            </div>
                            <button type="submit" disabled={isSubmitting} style={{ padding: "1rem", borderRadius: "8px", border: "none", background: "#ec4899", color: "white", cursor: "pointer", fontWeight: "bold" }}>
                                {isSubmitting ? "Menyimpan..." : "Simpan Profil Kelas"}
                            </button>
                        </form>
                    </div>
                )}

                <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.1)", margin: "2rem 0" }} />
                <button onClick={() => window.location.href = '/'} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "white", cursor: "pointer", width: "100%", transition: "0.2s" }}>
                    <i className="fas fa-arrow-left" style={{ marginRight: "8px" }}></i> Kembali ke Halaman Utama
                </button>
            </div>
        </div>
    );
}
