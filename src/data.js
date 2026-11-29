export const profile = {
  name: 'Ega Adinda Putra Hambali',
  handle: '@egaphambali',
  roles: ['Web Developer', 'System Developer IT', 'Technical Writer','Programmer'],
  about:
    'Lulusan S1 Teknik Informatika STMIK Mardira Indonesia (2026) dengan IPK 3,71/4,00. Berpengalaman magang sebagai Full-Stack Web Developer yang membangun sistem informasi berbasis Laravel dan MySQL, mulai dari analisis kebutuhan sistem, perancangan arsitektur, integrasi API, hingga pengujian dan pemeliharaan dengan metode Agile. Terbiasa menyusun dokumentasi teknis (SRS, diagram UML, manual operasi dan instalasi, dokumentasi arsitektur) yang menjembatani kebutuhan bisnis dengan tim teknis. Berminat berkarier sebagai Web Developer, System Developer IT dan Technical Writer.',
  email: 'egaphambali@gmail.com',
  phone: '088219825160',
  wa: 'https://wa.me/6288219825160',
  linkedin: 'https://www.linkedin.com/in/ega-adinda-putra-hambali',
  instagram: 'https://instagram.com/egaphambali',
  photo: '/foto.webp', // taruh foto (PNG transparan) di folder public/
}

export const skills = {
  'Web Development': [
    { name: 'HTML', icon: '/skills/html.webp' },
    { name: 'CSS', icon: '/skills/css.webp' },
    { name: 'JavaScript', icon: '/skills/javascript.webp' },
    { name: 'PHP', icon: '/skills/php.webp' },
    { name: 'Laravel', icon: '/skills/laravel.webp' },
  ],
  'Database Management': [
    { name: 'SQL / MySQL', icon: '/skills/mysql.webp' },
  ],
  'Data Analysis': [
    { name: 'Python', icon: '/skills/python.webp' },
    { name: 'Google Colab', icon: '/skills/colab.webp' },
  ],
  'System Design and Flow': [
    { name: 'Figma', icon: '/skills/figma.webp' },
    { name: 'Draw io', icon: '/skills/drawio.webp' },
  ],
  'Tools and Software': [
    { name: 'Visual Studio Code', icon: '/skills/vscode.webp' },
    { name: 'Apache NetBeans', icon: '/skills/netbeans.webp' },
    { name: 'Microsoft Word', icon: '/skills/word.webp' },
    { name: 'Microsoft Excel', icon: '/skills/excel.webp' },
    { name: 'Microsoft PowerPoint', icon: '/skills/powerpoint.webp' },
  ],
  'Soft Skills': [
    'Analisis & pemecahan masalah',
    'Pemahaman proses bisnis',
    'Manajemen IT berbasis Agile',
    'SDLC (Software Development Life Cycle)',
    'Komunikasi & kerja tim',
    'Adaptif',
    'Bahasa Inggris (intermediate)',
  ],
}

export const education = [
  {
    school: 'STMIK Mardira Indonesia',
    logo: '/logo/stmik-mardira.webp',
    major: 'S1 Teknik Informatika',
    period: '2022–2026',
    gpa: '3,71 / 4,00',
    thesis: 'Perbandingan Kinerja Algoritma Naive Bayes Classifier, Support Vector Machine dan XGBoost dalam Analisis Sentimen untuk Menilai Efektivitas Aplikasi Lyfta',
  },
  {
    idLabel: 'ID_SISWA.sys',
    schoolLabel: 'Sekolah',
    logo: '/logo/smkn-2cmi.webp',
    school: 'SMK Negeri 2 Cimahi',
    major: 'Mekatronika',
    period: '2018–2022',
  },
]

export const experiences = [
  {
    role: 'Full-Stack Web Developer (Internship)',
    company: 'PT Pesona Kreatif Nusantara – Studio Prewed',
    period: '2025–2026',
    points: [
      'Menganalisis kebutuhan sistem dan merancang arsitektur aplikasi website informasi & operasional perusahaan menggunakan metode Agile.',
      'Menyusun dokumentasi teknis, alur proses aplikasi, dan laporan hasil pengujian sistem.',
      'Merancang diagram UML dan alur sistem menggunakan Draw.io sebagai dokumentasi desain perangkat lunak.',
      'Merancang UI/UX dan alur pengguna website menggunakan Figma.',
      'Mengimplementasikan tampilan antarmuka dan alur pengguna menggunakan HTML, CSS, dan JavaScript.',
      'Membangun sistem backend dan desain basis data menggunakan framework Laravel dan MySQL.',
      'Mengintegrasikan sistem dan API, termasuk WhatsApp, untuk mendukung proses bisnis perusahaan.',
      'Melakukan software testing dan pemeliharaan berkala agar sistem tetap stabil dan optimal.',
      'Mengelola hosting dan publikasi website melalui GitHub dengan server Hostinger hingga dapat diakses publik secara online.',
    ],
    images: [
      '/pengalaman/splogo.webp',
      '/pengalaman/sp-1.webp',
      '/pengalaman/sp-2.webp',
      '/pengalaman/sp-3.webp',
      '/pengalaman/sp-4.webp',
      '/pengalaman/sp-5.webp',
      '/pengalaman/sp-6.webp',
    ],
  },
  {
    role: 'Staf Produksi (PKL)',
    company: 'PT Hana Master Jaya',
    period: '2021',
    points: [
      'Memproduksi komponen elektronik (transformator) sesuai standar produksi, mulai dari pemasangan pin ke dalam bobbin hingga memastikan kelayakan produk untuk tahap selanjutnya.',
      'Melakukan pemeriksaan arus listrik pada komponen dan produk hasil produksi untuk memastikan kualitas dan kesesuaian dengan standar.',
      'Menjaga ketelitian dan konsistensi dalam proses produksi maupun quality control guna meminimalkan cacat produk dan mendukung kelancaran alur produksi.',
    ],
    images: [
      '/pengalaman/hanamaster.webp',
      '/pengalaman/hanamaster-1.webp',
      '/pengalaman/hanamaster-2.webp',
    ],
  },
]

export const projects = [
  {
    title: 'WEBSITE SISTEM INFORMASI DAN OPERASIONAL STUDIO PREWED',
    type: 'Web',
    company: 'PT Pesona Kreatif Nusantara – Studio Prewed',
    images: [
      '/proyek/prewed-1.webp',
      '/proyek/prewed-2.webp',
      '/proyek/prewed-3.webp',
      '/proyek/prewed-4.webp',
    ],
    desc: 'Studio Prewed adalah studio foto yang membutuhkan lebih dari sekadar website profil. Website ini hadir sebagai etalase digital sekaligus alat operasional: menampilkan profil studio secara lengkap, memamerkan karya, dan memudahkan calon klien menemukan paket yang sesuai.',
    features: [
      { name: 'Profil studio', text: 'informasi lengkap tentang Studio Prewed, seperti about us, FAQ, contact, dll.' },
      { name: 'Portofolio', text: 'galeri hasil sesi photoshot yang tertata perkategori.' },
      { name: 'Paket dan katalog', text: 'daftar paket lengkap dengan harga, label promo, dan detail layanan, sehingga calon klien bisa membandingkan pilihan dengan mudah.' },
      { name: 'Pembaruan real-time', text: 'portofolio, paket, dan katalog dapat diperbarui langsung oleh admin tanpa bantuan developer.' },
      { name: 'Integrasi WhatsApp', text: 'tombol "Hubungi Kami" untuk berkonsultasi atau memesan hanya dalam satu klik.' },
    ],
    impact: 'Pembaruan informasi menjadi lebih cepat, akurat, dan efisien, sementara calon klien mendapat satu pintu untuk mengenal studio, melihat karya, dan memulai komunikasi.',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'MySQL', 'VS Code'],
  },
  {
    title: 'PERBANDINGAN KINERJA ALGORITMA NAIVE BAYES CLASSIFIER, SUPPORT VECTOR MACHINE DAN XGBOOST DALAM ANALISIS SENTIMEN UNTUK MENILAI EFEKTIVITAS APLIKASI LYFTA',
    type: 'Data',
    company: 'DASHBOARD SISTEM ANALISIS SENTIMEN APLIKASI LYFTA',
    images: [
      '/proyek/lyfta-1.webp',
      '/proyek/lyfta-2.webp',
      '/proyek/lyfta-3.webp',
      '/proyek/lyfta-4.webp',
      '/proyek/lyfta-5.webp',
      '/proyek/lyfta-6.webp',
      '/proyek/lyfta-7.webp',
    ],
      desc: 'Membangun sistem analisis sentimen end-to-end yang membandingkan performa algoritma Naive Bayes, Support Vector Machine dan XGBoost di Google Colab, serta mengemas hasil analisisnya ke dalam dashboard web interaktif sebagai antarmuka utama visualisasi data dan prediksi sentimen secara real-time.',
      features: [
        { name: 'Analisis dan Pemodelan di Google Colab', text: 'Scraping Data ulasan Aplikasi Lyfta di Google Play Store, Pre-processing Text (NLP), Modeling, dan evaluasi tiga algoritma di Google Colab, lalu mengekspor hasilnya untuk ditampilkan di dashboard.' },
        { name: 'Pengembangan Dashboard Full-Stack', text: 'Membangun aplikasi web terintegrasi antara Python (logika ML & backend prediksi), PHP (kerangka web), dan MySQL (basis data), disajikan melalui antarmuka HTML/CSS/JavaScript.' },
        { name: 'Integrasi Model ke Antarmuka', text: 'Menjembatani model ML berbasis Python agar dapat diakses real-time melalui dashboard web berbasis PHP untuk fitur prediksi sentimen.' },
        { name: 'Import dan Penyajian Hasil Analisis', text: 'Mengimpor file hasil analisis dari Google Colab (metrik performa dan dataset terproses) ke dalam dashboard untuk divisualisasikan secara interaktif.' },
        { name: 'Studi Komparatif Terintegrasi', text: 'Perbandingan performa algoritma tersaji langsung dalam sistem, mendukung pengambilan keputusan berbasis data.' },
      ],
      impact: 'Dashboard menyajikan ringkasan metrik performa model dan distribusi sentimen melalui grafik batang serta diagram lingkaran yang responsif. Pengguna dapat memanfaatkan modul prediksi real-time untuk memasukkan teks ulasan baru dan memperoleh hasil klasifikasi sentimen secara instan. Sistem juga dilengkapi halaman manajemen dataset terpusat untuk meninjau dan mengelola ulasan yang telah dipra-pemrosesan, serta panel visualisasi komparasi yang menampilkan perbandingan metrik akurasi, presisi, dan recall antar ketiga algoritma.',
      tools: ['Python', 'Google Colab', 'HTML', 'CSS', 'PHP', 'MySQL', 'VS Code'],
  },
{
  title: 'PEMILIHAN PROGRAM LATIHAN GYM TERBAIK MENGGUNAKAN METODE TECHNIQUE FOR ORDER PREFERENCE BY SIMILARITY TO IDEAL SOLUTION (TOPSIS)',
  type: 'Data',
  company: 'SISTEM PEMILIHAN PROGRAM LATIHAN GYM TERBAIK',
  images: [
    '/proyek/spk-1.webp',
    '/proyek/spk-2.webp',
    '/proyek/spk-3.webp',
    '/proyek/spk-4.webp',
    '/proyek/spk-5.webp',
    '/proyek/spk-6.webp',
  ],
  desc: 'Mengembangkan aplikasi Sistem Pendukung Keputusan (SPK) berbasis web yang dirancang untuk membantu pengguna menentukan program latihan gym paling optimal secara objektif. Sistem ini mengimplementasikan metode TOPSIS (Technique for Order Preference by Similarity to Ideal Solution) untuk meranking berbagai alternatif program latihan berdasarkan multi-kriteria, seperti intensitas, durasi, dan risiko cedera, guna menggantikan proses pemilihan manual yang subjektif.',
  features: [
    { name: 'Manajemen Kriteria & Bobot', text: 'Antarmuka untuk mengelola kriteria penilaian (seperti intensitas, durasi, risiko cedera) beserta bobot dan tipenya (benefit/cost) secara dinamis.' },
    { name: 'Manajemen Alternatif', text: 'Fitur untuk menambahkan, mengubah, dan menghapus pilihan program latihan (misalnya: Strength Training, HIIT, Cardiovascular) yang akan dievaluasi.' },
    { name: 'Input Nilai & Matriks Keputusan', text: 'Halaman interaktif untuk memasukkan nilai setiap alternatif terhadap kriteria, yang secara otomatis akan disusun ke dalam matriks keputusan.' },
    { name: 'Kalkulasi TOPSIS Otomatis', text: 'Mesin perhitungan yang memproses normalisasi matriks, pembobotan, penentuan solusi ideal positif/negatif, hingga menghitung jarak dan nilai preferensi secara instan.' },
    { name: 'Visualisasi Hasil & Ranking', text: 'Menyajikan hasil akhir berupa skor preferensi dan urutan ranking program latihan (termasuk penentuan Rank 1), memudahkan pengguna melihat rekomendasi terbaik.' },
    { name: 'Dashboard & UI Responsif', text: 'Antarmuka modern dengan tata letak yang bersih (clean UI), dilengkapi visualisasi persentase progres untuk memantau alur pengambilan keputusan.' },
  ],
  impact: 'Sistem mengotomatiskan proses perhitungan matematis TOPSIS yang kompleks menjadi sebuah antarmuka web yang user-friendly. Pengguna dapat dengan mudah mengelola data, memasukkan nilai, dan langsung melihat hasil ranking program latihan gym terbaik secara akurat, transparan, dan terstruktur, sehingga meningkatkan efektivitas pengambilan keputusan.',
  tools: ['HTML', 'CSS', 'PHP', 'Laravel', 'MySQL', 'VS Code'],
},
  {
    title: 'GREENY PICK UP: DIGITAL WASTE PICK UP SOLUTION',
    type: '',
    tag: '',
    company: 'PROTOTYPE MOBILE APLLICATION GREENY PICK UP',
    images: [
      '/proyek/gp-1.webp',
      '/proyek/gp-2.webp',
      '/proyek/gp-3.webp',
      '/proyek/gp-4.webp',
      '/proyek/gp-5.webp',
      '/proyek/gp-6.webp',
    ],
    desc: 'Merancang dan mengembangkan konsep solusi digital berupa aplikasi mobile (Android & iOS) bernama Greeny Pick Up untuk mengatasi masalah ketidakpastian jadwal pengangkutan sampah rumah tangga di Indonesia. Proyek ini menggabungkan riset pasar berbasis data (validasi 61 responden) dengan perancangan ekosistem digital end-to-end, menghubungkan rumah tangga dengan layanan penjemputan sampah terjadwal, on-demand, serta integrasi bank sampah untuk mendorong ekonomi sirkular.',
    features: [
      { name: 'Penjadwalan & On-Demand Pickup', text: 'Fitur untuk mengatur jadwal rutin penjemputan sampah sekaligus memungkinkan pengajuan permintaan penjemputan dadakan (on-demand) saat sampah menumpuk di luar jadwal.' },
      { name: 'Pelacakan Real-time & Notifikasi', text: 'Sistem pelacakan posisi petugas (driver) secara langsung pada peta aplikasi, dilengkapi notifikasi otomatis untuk meningkatkan transparansi dan kepastian waktu.' },
      { name: 'Sistem Insentif & Poin Reward', text: 'Mekanisme gamifikasi ekonomi di mana pengguna mendapatkan poin digital yang dapat dicairkan (e-wallet) atas sampah anorganik yang berhasil dipilah dan diserahkan.' },
      { name: 'Integrasi Bank Sampah & Mitra', text: 'Menghubungkan sampah terpilah dari hulu (rumah tangga) langsung ke bank sampah dan mitra daur ulang berizin, memotong rantai tengkulak tradisional.' },
      { name: 'Edukasi Pemilahan Terintegrasi', text: 'Panduan dan kampanye digital dalam aplikasi untuk mendorong kebiasaan memilah sampah organik dan anorganik sejak dari rumah.' },
    ],
    impact: 'Sistem ini dirancang untuk mentransformasi proses pengelolaan sampah konvensional yang tidak menentu menjadi layanan logistik terjadwal yang efisien. Berdasarkan proyeksi bisnis, solusi ini tidak hanya memberikan dampak lingkungan (mengurangi beban TPA dan mendorong ekonomi sirkular) tetapi juga terbukti layak secara finansial dengan proyeksi laba bersih tahun pertama sebesar Rp88.200.000, NPV positif Rp96.747.713, dan IRR 135,86%.',
    tools: ['Figma', 'Mobile App Design (Android/iOS)', 'Business Model Canvas', 'Data Analysis (Survey)', 'Financial Projection'],
  },
]
