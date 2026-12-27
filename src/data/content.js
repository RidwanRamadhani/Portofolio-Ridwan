/**
 * Centralized portfolio content for Ridwan Ramadhani.
 * Replace TODO asset paths with real files inside `public/assets/`.
 */

export const PROFILE = {
  name: 'Ridwan Ramadhani',
  shortName: 'Ridwan',
  age: 21,
  role: 'Mahasiswa Teknik Informatika • Web & UI/UX Developer',
  university: 'Universitas Pamulang',
  major: 'Teknik Informatika',
  bio: 'Mahasiswa Teknik Informatika Universitas Pamulang (21 tahun) yang berfokus pada pengembangan aplikasi web modern, eksplorasi antarmuka UI/UX, serta analisis dan visualisasi data yang bersih, fungsional, dan berdampak.',
  // TODO: Tambahkan gambar lanskap Hero ke public/assets/hero-landscape.jpg
  heroImage: '/assets/hero-landscape.jpg',
  heroPersonImage: '/assets/hero-person.png',
  profileImage: '/assets/profile-ridwan.png',
  // TODO: Tambahkan file CV ke public/assets/CV-Ridwan-Ramadhani.pdf
  cvUrl: '/assets/CV-Ridwan-Ramadhani.pdf',
};

export const EDUCATION = [
  {
    id: 'edu-1',
    institution: 'Universitas Pamulang',
    program: 'Teknik Informatika',
    detail: 'Fakultas Ilmu Komputer (UNPAM) • Undergraduate',
    period: '2024 - Present',
    logo: '/assets/logo-unpam.jpg',
    fallbackInitials: 'UP',
  },
  {
    id: 'edu-2',
    institution: 'MA Tarbiyah Islamiyah',
    program: 'Ilmu Pengetahuan Sosial (IPS)',
    detail: 'Madrasah Aliyah • Jurusan IPS',
    period: '2021 - 2024',
    logo: '/assets/logo-ma-tarbiyah.jpg',
    fallbackInitials: 'MA',
  },
];

export const EXPERIENCE = [
  {
    id: 'exp-1',
    organization: 'Independent Web Development',
    role: 'Full-Stack Web Developer',
    detail: 'Membangun & merilis berbagai situs web live (shopnowid.my.id, lezatmu.my.id, Undangan Digital, TopUpKu Game)',
    period: '2024 - Present',
    iconName: 'Code2',
    fallbackInitials: 'WD',
  },
  {
    id: 'exp-2',
    organization: 'UI/UX & Product Design Exploration',
    role: 'UI/UX Designer (Figma)',
    detail: 'Perancangan sistem desain, wireframe, dan prototipe interaktif termasuk konsep Coffee Shop BAHARI',
    period: '2024 - Present',
    iconName: 'PenTool',
    fallbackInitials: 'UX',
  },
  {
    id: 'exp-3',
    organization: 'Data Analytics & Visualization',
    role: 'Data Explorer (Streamlit & Python)',
    detail: 'Eksplorasi dataset pelanggan dan dashboard analitik interaktif berbasis web',
    period: '2025 - Present',
    iconName: 'BarChart3',
    fallbackInitials: 'DA',
  },
];

export const PROJECTS = [
  {
    id: 'proj-shopnow',
    title: 'shopnowid.my.id',
    category: 'Live Web',
    badge: 'Live Project',
    description:
      'Platform web e-commerce dan etalase produk digital dengan alur katalog, detail produk, dan pengalaman belanja yang responsif.',
    fullDescription:
      'Aplikasi web storefront live yang dirancang untuk menghadirkan katalog produk yang rapi, navigasi cepat di perangkat mobile maupun desktop, serta struktur informasi yang jelas bagi pelanggan.',
    techStack: ['React', 'Tailwind CSS', 'Web Deployment'],
    liveUrl: 'https://shopnowid.my.id',
    image: '/assets/projects/shopnowid.jpg',
    accent: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'proj-lezatmu',
    title: 'lezatmu.my.id',
    category: 'Live Web',
    badge: 'Live Project',
    description:
      'Situs web kuliner yang menampilkan menu unggulan, cerita merek, dan pemesanan yang mudah diakses dari berbagai perangkat.',
    fullDescription:
      'Website F&B live yang menonjolkan visual hidangan, hierarki menu yang mudah dipindai, serta antarmuka yang ramah pengguna untuk mendorong konversi pelanggan.',
    techStack: ['Web Frontend', 'Responsive UI', 'Production'],
    liveUrl: 'https://lezatmu.my.id',
    image: '/assets/projects/lezatmu.jpg',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'proj-saniyah',
    title: 'Saniyah Adilah',
    category: 'Live Web',
    badge: 'Live Project',
    description:
      'Aplikasi web pencatatan penjualan, kas masuk, dan manajemen cicilan pelanggan (cash & tempo) untuk Sadil Olshop di cicilanbajusaniyah.netlify.app.',
    fullDescription:
      'Aplikasi web keuangan & manajemen cicilan live (cicilanbajusaniyah.netlify.app) untuk Sadil Olshop yang mencakup ringkasan posisi keuangan, pencatatan penjualan cash & tempo, piutang berjalan, serta portal pembeli.',
    techStack: ['Web App', 'Dashboard Keuangan', 'Netlify'],
    liveUrl: 'https://cicilanbajusaniyah.netlify.app',
    image: '/assets/projects/saniyah-adilah.jpg',
    accent: 'from-rose-500 to-pink-600',
  },
  {
    id: 'proj-undangan',
    title: 'Undangan Digital',
    category: 'Live Web',
    badge: 'Live Project',
    description:
      'Aplikasi undangan digital interaktif dengan RSVP, hitung mundur acara, peta lokasi, dan galeri yang ringan diakses.',
    fullDescription:
      'Platform undangan pernikahan/acara berbasis web yang dapat diakses melalui tautan undangandigitalridwan.netlify.app maupun undangandigital.shopnowid.my.id dengan pengalaman mobile-first.',
    techStack: ['Web App', 'Netlify', 'Custom Domain'],
    liveUrl: 'https://undangandigitalridwan.netlify.app',
    secondaryUrl: 'https://undangandigital.shopnowid.my.id',
    image: '/assets/projects/undangan-digital.jpg',
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'proj-topupku',
    title: 'TopUpKu Game',
    category: 'Live Web',
    badge: 'Live Project',
    description:
      'Antarmuka platform top-up voucher dan item game online dengan pemilihan nominal cepat dan ringkasan transaksi yang jelas.',
    fullDescription:
      'Web aplikasi layanan top-up game yang mengutamakan kejelasan pilihan produk, form ID pemain yang ringkas, serta tampilan katalog game yang terorganisir.',
    techStack: ['React', 'UI Design', 'Web App'],
    liveUrl: 'https://topupku-8c9d.vercel.app',
    image: '/assets/projects/topupku-game.jpg',
    accent: 'from-violet-600 to-purple-700',
  },
  {
    id: 'proj-credit-card',
    title: 'Credit Card Customer Data',
    category: 'Studi Kasus / Eksplorasi',
    badge: 'Studi Kasus • Data Analytics',
    description:
      'Dashboard analitik interaktif menggunakan dataset 660 baris dan 7 kolom dengan Streamlit untuk mengeksplorasi segmentasi dan pola pelanggan.',
    fullDescription:
      'Studi kasus eksplorasi data dan visualisasi menggunakan Streamlit pada dataset Credit Card Customer Data (660 baris, 7 kolom). Dashboard menyajikan ringkasan statistik, distribusi fitur, serta pola perilaku pelanggan secara visual.',
    techStack: ['Python', 'Streamlit', 'Data Visualization', '660 Rows × 7 Cols'],
    liveUrl: 'https://credit-card-customer-analysis.streamlit.app',
    image: '/assets/projects/credit-card-analytics.jpg',
    accent: 'from-cyan-600 to-blue-700',
  },
  {
    id: 'proj-figma-bahari',
    title: 'Coffe Shop BAHARI & Eksplorasi Figma',
    category: 'Studi Kasus / Eksplorasi',
    badge: 'Eksplorasi UI/UX • Figma',
    description:
      'Eksplorasi desain antarmuka pengguna di Figma, termasuk konsep aplikasi & website Coffe Shop BAHARI dengan sistem komponen yang konsisten.',
    fullDescription:
      'Studi kasus perancangan UI/UX di Figma yang mencakup riset tata letak, tipografi, palet warna hangat, serta prototipe alur pemesanan untuk Coffe Shop BAHARI dan eksplorasi desain antarmuka lainnya.',
    techStack: ['Figma', 'UI/UX Design', 'Prototyping', 'Design System'],
    liveUrl: '',
    // TODO: Tambahkan preview desain Figma ke public/assets/projects/coffe-shop-bahari.png
    image: '/assets/projects/coffe-shop-bahari.png',
    accent: 'from-stone-600 to-amber-800',
  },
];

// Hanya 2 item sertifikat sesuai PRD
export const CERTIFICATES = [
  {
    id: 'cert-huawei-p1',
    title: 'Huawei ICT Academy — Overview of AI (Indonesian)',
    issuer: 'Huawei ICT Academy',
    type: 'Sertifikat Penyelesaian',
    issuedDate: '2026-11-09',
    credentialCode: 'ICT20261109002769',
    // TODO: Letakkan file "Sertifikat Huawei Ridwan P1.jpg" di public/assets/
    image: '/assets/Sertifikat Huawei Ridwan P1.jpg',
    description:
      'Sertifikat Penyelesaian program Huawei ICT Academy untuk materi Overview of AI (Indonesian).',
  },
  {
    id: 'cert-huawei-p2',
    title: 'Huawei ICT Academy — HCIA-AI V4.0 Course',
    issuer: 'Huawei ICT Academy',
    type: 'Certificate of Completion',
    issuedDate: '2026-11-20',
    credentialCode: 'ICT20261120017553',
    // TODO: Letakkan file "Sertifikat Huawei Ridwan P2.jpg" di public/assets/
    image: '/assets/Sertifikat Huawei Ridwan P2.jpg',
    description:
      'Certificate of Completion dari Huawei ICT Academy untuk kursus HCIA-AI V4.0.',
  },
];

// TODO: Tambahkan item Awards di sini jika sudah tersedia
export const AWARDS = [];

export const GALLERY_PHOTOS = [
  {
    id: 'gal-1',
    caption: 'Momen Wisuda Bersama',
    image: '/assets/gallery/photo-1.jpg',
    rotate: -5,
  },
  {
    id: 'gal-2',
    caption: 'MAPABA PMII Rayon Teknik',
    image: '/assets/gallery/photo-2.jpg',
    rotate: 4,
  },
  {
    id: 'gal-3',
    caption: 'Diskusi & Presentasi PMII',
    image: '/assets/gallery/photo-3.jpg',
    rotate: -3,
  },
  {
    id: 'gal-4',
    caption: 'Kebersamaan di Kelas',
    image: '/assets/gallery/photo-4.jpg',
    rotate: 6,
  },
  {
    id: 'gal-5',
    caption: 'Ziarah & Kebersamaan PMII',
    image: '/assets/gallery/photo-5.jpg',
    rotate: -6,
  },
  {
    id: 'gal-6',
    caption: 'Kegiatan Kelompok Batik',
    image: '/assets/gallery/photo-6.jpg',
    rotate: 3,
  },
  {
    id: 'gal-7',
    caption: 'Mahasiswa Informatika UNPAM',
    image: '/assets/gallery/photo-7.jpg',
    rotate: -4,
  },
  {
    id: 'gal-8',
    caption: 'Almamater UNPAM',
    image: '/assets/gallery/photo-8.jpg',
    rotate: 5,
  },
  {
    id: 'gal-9',
    caption: 'Inaugurasi PMII',
    image: '/assets/gallery/photo-9.jpg',
    rotate: -5,
  },
  {
    id: 'gal-10',
    caption: 'Pameran Karya & Batik',
    image: '/assets/gallery/photo-10.jpg',
    rotate: 4,
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: "Let's Connect",
    subtext: 'Ridwan Ramadhani',
    url: 'https://www.linkedin.com/in/ridwan-ramadhani-996aa141b/?isSelfProfile=true',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@RidwanRamadhani',
    subtext: 'github.com/RidwanRamadhani',
    url: 'https://github.com/RidwanRamadhani',
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'rramadhani738@gmail.com',
    subtext: 'Kirim email langsung',
    url: 'mailto:rramadhani738@gmail.com',
  },
];
