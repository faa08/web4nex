"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc } from "firebase/firestore";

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

export default function NewsDetail({ params }) {
    const [news, setNews] = useState(null);
    const [loading, setLoading] = useState(true);

    const resolvedParams = use(params);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const docRef = doc(db, "news", resolvedParams.id);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setNews(docSnap.data());
                } else {
                    setNews(null);
                }
            } catch (error) {
                console.error("Error fetching news:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, [resolvedParams.id]);

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: 'white' }}>
                <p>Memuat Berita...</p>
            </div>
        );
    }

    if (!news) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: 'white' }}>
                <div style={{ textAlign: 'center' }}>
                    <h2>Berita tidak ditemukan!</h2>
                    <Link href="/" style={{ color: '#0ea5e9', textDecoration: 'none', marginTop: '10px', display: 'inline-block', padding: '10px 20px', background: 'rgba(14, 165, 233, 0.2)', borderRadius: '8px' }}>Kembali ke Beranda</Link>
                </div>
            </div>
        );
    }

    return (
        <main style={{ minHeight: '100vh', background: '#0f172a', color: '#e2e8f0', fontFamily: 'sans-serif' }}>
            {/* Header / Navbar */}
            <nav style={{ padding: '20px 40px', background: 'rgba(0,0,0,0.5)', borderBottom: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 10 }}>
                <Link href="/" style={{ color: '#0ea5e9', textDecoration: 'none', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '8px', transition: '0.2s', padding: '8px 16px', borderRadius: '8px', background: 'rgba(14, 165, 233, 0.1)' }}>
                    <i className="fas fa-arrow-left"></i> Kembali ke Beranda
                </Link>
            </nav>

            <article style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
                <span style={{ display: 'inline-block', background: 'rgba(14, 165, 233, 0.2)', color: '#0ea5e9', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '20px' }}>
                    <i className="far fa-calendar-alt" style={{ marginRight: '6px' }}></i> {news.date}
                </span>
                
                <h1 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '20px', lineHeight: '1.3' }}>{news.title}</h1>
                
                <p style={{ fontSize: '1.2rem', color: '#94a3b8', marginBottom: '30px', fontStyle: 'italic', borderLeft: '4px solid #0ea5e9', paddingLeft: '15px', lineHeight: '1.6' }}>
                    {news.tagline}
                </p>

                {news.img && (
                    <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '16px', overflow: 'hidden', marginBottom: '40px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <Image src={news.img.startsWith('http') ? news.img : `/img/memori/${news.img}`} alt={news.title} fill style={{ objectFit: 'cover' }} priority />
                    </div>
                )}

                <div style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#cbd5e1' }}>
                    {news.content?.split('\n').map((paragraph, idx) => {
                        if (!paragraph.trim()) return <br key={idx} />;
                        return <p key={idx} style={{ marginBottom: '15px' }}>{paragraph}</p>;
                    })}
                </div>
            </article>
            
            <footer style={{ padding: '40px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '60px', color: '#64748b', fontSize: '0.9rem', background: 'rgba(0,0,0,0.3)' }}>
                &copy; RPL 4 SMKN 1 CILEGON - Portal Berita Resmi
            </footer>
        </main>
    );
}
