// ==========================================
// 1. CONFIGURATION & INITIALIZATION
// ==========================================
const firebaseConfig = {
    apiKey: "AIzaSyB5VasDqVPIEWnucwgriEAQdFJhBPeUraw",
    authDomain: "rpl4-web.firebaseapp.com",
    projectId: "rpl4-web",
    storageBucket: "rpl4-web.firebasestorage.app",
    messagingSenderId: "978215539956",
    appId: "1:978215539956:web:a24b67201f43e7f19e3aa1",
    measurementId: "G-YT7JM5PW0D"
};

// Initialize Firebase if available
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();

    // Request Notification Permission
    if (Notification.permission !== "granted" && Notification.permission !== "denied") {
        Notification.requestPermission();
    }

    let isFirstLoad = true;

    // Real-time Update Listener for Warta Kelas
    db.collection("warta").doc("info_utama").onSnapshot((doc) => {
        if (doc.exists) {
            const data = doc.data();

            // Show Notification on Update
            if (!isFirstLoad && Notification.permission === "granted") {
                new Notification("RPL 4: Ada Info Baru! 🔥", {
                    body: data.deskripsi,
                    icon: "https://ui-avatars.com/api/?name=RPL+4&background=00d2ff&color=fff"
                });
            }

            document.getElementById('info-desc').innerText = data.deskripsi;

            // Format Timestamp
            if (data.waktu) {
                const date = data.waktu.toDate();
                const options = { hour: '2-digit', minute: '2-digit' };
                document.getElementById('info-time').innerHTML = `<i class="far fa-clock"></i> Diperbarui jam ${date.toLocaleTimeString('id-ID', options)}`;
            }

            const listContainer = document.getElementById('info-list');
            listContainer.innerHTML = '';

            data.items.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-check-circle"></i> ${item}`;
                listContainer.appendChild(li);
            });

            isFirstLoad = false;
        }
    }, (error) => {
        console.error("Firebase Error:", error);
    });
}

// ==========================================
// 2. DATA CONSTANTS
// ==========================================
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

const journeyData = [
    { date: "JULI 2024", title: "Awal Perjumpaan", desc: "Langkah pertama kita di SMKN 1 Cilegon sebagai keluarga besar RPL 4.", img: "WhatsApp Image 2026-04-07 at 21.35.19.jpeg" },
    { date: "SEPTEMBER 2024", title: "Keseruan di Kelas", desc: "Momen coding bareng yang penuh tawa (dan syntax error).", img: "WhatsApp Image 2026-04-07 at 21.35.21.jpeg" },
    { date: "JANUARI 2025", title: "Semester Baru", desc: "Makin solid dengan project-project menantang.", img: "WhatsApp Image 2026-04-07 at 21.35.24.jpeg" },
    { date: "MARET 2025", title: "Study Tour / Kunjungan", desc: "Melihat dunia industri teknologi lebih dekat.", img: "WhatsApp Image 2026-04-07 at 21.35.29.jpeg" },
    { date: "MEI 2025", title: "Sukses Bersama", desc: "Menyelesaikan tahun pertama dengan penuh kenangan.", img: "WhatsApp Image 2026-04-07 at 21.35.30.jpeg" },
    { date: "AGUSTUS 2025", title: "Perayaan Kemerdekaan", desc: "Lomba-lomba seru bareng warga RPL 4.", img: "WhatsApp Image 2026-04-07 at 21.35.39 (1).jpeg" },
    { date: "OKTOBER 2025", title: "Hari Batik Nasional", desc: "Mulai serius ngerjain aplikasi buat pameran.", img: "WhatsApp Image 2026-04-07 at 21.35.41 (1).jpeg" },
    { date: "DESEMBER 2025", title: "Hari Batik Nasional", desc: "Refreshing setelah penat ngerjain tugas coding.", img: "WhatsApp Image 2026-04-07 at 21.35.41.jpeg" },
    { date: "FEBRUARI 2026", title: "Persiapan Masa Depan", desc: "Fokus belajar teknologi baru buat bekal PKL.", img: "WhatsApp Image 2026-04-07 at 21.35.42.jpeg" }
];

const backgrounds = [
    "WhatsApp Image 2026-04-07 at 21.35.19.jpeg",
    "WhatsApp Image 2026-04-07 at 21.35.41 (1).jpeg",
    "WhatsApp Image 2026-04-07 at 21.35.41.jpeg",
    "WhatsApp Image 2026-04-07 at 21.35.42.jpeg"
];

// ==========================================
// 3. CORE FUNCTIONALITY
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const studentContainer = document.getElementById('student-container');
    const bgSlideshow = document.getElementById('bg-slideshow');
    const timelineContainer = document.getElementById('timeline-container');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    // --- Background Slideshow ---
    backgrounds.forEach((bg, index) => {
        const bgDiv = document.createElement('div');
        bgDiv.className = `bg-image ${index === 0 ? 'active' : ''}`;
        bgDiv.style.backgroundImage = `url('img/background/${bg}')`;
        bgSlideshow.appendChild(bgDiv);
    });

    let currentBg = 0;
    const bgImages = document.querySelectorAll('.bg-image');
    setInterval(() => {
        bgImages[currentBg].classList.remove('active');
        currentBg = (currentBg + 1) % bgImages.length;
        bgImages[currentBg].classList.add('active');
    }, 6000);

    // --- Populate Students ---
    if (studentContainer) {
        students.forEach((name, index) => {
            const card = document.createElement('div');
            card.className = 'student-card';
            card.innerHTML = `
                <span class="badge">Siswa ${index + 1}</span>
                <img src="img/siswa/${name}.jpg" alt="${name}" decoding="async" loading="lazy" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=00d2ff&color=000&size=256'">
                <h3>${name}</h3>
                <p>RPL 4 Student</p>
            `;
            studentContainer.appendChild(card);
        });
    }

    // --- Populate Timeline ---
    if (timelineContainer) {
        journeyData.forEach((item, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = `timeline-item ${index % 2 === 0 ? 'left' : 'right'}`;
            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <span class="timeline-date">${item.date}</span>
                    <img src="img/memori/${item.img}" alt="${item.title}" loading="lazy">
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                </div>
            `;
            timelineContainer.appendChild(timelineItem);
        });
    }

    // --- Navbar Effects ---
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu ---
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.className = navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
        });
    }
});

/**
 * Switch Dashboard Tabs
 * @param {string} tabId - The ID of the tab content to show
 */
function switchTab(tabId) {
    // Hide all contents
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    // Deactivate all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

    // Show selected
    const targetContent = document.getElementById(tabId);
    if (targetContent) {
        targetContent.classList.add('active');
    }

    // Set active button
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }

    // Smooth scroll to dashboard
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        const offset = dashboard.offsetTop - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
    }
}

/**
 * Close Mobile Menu Helper
 */
function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.getElementById('menuToggle');
    if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
    }
}
