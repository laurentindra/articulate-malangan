/**
 * Storyline 3 HTML5 Runtime Engine — Jelajah Seni Malangan
 * Mengelola Variabel, State, Trigger, Layer, Media Interaktif, Kuis Campuran (10 Soal), & Review.
 */
(function () {
  'use strict';

  const ICO = {
    lock: '<svg class="ico ico-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    trophy: '<svg class="ico ico-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4a2 2 0 0 1-2-2V5h4"/><path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 4h12v6a6 6 0 0 1-12 0V4Z"/><path d="M12 16v4"/><path d="M8 20h8"/></svg>',
    soundOn: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>',
    soundOff: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    cross: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    starFilled: '<svg class="ico ico-lg" viewBox="0 0 24 24" fill="#F4C44E" stroke="#986707" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starEmpty: '<svg class="ico ico-lg" viewBox="0 0 24 24" fill="#EFE0BE" stroke="#B69457" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    fbOk: '<svg class="ico-xl" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#E5F5EB" stroke="#2E7D4F" stroke-width="4"/><polyline points="20 33 28 41 44 23" fill="none" stroke="#2E7D4F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fbHint: '<svg class="ico-xl" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#FFF3D1" stroke="#C88A12" stroke-width="4"/><path d="M32 18v18" stroke="#7B1E1E" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="45" r="3.2" fill="#7B1E1E"/></svg>',
    play: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
  };

  const state = {
    NamaSiswa: '',
    VisitTopeng: false,
    VisitTari: false,
    VisitBatik: false,
    VisitGamelan: false,
    SkorKuis: 0,
    MusikLatar: true,
    teacherUnlock: false,
    currentSlideIndex: 0,
    tariTab: 'beskalan',
    tariPlaying: false,
    tariTimer: null,
    tariProgress: 0,
    quizIndex: 0,
    quizAnswers: [], // { correct: bool, userLabel: string, correctLabel: string }
    quizChecked: false
  };

  // Kumpulan Ilustrasi Vektor Tambahan untuk Soal Kuis
  const QUIZ_SVG_ART = {
    unsurBatik: `
      <svg viewBox="0 0 240 165" class="quiz-illus-svg" aria-hidden="true">
        <rect x="6" y="6" width="228" height="153" rx="14" fill="#FFFDF6" stroke="#E5C17B" stroke-width="2.5"/>
        <!-- 4 kotak unsur visual batik: garis, bentuk, warna, pola -->
        <rect x="18" y="18" width="96" height="58" rx="10" fill="#FFF4D6" stroke="#D19A2E" stroke-width="2"/>
        <path d="M28 56 Q44 30 62 48 T98 36" fill="none" stroke="#8C1D1D" stroke-width="4" stroke-linecap="round"/>
        <path d="M28 64 Q48 44 68 60 T102 48" fill="none" stroke="#2E7D4F" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/>

        <rect x="126" y="18" width="96" height="58" rx="10" fill="#FCECE7" stroke="#A62C2B" stroke-width="2"/>
        <g transform="translate(174,47)">
          <ellipse cx="0" cy="-12" rx="7" ry="13" fill="#F2B632" stroke="#4B2C17" stroke-width="1.8"/>
          <ellipse cx="-11" cy="-3" rx="7" ry="12" transform="rotate(-40)" fill="#FFD45A" stroke="#4B2C17" stroke-width="1.8"/>
          <ellipse cx="11" cy="-3" rx="7" ry="12" transform="rotate(40)" fill="#FFD45A" stroke="#4B2C17" stroke-width="1.8"/>
          <circle cx="0" cy="4" r="6" fill="#A62C2B" stroke="#4B2C17" stroke-width="1.8"/>
        </g>

        <rect x="18" y="88" width="96" height="58" rx="10" fill="#EAF6EE" stroke="#2E7D4F" stroke-width="2"/>
        <circle cx="42" cy="117" r="13" fill="#2E7D4F" stroke="#3A2212" stroke-width="2"/>
        <circle cx="66" cy="117" r="13" fill="#F2B632" stroke="#3A2212" stroke-width="2"/>
        <circle cx="90" cy="117" r="13" fill="#A62C2B" stroke="#3A2212" stroke-width="2"/>

        <rect x="126" y="88" width="96" height="58" rx="10" fill="#EEF7FC" stroke="#4E8FB8" stroke-width="2"/>
        <g fill="none" stroke="#2D4A68" stroke-width="2">
          <rect x="142" y="99" width="20" height="16" rx="3" fill="#FFD45A"/>
          <rect x="170" y="99" width="20" height="16" rx="3" fill="#FFFFFF"/>
          <rect x="142" y="120" width="20" height="16" rx="3" fill="#FFFFFF"/>
          <rect x="170" y="120" width="20" height="16" rx="3" fill="#FFD45A"/>
        </g>

        <!-- Lup pengamat di tengah -->
        <circle cx="120" cy="82" r="22" fill="rgba(255,253,245,0.88)" stroke="#3A2212" stroke-width="3.5"/>
        <circle cx="120" cy="82" r="16" fill="none" stroke="#F2B632" stroke-width="2"/>
        <path d="M136 98 L154 116" stroke="#6E3B1B" stroke-width="6" stroke-linecap="round"/>
      </svg>
    `,
    gamelanSet: `
      <svg viewBox="0 0 240 165" class="quiz-illus-svg" aria-hidden="true">
        <rect x="6" y="6" width="228" height="153" rx="14" fill="#FFF9E6" stroke="#E5C17B" stroke-width="2.5"/>
        <!-- Rak Gong / Kempul -->
        <path d="M30 105 V28 H110 V105" fill="none" stroke="#6E3B1B" stroke-width="5" stroke-linecap="round"/>
        <line x1="56" y1="28" x2="56" y2="44" stroke="#3A2212" stroke-width="2.5"/>
        <line x1="84" y1="28" x2="84" y2="44" stroke="#3A2212" stroke-width="2.5"/>
        <circle cx="70" cy="66" r="24" fill="#F2B632" stroke="#4B2C17" stroke-width="3"/>
        <circle cx="70" cy="66" r="8" fill="#FFD94A" stroke="#4B2C17" stroke-width="2.2"/>

        <!-- Kenong -->
        <rect x="132" y="72" width="84" height="16" rx="4" fill="#8C542F" stroke="#4B2C17" stroke-width="2.2"/>
        <ellipse cx="174" cy="62" rx="30" ry="12" fill="#F2B632" stroke="#4B2C17" stroke-width="2.5"/>
        <circle cx="174" cy="54" r="8" fill="#FFD94A" stroke="#4B2C17" stroke-width="2"/>

        <!-- Saron & Demung -->
        <path d="M22 126 H126 L118 148 H30 Z" fill="#8C542F" stroke="#4B2C17" stroke-width="2.5"/>
        <rect x="30" y="114" width="12" height="12" rx="2" fill="#FFD147" stroke="#4B2C17" stroke-width="1.6"/>
        <rect x="46" y="114" width="12" height="12" rx="2" fill="#FFD147" stroke="#4B2C17" stroke-width="1.6"/>
        <rect x="62" y="114" width="12" height="12" rx="2" fill="#FFD147" stroke="#4B2C17" stroke-width="1.6"/>
        <rect x="78" y="114" width="12" height="12" rx="2" fill="#FFD147" stroke="#4B2C17" stroke-width="1.6"/>
        <rect x="94" y="114" width="12" height="12" rx="2" fill="#FFD147" stroke="#4B2C17" stroke-width="1.6"/>
        <rect x="110" y="114" width="10" height="12" rx="2" fill="#FFD147" stroke="#4B2C17" stroke-width="1.6"/>

        <!-- Kendang -->
        <path d="M140 112 Q178 104 216 112 L216 142 Q178 150 140 142 Z" fill="#A56A3F" stroke="#4B2C17" stroke-width="2.5"/>
        <ellipse cx="140" cy="127" rx="6" ry="15" fill="#FFF9EC" stroke="#4B2C17" stroke-width="2"/>
        <ellipse cx="216" cy="127" rx="6" ry="15" fill="#FFF9EC" stroke="#4B2C17" stroke-width="2"/>
        <path d="M148 112 L162 144 L178 110 L194 145 L208 113" fill="none" stroke="#FFD45A" stroke-width="2.2"/>

        <!-- Notasi Nada -->
        <g fill="#A62C2B">
          <circle cx="195" cy="28" r="5"/>
          <path d="M199 28 V14 L212 18 V30" fill="none" stroke="#A62C2B" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="208" cy="31" r="5"/>
        </g>
      </svg>
    `
  };

  // Daftar 17 Soal Kuis Campuran (Semua 10 Soal Kuis Seni Malangan.docx + 7 Soal Interaktif Beragam Tipe)
  const QUIZ_QUESTIONS = [
    {
      id: 1,
      branch: 'Topeng Malangan',
      type: 'mc',
      prompt: 'Topeng Panji Asmorobangun berwarna hijau. Warna hijau itu melambangkan...',
      illustration: {
        image: 'assets/images/topeng-panji.jpg',
        fit: 'cover',
        caption: 'Topeng Panji Asmorobangun'
      },
      options: [
        'Kebaikan hati',
        'Keberanian',
        'Kemarahan',
        'Kesedihan'
      ],
      answer: 0,
      explanation: 'Topeng Panji Asmorobangun berwarna hijau yang melambangkan kebaikan hati.'
    },
    {
      id: 2,
      branch: 'Topeng Malangan',
      type: 'hotspot',
      prompt: 'Amati topeng Dewi Sekartaji! Klik bagian "titik emas di antara kedua alis" yang melambangkan keturunan suci.',
      image: 'assets/images/topeng-sekartaji.png',
      target: { x: 52.5, y: 31.5, radius: 13 },
      explanation: 'Titik emas di antara kedua alis Dewi Sekartaji dan Panji Asmorobangun menandakan keturunan yang suci.'
    },
    {
      id: 3,
      branch: 'Topeng Malangan',
      type: 'mc',
      prompt: 'Wajah Topeng Dewi Sekartaji berwarna putih. Warna putih melambangkan...',
      illustration: {
        image: 'assets/images/topeng-sekartaji.png',
        fit: 'contain',
        caption: 'Topeng Dewi Sekartaji'
      },
      options: [
        'Kemarahan dan kekuatan',
        'Kesucian, kelembutan, dan kebaikan hati',
        'Kesombongan',
        'Kesedihan yang mendalam'
      ],
      answer: 1,
      explanation: 'Warna putih pada Topeng Dewi Sekartaji melambangkan kesucian, kelembutan, dan kebaikan hati.'
    },
    {
      id: 4,
      branch: 'Topeng Malangan',
      type: 'tf',
      prompt: 'Benar atau Salah: Mata Panji Asmorobangun berbentuk seperti bulir padi yang menandakan sifat jujur, sabar, lincah, dan berjiwa pemimpin.',
      illustration: {
        image: 'assets/images/topeng-panji.jpg',
        fit: 'cover',
        caption: 'Perhatikan Bentuk Mata Panji'
      },
      answer: true,
      explanation: 'Benar! Bentuk mata seperti bulir padi adalah ciri khas watak mulia dan jujur pada Panji Asmorobangun.'
    },
    {
      id: 5,
      branch: 'Seni Tari Malangan',
      type: 'mc',
      prompt: 'Kata "Beskalan" pada Tari Beskalan berarti...',
      illustration: {
        image: 'assets/images/tari-beskalan.png',
        fit: 'contain',
        caption: 'Tari Beskalan Putri Malangan'
      },
      options: [
        'Akhir',
        'Perpisahan',
        'Awal atau permulaan',
        'Peperangan'
      ],
      answer: 2,
      explanation: 'Kata "Beskalan" berarti awal atau permulaan karena Tari Beskalan dibawakan sebagai pembuka acara.'
    },
    {
      id: 6,
      branch: 'Seni Tari Malangan',
      type: 'mc',
      prompt: 'Tari Bedayan Malang menggambarkan sikap masyarakat Malang yang...',
      illustration: {
        image: 'assets/images/tari-bedayan.jpg',
        fit: 'cover',
        caption: 'Tari Bedayan Malang'
      },
      options: [
        'Marah kepada musuh',
        'Bergembira karena menang perang',
        'Sedih karena ditinggalkan',
        'Terbuka dan menghormati tamu'
      ],
      answer: 3,
      explanation: 'Tari Bedayan Malang menggambarkan sikap masyarakat Malang yang terbuka dan menghormati tamu.'
    },
    {
      id: 7,
      branch: 'Seni Tari Malangan',
      type: 'mr',
      prompt: 'Pilih DUA ciri khas dari Tari Bedayan Malang di bawah ini!',
      illustration: {
        image: 'assets/images/tari-bedayan.jpg',
        fit: 'cover',
        caption: 'Ciri Gerak & Formasi Bedayan'
      },
      options: [
        'Gerakannya lemas dan gemulai',
        'Penarinya berbaris dalam formasi teratur',
        'Menggunakan gerakan melompat-lompat cepat',
        'Berasal dari kisah perang laut'
      ],
      answers: [0, 1],
      explanation: 'Tari Bedayan Malang berciri gerak lemas gemulai dengan formasi penari teratur untuk menghormati tamu.'
    },
    {
      id: 8,
      branch: 'Seni Tari Malangan',
      type: 'mc',
      prompt: 'Salah satu gerakan berjalan yang berasal dari Tari Beskalan Putri disebut gerak...',
      illustration: {
        image: 'assets/images/tari-beskalan.png',
        fit: 'contain',
        caption: 'Ragam Gerak Tari Beskalan Putri'
      },
      options: [
        'Gerak labas',
        'Gerak melompat',
        'Gerak kiprah',
        'Gerak mendak'
      ],
      answer: 0,
      explanation: 'Gerak labas adalah gerakan berjalan khas yang berasal dari Tari Beskalan Putri.'
    },
    {
      id: 9,
      branch: 'Batik Malangan',
      type: 'mc',
      prompt: 'Batik Malangan bermotif Tugu Malang mengangkat...',
      illustration: {
        image: 'assets/images/batik-tugu.jpg',
        fit: 'cover',
        caption: 'Kain Batik Motif Tugu Malang'
      },
      options: [
        'Ikon kota Malang',
        'Hewan laut',
        'Makanan khas',
        'Alat musik'
      ],
      answer: 0,
      explanation: 'Batik motif Tugu Malang mengangkat Tugu Malang sebagai ikon kebanggaan kota Malang.'
    },
    {
      id: 10,
      branch: 'Batik Malangan',
      type: 'mc',
      prompt: 'Unsur visual yang diamati saat mengenal motif batik adalah...',
      illustration: {
        svgKey: 'unsurBatik',
        caption: 'Mengamati Motif Batik Malangan'
      },
      options: [
        'Suara dan irama',
        'Gerak dan ekspresi',
        'Garis, bentuk, warna, dan komposisi',
        'Tempo dan nada'
      ],
      answer: 2,
      explanation: 'Saat mengenal motif batik, unsur visual yang diamati meliputi garis, bentuk, warna, dan komposisi.'
    },
    {
      id: 11,
      branch: 'Batik Malangan',
      type: 'mc',
      prompt: 'Motif Batik Topeng Malangan menampilkan tokoh topeng, salah satunya...',
      illustration: {
        image: 'assets/images/batik-topeng.jpg',
        fit: 'cover',
        caption: 'Batik Motif Topeng Malangan'
      },
      options: [
        'Panji Asmorobangun',
        'Gatotkaca',
        'Arjuna',
        'Semar'
      ],
      answer: 0,
      explanation: 'Batik Topeng Malangan menampilkan tokoh Topeng Malangan, salah satunya Panji Asmorobangun.'
    },
    {
      id: 12,
      branch: 'Batik Malangan',
      type: 'mc',
      prompt: 'Motif Batik Topeng Malangan yang terkenal diciptakan pada tahun 2012 di Rumah Batik Blimbing oleh...',
      illustration: {
        image: 'assets/images/batik-topeng.jpg',
        fit: 'cover',
        caption: 'Rumah Batik Blimbing (2012)'
      },
      options: [
        'Dewi Ragil Kuning',
        'Wiwik Niarti',
        'Brojonoto',
        'Ibu Sekartaji'
      ],
      answer: 1,
      explanation: 'Motif Batik Topeng Malangan dibuat oleh Wiwik Niarti pada tahun 2012 di Rumah Batik Blimbing.'
    },
    {
      id: 13,
      branch: 'Batik Malangan',
      type: 'match',
      prompt: 'Pasangkan istilah pada Batik Malangan di sebelah kiri dengan artinya di sebelah kanan!',
      pairs: [
        { left: 'Cecek', right: 'Isen-isen berupa titik-titik kecil' },
        { left: 'Sawut', right: 'Isen-isen berupa garis-garis halus' },
        { left: 'Batik Tugu Malang', right: 'Mengangkat ikon Tugu Kota Malang' },
        { left: 'Sulur Teratai', right: 'Hiasan tanaman rambat dan bunga teratai' }
      ],
      explanation: 'Batik Topeng Malangan memadukan tokoh topeng, bunga teratai/sulur, serta isen-isen cecek (titik) dan sawut (garis halus).'
    },
    {
      id: 14,
      branch: 'Musik Tradisional Malangan',
      type: 'mc',
      prompt: 'Tari Topeng Malangan diiringi oleh seperangkat alat musik, yaitu...',
      illustration: {
        image: 'assets/images/gending-topeng.jpg',
        fit: 'contain',
        caption: 'Iringan Gamelan Topeng Malangan'
      },
      options: [
        'Gitar',
        'Piano',
        'Seruling bambu saja',
        'Gamelan'
      ],
      answer: 3,
      explanation: 'Tari Topeng Malangan diiringi oleh seperangkat alat musik tradisional gamelan.'
    },
    {
      id: 15,
      branch: 'Musik Tradisional Malangan',
      type: 'mc',
      prompt: 'Gending Bapang Malang sering dimainkan untuk mengiringi tokoh Bapang yang berkarakter...',
      illustration: {
        image: 'assets/images/gamelan-sanggar.jpg',
        fit: 'cover',
        caption: 'Gending Bapang Malang'
      },
      options: [
        'Lembut dan pemalu',
        'Kuat, tegas, dan penuh energi',
        'Sedih dan pendiam',
        'Lucu dan ceroboh'
      ],
      answer: 1,
      explanation: 'Gending Bapang Malang mengiringi tokoh Bapang yang berkarakter kuat, tegas, dan penuh energi.'
    },
    {
      id: 16,
      branch: 'Musik Tradisional Malangan',
      type: 'mc',
      prompt: 'Instrumen utama yang mengiringi Gending Bapang adalah...',
      illustration: {
        svgKey: 'gamelanSet',
        caption: 'Perangkat Gamelan Gending Bapang'
      },
      options: [
        'Gitar, drum, bass, dan keyboard',
        'Saron, demung, kendang, kenong, dan kempul',
        'Biola, piano, seruling, dan harpa',
        'Angklung, sasando, tifa, dan kolintang'
      ],
      answer: 1,
      explanation: 'Instrumen utama Gending Bapang adalah saron, demung, kendang, kenong, dan kempul.'
    },
    {
      id: 17,
      branch: 'Musik Tradisional Malangan',
      type: 'mr',
      prompt: 'Pilih TIGA alat musik gamelan utama yang mengiringi Gending Bapang Malang!',
      hasAudioHint: true,
      illustration: {
        image: 'assets/images/gamelan-sanggar.jpg',
        fit: 'cover',
        caption: 'Gamelan Sanggar Seni Malangan'
      },
      options: [
        'Saron',
        'Kendang',
        'Gitar Listrik',
        'Kenong'
      ],
      answers: [0, 1, 3],
      explanation: 'Instrumen utama Gending Bapang Malang meliputi saron, demung, kendang, kenong, dan kempul.'
    }
  ];

  // Slide metadata for Player Bar & Validator Drawer
  const SLIDE_IDS = [
    'slide-cover',
    'slide-nama',
    'slide-petunjuk',
    'slide-tujuan',
    'slide-gerbang',
    'slide-konsep-seni',
    'slide-menu',
    'slide-topeng',
    'slide-topeng-detail',
    'slide-tari',
    'slide-tari-detail',
    'slide-batik',
    'slide-batik-topeng',
    'slide-batik-tugu',
    'slide-batik-unsur',
    'slide-gamelan',
    'slide-gamelan-detail',
    'slide-rangkuman',
    'slide-kuis-intro',
    'slide-kuis-soal',
    'slide-hasil',
    'slide-penutup'
  ];

  const SLIDE_LABELS = [
    '1. Cover Pembuka',
    '2. Isi Nama Siswa',
    '3. Petunjuk Penggunaan',
    '4. Tujuan Pembelajaran',
    '5. Gerbang Pembuka (Candi Bentar)',
    '5B. Mengenal Apa Itu Seni Malangan',
    '6. Menu Utama Seni Malangan',
    '7. Materi 1: Topeng Malangan (Hotspot)',
    '7B. Pendalaman Topeng: Filosofi & 6 Tokoh Panji',
    '8. Materi 2: Tari Malangan (Video & Tab)',
    '8B. Pendalaman Tari: 6 Unsur & Perbandingan',
    '9. Materi 3: Batik Malangan',
    '9B. Bedah Motif: Batik Topeng Malangan',
    '9C. Bedah Motif: Batik Tugu Malang',
    '9D. Pendalaman Batik: 4 Unsur Visual & Ragam Motif',
    '10. Materi 4: Musik & Gamelan',
    '10B. Pendalaman Musik: Gending Bapang & Mangun Dharma',
    '10C. Rangkuman Lengkap Seni Malangan',
    '11. Pengantar Kuis',
    '12–28. Soal Kuis Interaktif (17 Soal Campuran)',
    '29. Hasil Kuis & Penghargaan',
    '30. Penutup & Daftar Pustaka Skripsi'
  ];


  function scaleStage() {
    const vp = document.getElementById('stageViewport');
    const scaler = document.getElementById('stageScaler');
    if (!vp || !scaler) return;
    const vw = vp.clientWidth || window.innerWidth;
    const vh = vp.clientHeight || window.innerHeight;
    let sx = vw / 1280;
    let sy = vh / 720;
    const maxStretch = 1.38;
    if (sx / sy > maxStretch) sx = sy * maxStretch;
    else if (sy / sx > maxStretch) sy = sx * maxStretch;
    scaler.style.transform = `scale(${sx}, ${sy})`;
  }

  // =========================================================================
  // VARIABLE SYNC & UI HELPERS
  // =========================================================================
  function getDisplayName() {
    return state.NamaSiswa.trim() || 'Teman';
  }

  function syncBindings() {
    const name = getDisplayName();
    document.querySelectorAll('[data-bind="NamaSiswa"]').forEach(el => {
      el.textContent = name;
    });
    document.querySelectorAll('[data-bind="SkorKuis"]').forEach(el => {
      el.textContent = state.SkorKuis;
    });

    const visitedCount = [
      state.VisitTopeng,
      state.VisitTari,
      state.VisitBatik,
      state.VisitGamelan
    ].filter(Boolean).length;

    // Update Menu Cards & Topbar 4 Stamps
    const mapVisit = {
      topeng: state.VisitTopeng,
      tari: state.VisitTari,
      batik: state.VisitBatik,
      gamelan: state.VisitGamelan
    };
    Object.keys(mapVisit).forEach(k => {
      const card = document.getElementById(`card-${k}`);
      if (card) {
        card.classList.toggle('is-visited', mapVisit[k]);
      }
    });

    // Update Quiz Lock State on Menu Utama
    const allVisited = visitedCount === 4 || state.teacherUnlock;
    const quizBtn = document.getElementById('btnMenuKuis');
    const quizStatus = document.getElementById('menuQuizHint');
    if (quizBtn) {
      quizBtn.classList.toggle('is-locked', !allVisited);
      quizBtn.classList.toggle('pulse-soft', allVisited);
      quizBtn.innerHTML = allVisited
        ? `${ICO.trophy} MULAI KUIS`
        : `${ICO.lock} KUIS TERKUNCI (${visitedCount}/4)`;
    }
    if (quizStatus) {
      quizStatus.textContent = allVisited
        ? 'Hore! 4 stempel seni sudah terkumpul. Ayo coba Kuisnya sekarang!'
        : `Kumpulkan dulu 4 stempel seni di atas ya (${visitedCount} dari 4 selesai).`;
    }
  }

  function showSlide(target) {
    const index = typeof target === 'string' ? SLIDE_IDS.indexOf(target) : target;
    if (index < 0 || index >= SLIDE_IDS.length) return;

    // Stop active dance or gamelan audio when leaving slides
    stopTariPlayer();
    if (window.GamelanAudio) {
      GamelanAudio.stopBapang();
    }
    stopTariPlayer();
    stopGamelanVideo();
    stopAllDetailTimers();
    clearQuizRevealTimer();

    state.currentSlideIndex = index;
    const targetId = SLIDE_IDS[index];

    const stageEl = document.querySelector('.sl-stage');
    if (stageEl && targetId === 'slide-cover') {
      stageEl.classList.remove('is-cover-opening');
    }

    // Keep tied-back curtains prominent on Cover, Isi Nama, & Penutup; tuck slightly wider on content slides
    const cl = document.querySelector('.curtain-left');
    const cr = document.querySelector('.curtain-right');
    if (cl && cr) {
      const fullCurtain = targetId === 'slide-cover' || targetId === 'slide-nama' || targetId === 'slide-penutup';
      cl.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
      cr.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
      cl.style.transform = fullCurtain ? 'translate3d(0, 0, 0)' : 'translate3d(-48px, 0, 0)';
      cr.style.transform = fullCurtain ? 'translate3d(0, 0, 0)' : 'translate3d(48px, 0, 0)';
    }

    const prevActive = document.querySelector('.sl-slide.is-active');
    const targetEl = document.getElementById(targetId);
    document.querySelectorAll('.sl-slide').forEach(s => {
      if (s !== prevActive) s.classList.remove('is-leaving');
      s.classList.remove('is-active');
    });
    if (prevActive && prevActive !== targetEl) {
      prevActive.classList.add('is-leaving');
      setTimeout(() => prevActive.classList.remove('is-leaving'), 300);
    }
    if (targetEl) {
      targetEl.classList.remove('is-leaving');
      targetEl.classList.add('is-active');
      targetEl.querySelectorAll('.materi-scroll-body').forEach(el => {
        el.scrollTop = 0;
      });
      resetDetailReveal(targetId);
    }

    // Slide-specific Triggers (matching Storyline Triggers)
    if (targetId === 'slide-topeng' || targetId === 'slide-topeng-detail') {
      state.VisitTopeng = true;
    } else if (targetId === 'slide-tari' || targetId === 'slide-tari-detail') {
      state.VisitTari = true;
    } else if (
      targetId === 'slide-batik' ||
      targetId === 'slide-batik-topeng' ||
      targetId === 'slide-batik-tugu' ||
      targetId === 'slide-batik-unsur'
    ) {
      state.VisitBatik = true;
      if (targetId === 'slide-batik') replayBatikCanting();
    } else if (targetId === 'slide-gamelan' || targetId === 'slide-gamelan-detail') {
      state.VisitGamelan = true;
      if (window.GamelanAudio) GamelanAudio.stopBgMusic();
    } else if (
      targetId === 'slide-menu' ||
      targetId === 'slide-tujuan' ||
      targetId === 'slide-konsep-seni' ||
      targetId === 'slide-petunjuk' ||
      targetId === 'slide-rangkuman'
    ) {
      if (window.GamelanAudio && state.MusikLatar) GamelanAudio.startBgMusic();
    } else if (targetId === 'slide-kuis-soal') {
      renderQuizQuestion();
    } else if (targetId === 'slide-hasil') {
      renderResultSlide();
    }

    // Update drawer highlight
    document.querySelectorAll('.drawer-item').forEach((btn, i) => {
      btn.classList.toggle('is-current', i === index);
    });

    syncBindings();
  }

  function openLayer(layerId) {
    const el = document.getElementById(layerId);
    if (el) el.classList.add('is-open');
  }

  function closeLayer(layerId) {
    const el = document.getElementById(layerId);
    if (el) el.classList.remove('is-open');
  }

  function triggerFlashAnim(el) {
    if (!el) return;
    el.classList.remove('is-info-flash');
    void el.offsetWidth;
    el.classList.add('is-info-flash');
  }

  // =========================================================================
  // SLIDE 1–6 INTERACTIONS (COVER, NAMA, GERBANG, MENU)
  // =========================================================================
  function initNavigation() {
    // Cover Start (buka tirai marun ke samping + suara gong lalu masuk Isi Nama)
    let coverBusy = false;
    document.getElementById('btnCoverMulai').addEventListener('click', () => {
      if (coverBusy) return;
      coverBusy = true;
      if (window.GamelanAudio) {
        GamelanAudio.ensureCtx();
        GamelanAudio.playGong();
        if (state.MusikLatar) GamelanAudio.startBgMusic();
      }
      const stageEl = document.querySelector('.sl-stage');
      if (stageEl) stageEl.classList.add('is-cover-opening');
      setTimeout(() => {
        showSlide('slide-nama');
        if (stageEl) stageEl.classList.remove('is-cover-opening');
        coverBusy = false;
      }, 650);
    });

    // Slide 2: Isi Nama
    const inputNama = document.getElementById('inputNamaSiswa');
    const btnNamaLanjut = document.getElementById('btnNamaLanjut');
    btnNamaLanjut.addEventListener('click', () => {
      const val = inputNama.value.trim();
      if (!val) {
        if (window.GamelanAudio) GamelanAudio.playWrong();
        openLayer('layer-nama-kosong');
        return;
      }
      state.NamaSiswa = val;
      if (window.GamelanAudio) GamelanAudio.playKenongClick();
      showSlide('slide-petunjuk');
    });
    inputNama.addEventListener('keydown', e => {
      if (e.key === 'Enter') btnNamaLanjut.click();
    });

    // slide 3 buat ptunjuk
    document.getElementById('btnPetunjukBack').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-nama');
    });
    document.getElementById('btnPetunjukNext').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-tujuan');
    });

    // slide 4, tujuaan
    document.getElementById('btnTujuanBack').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-petunjuk');
    });
    document.getElementById('btnTujuanNext').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-gerbang');
    });

    // slide 5, gerbang
    let gateBusy = false;
    document.getElementById('btnGerbangMasuk').addEventListener('click', () => {
      if (gateBusy) return;
      gateBusy = true;
      const gateWrap = document.getElementById('gateContainer');
      if (window.GamelanAudio) GamelanAudio.playGong();
      if (gateWrap) {
        gateWrap.classList.remove('gate-closed');
        void gateWrap.offsetWidth;
        gateWrap.classList.add('gate-opening');
      }
      setTimeout(() => {
        showSlide('slide-konsep-seni');
        setTimeout(() => {
          if (gateWrap) {
            gateWrap.classList.remove('gate-opening');
            gateWrap.classList.add('gate-closed');
          }
          gateBusy = false;
        }, 420);
      }, 1150);
    });

    // Slide 6: Menu Utama Cards
    document.getElementById('card-topeng').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-topeng');
    });
    document.getElementById('card-tari').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-tari');
    });
    document.getElementById('card-batik').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-batik');
    });
    document.getElementById('card-gamelan').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-gamelan');
    });

    // Menu Utama & Rangkuman -> Kuis
    function tryEnterQuiz() {
      const allVisited =
        (state.VisitTopeng && state.VisitTari && state.VisitBatik && state.VisitGamelan) ||
        state.teacherUnlock;
      if (!allVisited) {
        GamelanAudio.playWrong();
        openLayer('layer-kuis-terkunci');
        return;
      }
      GamelanAudio.playKenongClick();
      showSlide('slide-kuis-intro');
    }

    document.getElementById('btnMenuKuis').addEventListener('click', tryEnterQuiz);
    const btnRangkumanKuis = document.getElementById('btnRangkumanKuis');
    if (btnRangkumanKuis) btnRangkumanKuis.addEventListener('click', tryEnterQuiz);

    // Generic Back to Menu & Next Art Buttons
    document.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => {
        GamelanAudio.playKenongClick();
        const idx = SLIDE_IDS.indexOf(btn.dataset.goto);
        if (idx !== -1) showSlide(idx);
      });
    });

    // Close Layer buttons
    document.querySelectorAll('[data-close-layer]').forEach(btn => {
      btn.addEventListener('click', () => {
        GamelanAudio.playKenongClick();
        closeLayer(btn.dataset.closeLayer);
      });
    });

    // In-stage music control & hidden slide drawer list
    const btnMusic = document.getElementById('btnToggleMusic');
    if (btnMusic) {
      btnMusic.addEventListener('click', () => {
        state.MusikLatar = !state.MusikLatar;
        GamelanAudio.setBgEnabled(state.MusikLatar);
        btnMusic.classList.toggle('is-muted', !state.MusikLatar);
        btnMusic.innerHTML = state.MusikLatar ? `${ICO.soundOn} Musik: Nyala` : `${ICO.soundOff} Musik: Mati`;
      });
    }

    const drawer = document.getElementById('slideDrawer');
    const drawerList = document.getElementById('drawerSlideList');
    if (drawerList) {
      SLIDE_LABELS.forEach((lbl, idx) => {
        const b = document.createElement('button');
        b.className = 'drawer-item';
        b.textContent = lbl;
        b.addEventListener('click', () => {
          GamelanAudio.playKenongClick();
          showSlide(idx);
          if (drawer) drawer.classList.remove('is-open');
        });
        drawerList.appendChild(b);
      });
    }

    // Teacher unlock toggle inside drawer
    const chkUnlock = document.getElementById('chkTeacherUnlock');
    if (chkUnlock) {
      chkUnlock.addEventListener('change', () => {
        state.teacherUnlock = chkUnlock.checked;
        syncBindings();
      });
    }
  }

  // =========================================================================
  // SLIDE 7: TOPENG MALANGAN INTERACTIVE HOTSPOTS
  // =========================================================================
  const TOPENG_INFO = {
    panji: {
      warna: {
        title: 'Warna Hijau — Panji Asmorobangun',
        body: 'Topeng Panji Asmorobangun berwarna hijau cerah. Dalam budaya Topeng Malangan, warna hijau melambangkan kebaikan hati, keteduhan, dan watak yang bijaksana.'
      },
      mata: {
        title: 'Mata Bulir Padi (Gabahan)',
        body: 'Bentuk matanya menyipit panjang seperti bulir padi. Ini menandakan sifat jujur, sabar, lincah, dan berjiwa pemimpin.'
      },
      alis: {
        title: 'Alis Tipis Runcing & Berkumis',
        body: 'Alisnya tipis melengkung runcing dan memiliki kumis halus, menggambarkan ketegasan sekaligus kesantunan seorang ksatria.'
      },
      titik: {
        title: 'Titik Emas di Antara Alis (Urna)',
        body: 'Titik emas di tengah dahi di antara kedua alis menunjukkan garis keturunan yang suci dan luhur.'
      },
      bibir: {
        title: 'Bibir Sedikit Terbuka',
        body: 'Bibirnya tampak sedikit terbuka dengan senyum tenang, menandakan tutur kata yang lembut dan watak yang mulia.'
      }
    },
    sekartaji: {
      warna: {
        title: 'Wajah Putih — Dewi Sekartaji',
        body: 'Dewi Sekartaji berwajah putih bersih yang melambangkan kesucian, kelembutan, ketulusan, dan kebaikan hati.'
      },
      alis: {
        title: 'Alis Sempit dan Runcing',
        body: 'Alisnya sempit dan runcing tertata rapi, mencerminkan keanggunan dan ketenangan sosok perempuan ideal dalam budaya Jawa.'
      },
      hidung: {
        title: 'Hidung Mancung & Raut Tenang',
        body: 'Hidung mancung dengan guratan halus memperlihatkan kejelitaan, keluhuran budi, dan kewibawaan tokoh Dewi Sekartaji.'
      },
      titik: {
        title: 'Titik Emas di Antara Alis',
        body: 'Sama seperti Panji Asmorobangun, Dewi Sekartaji memiliki titik emas di antara kedua alisnya sebagai penanda keturunan yang suci.'
      }
    }
  };

  function initTopengHotspots() {
    const boxPanji = document.getElementById('infoBoxPanji');
    const boxSekar = document.getElementById('infoBoxSekartaji');

    document.querySelectorAll('[data-topeng="panji"]').forEach(el => {
      el.addEventListener('click', () => {
        GamelanAudio.playKenongClick();
        const key = el.dataset.part;
        document.querySelectorAll('[data-topeng="panji"]').forEach(x => x.classList.toggle('is-active', x.dataset.part === key));
        const d = TOPENG_INFO.panji[key];
        boxPanji.innerHTML = `<strong style="color:var(--maroon)">${d.title}:</strong> ${d.body}`;
        triggerFlashAnim(boxPanji);
      });
    });

    document.querySelectorAll('[data-topeng="sekartaji"]').forEach(el => {
      el.addEventListener('click', () => {
        GamelanAudio.playKenongClick();
        const key = el.dataset.part;
        document.querySelectorAll('[data-topeng="sekartaji"]').forEach(x => x.classList.toggle('is-active', x.dataset.part === key));
        const d = TOPENG_INFO.sekartaji[key];
        boxSekar.innerHTML = `<strong style="color:var(--maroon)">${d.title}:</strong> ${d.body}`;
        triggerFlashAnim(boxSekar);
      });
    });
  }

  // =========================================================================
  // SLIDE 8: TARI MALANGAN PLAYER & TABS
  // =========================================================================
  const TARI_DATA = {
    beskalan: {
      title: 'Tari Beskalan Malang',
      img: 'assets/images/tari-beskalan.png',
      yt: 'https://youtu.be/xdbPvVoDcMg?si=ExLPJ5DJbfHdcbb7',
      ytId: 'xdbPvVoDcMg',
      desc: '<strong>Beskalan</strong> berarti <em>awal atau permulaan</em>. Gending Beskalan sering dipakai sebagai pembuka pertunjukan Wayang Topeng Malangan dan menjadi ikon Kota Malang.',
      cues: [
        '00:00 — Pembuka: Penari masuk dengan sikap anggun dan iringan gending Beskalan.',
        '00:25 — Gerak Labas: Gerakan berjalan khas Tari Beskalan Putri dengan selendang (sampur).',
        '00:50 — Tata Rias & Busana: Memakai konde khas di kepala, jamang, dan selendang merah.'
      ]
    },
    bedayan: {
      title: 'Tari Bedayan Malang',
      img: 'assets/images/tari-bedayan.jpg',
      yt: 'https://youtu.be/FmU2B7e0qP8?si=wE7W5-tqVCeurO-g',
      ytId: 'FmU2B7e0qP8',
      desc: '<strong>Tari Bedayan Malang</strong> menggambarkan sikap terbuka serta penghormatan masyarakat Malang kepada tamu. Diiringi gamelan Jawa berirama syahdu.',
      cues: [
        '00:00 — Formasi Teratur: Para penari berbaris rapi dan kompak di atas panggung.',
        '00:30 — Gerak Gemulai: Gerakan tangan dan tubuh yang lemas, halus, serta penuh keanggunan.',
        '00:55 — Iringan Syahdu: Alunan gamelan Jawa menciptakan ikatan rasa tenang dengan penonton.'
      ]
    }
  };

  function getYtEmbedUrl(videoId) {
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  }

  function renderTariTab(tabKey) {
    state.tariTab = tabKey;
    stopTariPlayer();
    state.tariProgress = 0;
    const d = TARI_DATA[tabKey];

    document.getElementById('tabBeskalan').classList.toggle('is-active', tabKey === 'beskalan');
    document.getElementById('tabBedayan').classList.toggle('is-active', tabKey === 'bedayan');
    const tariImg = document.getElementById('tariImg');
    const tariTitle = document.getElementById('tariTitleLabel');
    const tariDesc = document.getElementById('tariDescBox');
    tariImg.src = d.img;
    tariTitle.textContent = d.title;
    tariDesc.innerHTML = d.desc;
    triggerFlashAnim(tariImg);
    triggerFlashAnim(tariTitle);
    triggerFlashAnim(tariDesc);
    document.getElementById('tariCueText').textContent = d.cues[0];
    document.getElementById('tariSlider').value = 0;
    document.getElementById('tariTimeLbl').textContent = '00:00 / 01:00';
    document.getElementById('tariYtLink').href = d.yt;
  }

  function startTariVideo() {
    const d = TARI_DATA[state.tariTab] || TARI_DATA.beskalan;
    const scr = document.getElementById('tariVideoScreen');
    const frame = document.getElementById('tariYtFrame');
    const btn = document.getElementById('btnTariPlayPause');
    const timeLbl = document.getElementById('tariTimeLbl');
    if (window.GamelanAudio) GamelanAudio.stopBgMusic();
    state.tariPlaying = true;
    if (frame) frame.src = getYtEmbedUrl(d.ytId);
    if (scr) {
      scr.classList.add('is-playing', 'has-video');
    }
    if (btn) btn.innerHTML = `${ICO.pause} Tutup Video`;
    if (timeLbl) timeLbl.textContent = 'Video YouTube Aktif';
  }

  function stopTariPlayer() {
    state.tariPlaying = false;
    if (state.tariTimer) {
      clearInterval(state.tariTimer);
      state.tariTimer = null;
    }
    const scr = document.getElementById('tariVideoScreen');
    const frame = document.getElementById('tariYtFrame');
    const btn = document.getElementById('btnTariPlayPause');
    const timeLbl = document.getElementById('tariTimeLbl');
    if (frame && frame.getAttribute('src')) {
      frame.removeAttribute('src');
    }
    if (scr) scr.classList.remove('is-playing', 'has-video');
    if (btn) btn.innerHTML = `${ICO.play} Putar Video`;
    if (timeLbl) timeLbl.textContent = '00:00 / 01:00';
  }

  function updateTariTimelineUI(sec) {
    const d = TARI_DATA[state.tariTab];
    const cueIdx = sec < 25 ? 0 : sec < 50 ? 1 : 2;
    document.getElementById('tariCueText').textContent = d.cues[cueIdx];
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    document.getElementById('tariTimeLbl').textContent = `${mm}:${ss} / 01:00`;
    document.getElementById('tariSlider').value = sec;
  }

  function initTariPlayer() {
    document.getElementById('tabBeskalan').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      renderTariTab('beskalan');
    });
    document.getElementById('tabBedayan').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      renderTariTab('bedayan');
    });

    const btnPlay = document.getElementById('btnTariPlayPause');
    const toggleTariVideo = () => {
      GamelanAudio.ensureCtx();
      if (state.tariPlaying) {
        stopTariPlayer();
        if (state.MusikLatar) GamelanAudio.startBgMusic();
      } else {
        startTariVideo();
      }
    };
    btnPlay.addEventListener('click', toggleTariVideo);
    const btnOverlay = document.getElementById('btnTariOverlayPlay');
    if (btnOverlay) btnOverlay.addEventListener('click', toggleTariVideo);

    document.getElementById('tariSlider').addEventListener('input', e => {
      state.tariProgress = Number(e.target.value);
      updateTariTimelineUI(state.tariProgress);
    });

    document.getElementById('btnInfoBusana').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      openLayer('layer-busana-tari');
    });

    renderTariTab('beskalan');
  }

  // =========================================================================
  // SLIDE 9: BATIK MALANGAN (CANTING REVEAL & ZOOM LAYER)
  // =========================================================================
  function replayBatikCanting() {
    document.querySelectorAll('.batik-img-box img').forEach(img => {
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = 'cantingWipe 1.1s ease both';
    });
    document.querySelectorAll('.canting-pen-anim').forEach(pen => {
      pen.classList.remove('is-drawing');
      void pen.offsetWidth;
      pen.classList.add('is-drawing');
    });
  }

  const BATIK_DEEP_INFO = {
    topeng: {
      tokoh: {
        title: '1. Wajah Tokoh Topeng',
        body: 'Di kain ini ada 6 wajah tokoh Topeng Malangan lho, seperti Panji Asmorobangun dan Dewi Sekartaji! Wajahnya digambar manis dan sederhana agar tampak rapi di kain.'
      },
      teratai: {
        title: '2. Bunga Teratai Mekar',
        body: 'Di antara wajah topeng ada bunga teratai merah muda! Bunganya melambangkan keindahan dan alam Malang yang asri.'
      },
      sulur: {
        title: '3. Sulur Tanaman Rambat',
        body: 'Garis-garis daun hijau melengkung ini seperti jembatan tanaman yang menyambungkan gambar topeng supaya terlihat hidup!'
      },
      isen: {
        title: '4. Hiasan Titik &amp; Garis (Cecek &amp; Sawut)',
        body: 'Coba intip lebih dekat! Di dalam topeng ada titik-titik kecil (<em>cecek</em>) dan garis halus (<em>sawut</em>) supaya batiknya makin cantik.'
      }
    },
    tugu: {
      tugu: {
        title: '1. Tugu Kota Malang',
        body: 'Tugu Malang ditaruh tepat di tengah kain biar langsung jadi pusat perhatian! Ini ikon kebanggaan Kota Malang lho.'
      },
      sayap: {
        title: '2. Sayap Hiasan Kembar',
        body: 'Di kanan dan kiri tugu ada ukiran melengkung yang sama persis biar terlihat megah dan seimbang!'
      },
      latar: {
        title: '3. Pola Kecil di Latar Kain',
        body: 'Latar gelap di sekitar tugu diisi bentuk belah ketupat kecil berulang supaya kain terlihat rapi.'
      },
      teratai: {
        title: '4. Sulur Putih &amp; Teratai',
        body: 'Garis lengkung putih dan bunga teratai krem menyambungkan bagian tengah tugu sampai ke pinggir kain.'
      }
    }
  };

  function initBatikInteractions() {
    // Klik Gambar Batik -> Buka Halaman Baru Penjelasan Lebih Dalam
    const boxTopeng = document.getElementById('batikBoxTopeng');
    const boxTugu = document.getElementById('batikBoxTugu');
    boxTopeng.addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-batik-topeng');
    });
    boxTugu.addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      showSlide('slide-batik-tugu');
    });

    // Hotspots di halaman Bedah Batik Topeng Malangan
    const infoTopeng = document.getElementById('infoBoxBatikTopeng');
    document.querySelectorAll('[data-btopeng]').forEach(el => {
      el.addEventListener('click', () => {
        GamelanAudio.playKenongClick();
        const key = el.dataset.btopeng;
        document.querySelectorAll('[data-btopeng]').forEach(x => x.classList.toggle('is-active', x.dataset.btopeng === key));
        const d = BATIK_DEEP_INFO.topeng[key];
        infoTopeng.innerHTML = `<strong style="color:var(--maroon);">${d.title}:</strong> ${d.body}`;
        triggerFlashAnim(infoTopeng);
      });
    });

    // Hotspots di halaman Bedah Batik Tugu Malang
    const infoTugu = document.getElementById('infoBoxBatikTugu');
    document.querySelectorAll('[data-btugu]').forEach(el => {
      el.addEventListener('click', () => {
        GamelanAudio.playKenongClick();
        const key = el.dataset.btugu;
        document.querySelectorAll('[data-btugu]').forEach(x => x.classList.toggle('is-active', x.dataset.btugu === key));
        const d = BATIK_DEEP_INFO.tugu[key];
        infoTugu.innerHTML = `<strong style="color:var(--maroon);">${d.title}:</strong> ${d.body}`;
        triggerFlashAnim(infoTugu);
      });
    });

    // Toggle Perbesar langsung di halaman Bedah Motif
    const btnZoomDeepTopeng = document.getElementById('btnToggleZoomDeepTopeng');
    const wrapDeepTopeng = document.getElementById('deepWrapTopeng');
    btnZoomDeepTopeng.addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      const zoomed = wrapDeepTopeng.classList.toggle('is-zoomed');
      btnZoomDeepTopeng.textContent = zoomed ? 'Ukuran Normal' : 'Perbesar';
    });

    const btnZoomDeepTugu = document.getElementById('btnToggleZoomDeepTugu');
    const wrapDeepTugu = document.getElementById('deepWrapTugu');
    btnZoomDeepTugu.addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      const zoomed = wrapDeepTugu.classList.toggle('is-zoomed');
      btnZoomDeepTugu.textContent = zoomed ? 'Ukuran Normal' : 'Perbesar';
    });

    document.getElementById('btnZoomBatikTopeng').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      document.getElementById('zoomBatikTitle').textContent = 'Detail Batik Motif Topeng Malangan';
      document.getElementById('zoomBatikImg').src = 'assets/images/batik-topeng.jpg';
      document.getElementById('zoomBatikNote').textContent =
        'Karya Wiwik Niarti (2012) di Rumah Batik Blimbing. Amati wajah topeng Panji, Sekartaji, Bapang, bunga teratai, tanaman rambat, serta isen-isen cecek dan sawut!';
      openLayer('layer-zoom-batik');
    });

    document.getElementById('btnZoomBatikTugu').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      document.getElementById('zoomBatikTitle').textContent = 'Detail Batik Motif Tugu Malang';
      document.getElementById('zoomBatikImg').src = 'assets/images/batik-tugu.jpg';
      document.getElementById('zoomBatikNote').textContent =
        'Motif ini mengangkat ikon Tugu Kota Malang dengan susunan pola berulang, garis tegas, serta isian kecil (isen-isen) yang rapi di sekelilingnya.';
      openLayer('layer-zoom-batik');
    });

    document.getElementById('btnBatikSulur').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      openLayer('layer-batik-sulur');
    });
    document.getElementById('btnBatikIsen').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      openLayer('layer-batik-isen');
    });
  }

  // =========================================================================
  // SLIDE 10: MUSIK TRADISIONAL — IRINGAN GAMELAN & GENDING BAPANG MALANG
  // =========================================================================
  const INST_NOTES = {
    saron: 'Saron: Bilah logam perunggu yang dipukul pakai tabuh kayu, suaranya nyaring sebagai lagu utama!',
    demung: 'Demung: Mirip saron tapi lebih besar, suaranya rendah dan mantap mengisi nada dasar.',
    kendang: 'Kendang: Gendang kulit yang ditepuk tangan untuk memimpin irama cepat atau lambat.',
    kenong: 'Kenong: Pencon perunggu besar di atas kayu yang menandai batas kalimat lagu gending.',
    kempul: 'Kempul: Gong gantung ukuran sedang yang memberi tekanan irama dalam putaran gending.'
  };

  const GAMELAN_DATA = {
    iringan: {
      img: 'assets/images/gending-topeng.jpg',
      alt: 'Iringan Gamelan Topeng Malangan',
      badge: '1. Iringan Gamelan Topeng Malangan',
      isBanner: true,
      title: '1. Iringan Gamelan Topeng',
      chip: 'Iringan Drama Tari',
      desc: 'Di Malang, pertunjukan drama tari <strong>Topeng Malangan</strong> selalu ditemani alunan <strong>gamelan dan gending Jawa</strong>! Bunyi gamelan membantu menghidupkan suasana panggung dan menunjukkan sifat tiap tokoh.',
      ytUrl: 'https://youtu.be/mR8UCQN1uJs?si=2JJ0Uq8LXBEQlAzH',
      ytId: 'mR8UCQN1uJs',
      ytLabel: 'Buka YouTube'
    },
    bapang: {
      img: 'assets/images/gamelan-sanggar.jpg',
      alt: 'Gending Bapang Malang di Sanggar Seni',
      badge: '2. Gending Bapang Malang (Padepokan Mangun Dharma)',
      isBanner: false,
      title: '2. Gending Bapang Malang',
      chip: 'Tempo ~68 BPM',
      desc: '<strong>Gending Bapang Malang</strong> dimainkan khusus untuk mengiringi tokoh <strong>Bapang</strong> yang gagah, kuat, tegas, dan bersemangat! Versi <em>Padepokan Mangun Dharma Tumpang</em> punya tempo ~68 ketukan/menit dengan bunyi gong yang berulang.',
      ytUrl: 'https://youtu.be/DloD34zyNCo?si=g5obkS-+XfePaGcWD',
      ytId: 'DloD34zyNCo',
      ytLabel: 'Buka YouTube'
    }
  };

  let gamelanTabKey = 'iringan';
  let gamelanVideoPlaying = false;

  function stopGamelanVideo() {
    gamelanVideoPlaying = false;
    const card = document.getElementById('gamelanPhotoCard');
    const frame = document.getElementById('gamelanYtFrame');
    const watchText = document.getElementById('btnGamelanWatchText');
    if (frame && frame.getAttribute('src')) {
      frame.removeAttribute('src');
    }
    if (card) card.classList.remove('has-video');
    if (watchText) watchText.textContent = 'Putar Video Disini';
  }

  function initGamelanInteractions() {
    const tabIringan = document.getElementById('tabIringanGamelan');
    const tabBapang = document.getElementById('tabGendingBapang');
    const photoCard = document.getElementById('gamelanPhotoCard');
    const heroImg = document.getElementById('gamelanHeroImg');
    const heroBadge = document.getElementById('gamelanHeroBadge');
    const titleEl = document.getElementById('gamelanTabTitle');
    const chipEl = document.getElementById('gamelanTempoChip');
    const descEl = document.getElementById('gamelanTabDesc');
    const ytLink = document.getElementById('gamelanYtLink');
    const ytText = document.getElementById('gamelanYtText');
    const diff1 = document.getElementById('gemDiff1');
    const diff2 = document.getElementById('gemDiff2');
    const btnOverlay = document.getElementById('btnGamelanOverlayPlay');
    const btnWatchHere = document.getElementById('btnGamelanWatchHere');
    const watchText = document.getElementById('btnGamelanWatchText');
    const ytFrame = document.getElementById('gamelanYtFrame');
    const btnBapang = document.getElementById('btnPlayBapang');
    const bapangPanel = document.getElementById('gamelanStoryCard');
    const bapangSlider = document.getElementById('bapangSlider');
    const bapangStatus = document.getElementById('bapangStatusLbl');
    const waveBars = document.querySelectorAll('.wave-bar');

    function updateWaves(active) {
      if (bapangPanel) bapangPanel.classList.toggle('is-playing-bapang', active);
      waveBars.forEach((bar, i) => {
        bar.style.height = active
          ? (8 + Math.floor(Math.random() * 18)) + 'px'
          : (8 + (i % 3) * 4) + 'px';
      });
    }

    function stopBapangUI(statusMsg) {
      if (window.GamelanAudio && GamelanAudio.bapangPlaying) {
        GamelanAudio.stopBapang();
      }
      if (btnBapang) btnBapang.innerHTML = `${ICO.play} Putar Gending Bapang`;
      if (bapangStatus && statusMsg) bapangStatus.textContent = statusMsg;
      updateWaves(false);
    }

    function toggleGamelanVideo() {
      if (gamelanVideoPlaying) {
        stopGamelanVideo();
        return;
      }
      const d = GAMELAN_DATA[gamelanTabKey] || GAMELAN_DATA.iringan;
      stopBapangUI('Audio sintetis dijeda saat video YouTube diputar');
      if (window.GamelanAudio) GamelanAudio.stopBgMusic();
      if (ytFrame) ytFrame.src = getYtEmbedUrl(d.ytId);
      if (photoCard) photoCard.classList.add('has-video');
      if (watchText) watchText.textContent = 'Tutup Video';
      gamelanVideoPlaying = true;
    }

    function renderGamelanTab(key) {
      gamelanTabKey = key === 'bapang' ? 'bapang' : 'iringan';
      stopGamelanVideo();
      const d = GAMELAN_DATA[gamelanTabKey];
      tabIringan.classList.toggle('is-active', gamelanTabKey === 'iringan');
      tabBapang.classList.toggle('is-active', gamelanTabKey === 'bapang');
      photoCard.classList.toggle('is-banner', !!d.isBanner);
      heroImg.src = d.img;
      heroImg.alt = d.alt;
      heroBadge.textContent = d.badge;
      titleEl.textContent = d.title;
      chipEl.textContent = d.chip;
      descEl.innerHTML = d.desc;
      ytLink.href = d.ytUrl;
      ytText.textContent = d.ytLabel;
      diff1.classList.toggle('is-active-diff', gamelanTabKey === 'iringan');
      diff2.classList.toggle('is-active-diff', gamelanTabKey === 'bapang');
      triggerFlashAnim(photoCard);
      triggerFlashAnim(descEl);
    }

    tabIringan.addEventListener('click', () => {
      GamelanAudio.ensureCtx();
      GamelanAudio.playKenongClick();
      renderGamelanTab('iringan');
    });

    tabBapang.addEventListener('click', () => {
      GamelanAudio.ensureCtx();
      GamelanAudio.playKenongClick();
      renderGamelanTab('bapang');
    });

    if (btnOverlay) btnOverlay.addEventListener('click', toggleGamelanVideo);
    if (btnWatchHere) btnWatchHere.addEventListener('click', toggleGamelanVideo);

    const noteEl = document.getElementById('gamelanInstNote');
    document.querySelectorAll('.inst-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        stopGamelanVideo();
        const inst = btn.dataset.inst;
        GamelanAudio.ensureCtx();
        GamelanAudio.playInstrument(inst);
        btn.classList.remove('is-ringing');
        void btn.offsetWidth;
        btn.classList.add('is-ringing');
        noteEl.textContent = INST_NOTES[inst];
        triggerFlashAnim(noteEl);
      });
    });

    btnBapang.addEventListener('click', () => {
      GamelanAudio.ensureCtx();
      if (GamelanAudio.bapangPlaying) {
        stopBapangUI('Dijeda');
      } else {
        stopGamelanVideo();
        btnBapang.innerHTML = `${ICO.pause} Jeda Gending`;
        bapangStatus.textContent = 'Memutar (~68 ketukan/menit, putaran gong berulang)';
        GamelanAudio.startBapang(
          (beat, total) => {
            bapangSlider.value = Math.round((beat / total) * 100);
            updateWaves(true);
          },
          () => {
            btnBapang.innerHTML = `${ICO.play} Putar Gending Bapang`;
            bapangStatus.textContent = 'Selesai 1 Putaran Penuh';
            bapangSlider.value = 0;
            updateWaves(false);
          }
        );
      }
    });
  }

  // =========================================================================
  // SLIDE 11–28: KUIS INTERAKTIF CAMPURAN (17 SOAL) + HASIL
  // =========================================================================
  function buildQuizIllusCard(illus) {
    const card = document.createElement('div');
    card.className = 'quiz-illus-card';
    if (illus.svgKey && QUIZ_SVG_ART[illus.svgKey]) {
      card.innerHTML = QUIZ_SVG_ART[illus.svgKey];
    } else if (illus.image) {
      const img = document.createElement('img');
      img.src = illus.image;
      img.alt = illus.caption || 'Ilustrasi Soal';
      img.className = illus.fit === 'contain' ? 'quiz-illus-img is-contain' : 'quiz-illus-img';
      card.appendChild(img);
    }
    if (illus.caption) {
      const cap = document.createElement('div');
      cap.className = 'quiz-illus-caption';
      cap.textContent = illus.caption;
      card.appendChild(cap);
    }
    return card;
  }

  function startQuiz() {
    state.SkorKuis = 0;
    state.quizIndex = 0;
    state.quizAnswers = [];
    state.quizChecked = false;
    showSlide('slide-kuis-soal');
  }

  const QUIZ_FEEDBACK_DELAY_MS = 820;
  let quizRevealTimer = null;
  let selectedSingle = null;
  let selectedMulti = new Set();
  let selectedHotspot = null;
  let matchState = { pickedLeft: null, pairs: {} }; // leftIndex -> rightText

  function clearQuizRevealTimer() {
    if (quizRevealTimer) {
      clearTimeout(quizRevealTimer);
      quizRevealTimer = null;
    }
  }

  function spawnQuizBurst(anchorEl) {
    if (!anchorEl || typeof anchorEl.getBoundingClientRect !== 'function') return;
    const r = anchorEl.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const colors = ['#FFD447', '#2FD474', '#52A5CE', '#FF7597', '#FFFDF5'];
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('span');
      dot.className = 'quiz-burst-dot';
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() * 0.25);
      const dist = 36 + Math.random() * 38;
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--tx', Math.round(Math.cos(angle) * dist) + 'px');
      dot.style.setProperty('--ty', Math.round(Math.sin(angle) * dist) + 'px');
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 700);
    }
  }

  function renderQuizQuestion() {
    clearQuizRevealTimer();
    const q = QUIZ_QUESTIONS[state.quizIndex];
    state.quizChecked = false;
    selectedSingle = null;
    selectedMulti = new Set();
    selectedHotspot = null;
    matchState = { pickedLeft: null, pairs: {} };

    document.getElementById('quizCounterBadge').textContent =
      `Soal ${state.quizIndex + 1} dari ${QUIZ_QUESTIONS.length}`;
    document.getElementById('quizBranchBadge').textContent = q.branch;
    const progressFill = document.getElementById('quizProgressFill');
    if (progressFill) {
      progressFill.style.width = Math.round(((state.quizIndex + 1) / QUIZ_QUESTIONS.length) * 100) + '%';
    }
    const promptEl = document.getElementById('quizPromptText');
    promptEl.textContent = q.prompt;
    const promptBanner = promptEl.closest('.quiz-prompt-banner');
    if (promptBanner) {
      promptBanner.classList.remove('is-q-anim');
      void promptBanner.offsetWidth;
      promptBanner.classList.add('is-q-anim');
    }

    const audioHintBox = document.getElementById('quizAudioHintBox');
    audioHintBox.style.display = q.hasAudioHint ? 'flex' : 'none';

    const area = document.getElementById('quizInteractiveArea');
    area.innerHTML = '';
    area._quizRefs = null;

    const bottomHint = document.getElementById('quizBottomHint');
    if (bottomHint) bottomHint.classList.remove('is-hint-correct', 'is-hint-wrong');
    function setBottomHint(msg) {
      if (bottomHint && msg) bottomHint.textContent = msg;
    }
    if (q.type === 'mr') {
      setBottomHint(`Pilih ${q.answers.length} jawaban yang tepat (0/${q.answers.length} terpilih)`);
    } else if (q.type === 'hotspot') {
      setBottomHint('Klik langsung bagian titik emas di atas untuk langsung melihat hasilnya!');
    } else if (q.type === 'match') {
      setBottomHint(`Pasangkan semua ${q.pairs.length} pasangan untuk langsung melihat hasilnya!`);
    } else {
      setBottomHint('Klik jawabanmu untuk langsung melihat benar atau salahnya!');
    }

    // Helper: bungkus pilihan dengan kartu ilustrasi jika soal memilikinya
    function attachWithIllustration(contentEl) {
      if (q.illustration) {
        const split = document.createElement('div');
        split.className = 'quiz-split-with-art';
        split.appendChild(buildQuizIllusCard(q.illustration));
        const rightWrap = document.createElement('div');
        rightWrap.className = 'quiz-right-col';
        rightWrap.appendChild(contentEl);
        split.appendChild(rightWrap);
        area.appendChild(split);
      } else {
        area.appendChild(contentEl);
      }
    }

    if (q.type === 'mc') {
      const grid = document.createElement('div');
      grid.className = q.illustration ? 'quiz-options-grid is-compact' : 'quiz-options-grid';
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((opt, i) => {
        const b = document.createElement('button');
        b.className = 'quiz-opt';
        b.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
        b.addEventListener('click', () => {
          if (state.quizChecked) return;
          selectedSingle = i;
          grid.classList.add('has-choice');
          grid.querySelectorAll('.quiz-opt').forEach((x, idx) => x.classList.toggle('is-selected', idx === i));
          checkCurrentQuizAnswer();
        });
        grid.appendChild(b);
      });
      attachWithIllustration(grid);
    } else if (q.type === 'tf') {
      const grid = document.createElement('div');
      grid.className = q.illustration ? 'quiz-options-grid is-compact' : 'quiz-options-grid';
      [
        { val: true, label: 'BENAR', badge: 'B', cls: 'is-tf-true' },
        { val: false, label: 'SALAH', badge: 'S', cls: 'is-tf-false' }
      ].forEach(item => {
        const b = document.createElement('button');
        b.className = `quiz-opt ${item.cls}`;
        b.style.justifyContent = 'center';
        b.style.fontSize = '26px';
        b.innerHTML = `<span class="opt-letter">${item.badge}</span><span>${item.label}</span>`;
        b.addEventListener('click', () => {
          if (state.quizChecked) return;
          selectedSingle = item.val;
          grid.classList.add('has-choice');
          grid.querySelectorAll('.quiz-opt').forEach(x => x.classList.remove('is-selected'));
          b.classList.add('is-selected');
          checkCurrentQuizAnswer();
        });
        grid.appendChild(b);
      });
      attachWithIllustration(grid);
    } else if (q.type === 'mr') {
      const wrap = document.createElement('div');
      const hint = document.createElement('p');
      hint.style.cssText = 'margin:0 0 10px; font-weight:800; color:var(--maroon); font-size:16.5px;';
      hint.textContent = `Petunjuk: Klik ${q.answers.length} jawaban yang tepat (otomatis diperiksa saat ${q.answers.length} terpilih)!`;
      wrap.appendChild(hint);

      const grid = document.createElement('div');
      grid.className = q.illustration ? 'quiz-options-grid is-compact' : 'quiz-options-grid';
      q.options.forEach((opt, i) => {
        const b = document.createElement('button');
        b.className = 'quiz-opt';
        b.innerHTML = `<span class="opt-letter"></span><span>${opt}</span>`;
        b.addEventListener('click', () => {
          if (state.quizChecked) return;
          if (selectedMulti.has(i)) {
            GamelanAudio.playKenongClick();
            selectedMulti.delete(i);
            b.classList.remove('is-selected');
            b.querySelector('.opt-letter').innerHTML = '';
          } else {
            selectedMulti.add(i);
            b.classList.add('is-selected');
            b.querySelector('.opt-letter').innerHTML = ICO.check;
            if (selectedMulti.size < q.answers.length) {
              GamelanAudio.playKenongClick();
            }
          }
          grid.classList.toggle('has-choice', selectedMulti.size > 0);
          setBottomHint(`Terpilih ${selectedMulti.size} dari ${q.answers.length} jawaban`);
          if (selectedMulti.size >= q.answers.length) {
            checkCurrentQuizAnswer();
          }
        });
        grid.appendChild(b);
      });
      wrap.appendChild(grid);
      attachWithIllustration(wrap);
    } else if (q.type === 'hotspot') {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex; align-items:center; gap:28px; justify-content:center; width:100%;';
      const imgBox = document.createElement('div');
      imgBox.style.cssText = 'position:relative; width:390px; height:336px; border:4px solid var(--gold); border-radius:20px; overflow:hidden; cursor:crosshair; background:#F4E7CC; box-shadow:0 8px 20px rgba(74,37,17,0.18); animation:quizIllusPop 0.48s cubic-bezier(0.34,1.56,0.64,1) both;';
      const img = document.createElement('img');
      img.src = q.image;
      img.style.cssText = 'width:100%; height:100%; object-fit:cover; display:block;';
      const marker = document.createElement('div');
      marker.className = 'quiz-hotspot-marker';
      marker.style.cssText = 'position:absolute; width:32px; height:32px; border-radius:50%; background:var(--gold-bright); border:3.5px solid var(--maroon); transform:translate(-50%,-50%); display:none; pointer-events:none;';
      imgBox.appendChild(img);
      imgBox.appendChild(marker);

      const status = document.createElement('div');
      status.className = 'paper-card quiz-hotspot-status';
      status.textContent = 'Klik langsung bagian titik emas pada gambar topeng Dewi Sekartaji di sebelah kiri!';

      imgBox.addEventListener('click', e => {
        if (state.quizChecked) return;
        const rect = imgBox.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        selectedHotspot = { x, y };
        marker.style.left = x + '%';
        marker.style.top = y + '%';
        marker.style.display = 'block';
        status.innerHTML = 'Titik pilihanmu sudah ditandai!';
        setBottomHint('Memeriksa titik pilihanmu...');
        checkCurrentQuizAnswer();
      });

      wrap.appendChild(imgBox);
      wrap.appendChild(status);
      area.appendChild(wrap);
      area._quizRefs = { type: 'hotspot', imgBox, marker, status };
    } else if (q.type === 'match') {
      const hint = document.createElement('p');
      hint.style.cssText = 'margin:0 0 12px; font-weight:800; color:var(--maroon); font-size:17px; text-align:center;';
      hint.textContent = 'Cara menjawab: Klik satu istilah di kiri, lalu klik pasangannya di kanan untuk menyambungkan garis!';
      area.appendChild(hint);

      const container = document.createElement('div');
      container.className = 'match-container';

      const svgNS = 'http://www.w3.org/2000/svg';
      const linesSvg = document.createElementNS(svgNS, 'svg');
      linesSvg.setAttribute('class', 'match-lines-svg');
      container.appendChild(linesSvg);

      const leftCol = document.createElement('div');
      leftCol.className = 'match-col';
      const rightCol = document.createElement('div');
      rightCol.className = 'match-col';

      const PAIR_COLORS = ['#9C2230', '#2FA35B', '#2B719C', '#D97904'];
      let lastAnimatedLeftIdx = null;
      let hoveredRightBtn = null;

      // Fixed shuffled order for kids
      const shuffledRight = [
        q.pairs[2].right,
        q.pairs[0].right,
        q.pairs[3].right,
        q.pairs[1].right
      ];

      function getAnchorPoint(anchorEl) {
        const w = container.offsetWidth || 1;
        const h = container.offsetHeight || 1;
        const cRect = container.getBoundingClientRect();
        const aRect = anchorEl.getBoundingClientRect();
        const sx = cRect.width ? w / cRect.width : 1;
        const sy = cRect.height ? h / cRect.height : 1;
        return {
          x: (aRect.left + aRect.width / 2 - cRect.left) * sx,
          y: (aRect.top + aRect.height / 2 - cRect.top) * sy
        };
      }

      function makeCurvePath(p1, p2) {
        const dx = Math.max(42, Math.abs(p2.x - p1.x) * 0.52);
        return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${(p1.x + dx).toFixed(1)} ${p1.y.toFixed(1)}, ${(p2.x - dx).toFixed(1)} ${p2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }

      function drawMatchLines(animateIdx) {
        const w = container.offsetWidth || 960;
        const h = container.offsetHeight || 260;
        linesSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        linesSvg.innerHTML = '';

        const leftBtns = leftCol.querySelectorAll('.match-item');
        const rightBtns = Array.from(rightCol.querySelectorAll('.match-item'));

        Object.entries(matchState.pairs).forEach(([idxStr, rightVal]) => {
          const idx = Number(idxStr);
          const lBtn = leftBtns[idx];
          const rBtn = rightBtns.find(b => b.dataset.val === rightVal);
          if (!lBtn || !rBtn) return;

          const lAnchor = lBtn.querySelector('.match-anchor');
          const rAnchor = rBtn.querySelector('.match-anchor');
          if (!lAnchor || !rAnchor) return;

          const p1 = getAnchorPoint(lAnchor);
          const p2 = getAnchorPoint(rAnchor);
          const dStr = makeCurvePath(p1, p2);
          const color = PAIR_COLORS[idx % PAIR_COLORS.length];

          const glowPath = document.createElementNS(svgNS, 'path');
          glowPath.setAttribute('d', dStr);
          glowPath.setAttribute('fill', 'none');
          glowPath.setAttribute('stroke', color);
          glowPath.setAttribute('stroke-width', '10');
          glowPath.setAttribute('stroke-linecap', 'round');
          glowPath.setAttribute('opacity', '0.18');
          linesSvg.appendChild(glowPath);

          const mainPath = document.createElementNS(svgNS, 'path');
          mainPath.setAttribute('d', dStr);
          mainPath.setAttribute('stroke', color);
          mainPath.setAttribute('stroke-width', '4.5');
          mainPath.setAttribute('class', 'match-line-path');
          linesSvg.appendChild(mainPath);

          if (animateIdx === idx && typeof mainPath.getTotalLength === 'function') {
            const totalLen = Math.max(80, Math.round(mainPath.getTotalLength() || 220));
            mainPath.style.strokeDasharray = String(totalLen);
            mainPath.style.strokeDashoffset = String(totalLen);
            void mainPath.getBoundingClientRect();
            mainPath.classList.add('is-drawing');
          }

          // Lencana nomor pasangan di titik tengah garis
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2;
          const badge = document.createElementNS(svgNS, 'circle');
          badge.setAttribute('cx', midX.toFixed(1));
          badge.setAttribute('cy', midY.toFixed(1));
          badge.setAttribute('r', '11');
          badge.setAttribute('fill', color);
          badge.setAttribute('stroke', '#FFFFFF');
          badge.setAttribute('stroke-width', '2.5');
          linesSvg.appendChild(badge);

          const numTxt = document.createElementNS(svgNS, 'text');
          numTxt.setAttribute('x', midX.toFixed(1));
          numTxt.setAttribute('y', (midY + 4).toFixed(1));
          numTxt.setAttribute('text-anchor', 'middle');
          numTxt.setAttribute('fill', '#FFFFFF');
          numTxt.setAttribute('font-family', 'Fredoka, Nunito, sans-serif');
          numTxt.setAttribute('font-size', '12');
          numTxt.setAttribute('font-weight', '700');
          numTxt.textContent = String(idx + 1);
          linesSvg.appendChild(numTxt);
        });

        // Garis putus-putus pratinjau saat memilih istilah kiri & mengarahkan ke kanan
        if (matchState.pickedLeft !== null && hoveredRightBtn) {
          const lBtn = leftBtns[matchState.pickedLeft];
          const lAnchor = lBtn?.querySelector('.match-anchor');
          const rAnchor = hoveredRightBtn.querySelector('.match-anchor');
          if (lAnchor && rAnchor) {
            const p1 = getAnchorPoint(lAnchor);
            const p2 = getAnchorPoint(rAnchor);
            const prevPath = document.createElementNS(svgNS, 'path');
            prevPath.setAttribute('d', makeCurvePath(p1, p2));
            prevPath.setAttribute('stroke', PAIR_COLORS[matchState.pickedLeft % PAIR_COLORS.length]);
            prevPath.setAttribute('class', 'match-line-preview');
            linesSvg.appendChild(prevPath);
          }
        }
      }

      function refreshMatchUI() {
        const rightOwnerByVal = {};
        Object.entries(matchState.pairs).forEach(([idxStr, val]) => {
          rightOwnerByVal[val] = Number(idxStr);
        });

        leftCol.querySelectorAll('.match-item').forEach((el, idx) => {
          const paired = matchState.pairs[idx] !== undefined;
          const color = PAIR_COLORS[idx % PAIR_COLORS.length];
          el.classList.toggle('is-picked', matchState.pickedLeft === idx);
          el.classList.toggle('is-paired', paired);
          el.style.setProperty('--pair-color', color);
          const tag = el.querySelector('.pair-badge');
          tag.textContent = paired ? `Pasangan ${idx + 1}` : (matchState.pickedLeft === idx ? 'Aktif' : 'Pilih');
        });

        rightCol.querySelectorAll('.match-item').forEach(el => {
          const ownerIdx = rightOwnerByVal[el.dataset.val];
          const isPaired = ownerIdx !== undefined;
          el.classList.toggle('is-paired', isPaired);
          if (isPaired) {
            el.style.setProperty('--pair-color', PAIR_COLORS[ownerIdx % PAIR_COLORS.length]);
          } else {
            el.style.removeProperty('--pair-color');
          }
        });

        requestAnimationFrame(() => drawMatchLines(lastAnimatedLeftIdx));
      }

      q.pairs.forEach((p, idx) => {
        const b = document.createElement('button');
        b.className = 'match-item';
        b.type = 'button';
        b.innerHTML = `<span>${idx + 1}. ${p.left}</span><small class="pair-badge">Pilih</small><span class="match-anchor is-right-edge" aria-hidden="true"></span>`;
        b.addEventListener('click', () => {
          GamelanAudio.playKenongClick();
          matchState.pickedLeft = idx;
          lastAnimatedLeftIdx = null;
          refreshMatchUI();
        });
        leftCol.appendChild(b);
      });

      shuffledRight.forEach(txt => {
        const b = document.createElement('button');
        b.className = 'match-item';
        b.type = 'button';
        b.dataset.val = txt;
        b.innerHTML = `<span class="match-anchor is-left-edge" aria-hidden="true"></span><span>${txt}</span>`;
        b.addEventListener('mouseenter', () => {
          hoveredRightBtn = b;
          if (matchState.pickedLeft !== null) drawMatchLines(null);
        });
        b.addEventListener('mouseleave', () => {
          if (hoveredRightBtn === b) hoveredRightBtn = null;
          if (matchState.pickedLeft !== null) drawMatchLines(null);
        });
        b.addEventListener('click', () => {
          if (state.quizChecked || matchState.pickedLeft === null) return;
          // Satu item kanan hanya terhubung ke satu item kiri (lepas pasangan lama bila ada)
          Object.keys(matchState.pairs).forEach(k => {
            if (matchState.pairs[k] === txt) delete matchState.pairs[k];
          });
          lastAnimatedLeftIdx = matchState.pickedLeft;
          matchState.pairs[matchState.pickedLeft] = txt;
          matchState.pickedLeft = null;
          hoveredRightBtn = null;
          refreshMatchUI();
          const donePairs = Object.keys(matchState.pairs).length;
          setBottomHint(`${donePairs} dari ${q.pairs.length} pasangan tersambung`);
          if (donePairs < q.pairs.length) {
            GamelanAudio.playKenongClick();
          } else {
            checkCurrentQuizAnswer();
          }
        });
        rightCol.appendChild(b);
      });

      container.appendChild(leftCol);
      container.appendChild(rightCol);
      area.appendChild(container);
      area._quizRefs = { type: 'match', leftCol, rightCol };
    }
  }

  function applyQuizStage1Visuals(q, isCorrect) {
    const area = document.getElementById('quizInteractiveArea');
    const bottomHint = document.getElementById('quizBottomHint');
    if (bottomHint) {
      bottomHint.classList.remove('is-hint-correct', 'is-hint-wrong');
      bottomHint.classList.add(isCorrect ? 'is-hint-correct' : 'is-hint-wrong');
      bottomHint.textContent = isCorrect
        ? `Hebat, ${getDisplayName()}! Jawabanmu Benar!`
        : 'Belum tepat, perhatikan jawaban yang menyala hijau ya!';
    }

    if (q.type === 'mc' || q.type === 'tf' || q.type === 'mr') {
      const grid = area.querySelector('.quiz-options-grid');
      if (!grid) return;
      grid.classList.add('is-evaluated');
      const opts = Array.from(grid.querySelectorAll('.quiz-opt'));
      const correctSet = new Set(
        q.type === 'mc' ? [q.answer] : (q.type === 'tf' ? [q.answer ? 0 : 1] : q.answers)
      );
      const chosenSet = new Set(
        q.type === 'mc' ? [selectedSingle] : (q.type === 'tf' ? [selectedSingle ? 0 : 1] : Array.from(selectedMulti))
      );

      opts.forEach((btn, idx) => {
        const isTrueOpt = correctSet.has(idx);
        const isChosen = chosenSet.has(idx);
        const badge = btn.querySelector('.opt-letter');
        if (isTrueOpt) {
          btn.classList.add('is-answer-correct');
          if (badge) badge.innerHTML = ICO.check;
          if (isCorrect && isChosen) spawnQuizBurst(btn);
        } else if (isChosen) {
          btn.classList.add('is-answer-wrong');
          if (badge) badge.textContent = 'X';
        } else {
          btn.classList.add('is-dimmed');
        }
      });
    } else if (q.type === 'hotspot' && area._quizRefs && area._quizRefs.type === 'hotspot') {
      const { imgBox, marker, status } = area._quizRefs;
      marker.classList.add(isCorrect ? 'is-hotspot-correct' : 'is-hotspot-wrong');
      if (isCorrect) {
        status.innerHTML = '<strong style="color:#159A4B;">Tepat sekali!</strong> Kamu berhasil menemukan titik emas dahi Dewi Sekartaji!';
        spawnQuizBurst(marker);
      } else {
        const trueRing = document.createElement('div');
        trueRing.className = 'quiz-hotspot-true-ring';
        trueRing.style.left = q.target.x + '%';
        trueRing.style.top = q.target.y + '%';
        imgBox.appendChild(trueRing);
        status.innerHTML = '<strong style="color:#D42842;">Belum tepat!</strong> Lihat lingkaran hijau di antara kedua alis.';
      }
    } else if (q.type === 'match' && area._quizRefs && area._quizRefs.type === 'match') {
      const { leftCol, rightCol } = area._quizRefs;
      const leftBtns = Array.from(leftCol.querySelectorAll('.match-item'));
      const rightBtns = Array.from(rightCol.querySelectorAll('.match-item'));
      q.pairs.forEach((p, idx) => {
        const chosenRight = matchState.pairs[idx];
        const ok = chosenRight === p.right;
        if (leftBtns[idx]) leftBtns[idx].classList.add(ok ? 'is-match-correct' : 'is-match-wrong');
        const rBtn = rightBtns.find(rb => rb.dataset.val === chosenRight);
        if (rBtn) rBtn.classList.add(ok ? 'is-match-correct' : 'is-match-wrong');
      });
      if (isCorrect) spawnQuizBurst(area);
    }
  }

  function checkCurrentQuizAnswer() {
    if (state.quizChecked) return;
    const q = QUIZ_QUESTIONS[state.quizIndex];
    let isCorrect = false;
    let userLabel = '';
    let correctLabel = '';

    if (q.type === 'mc') {
      if (selectedSingle === null) {
        openLayer('layer-pilih-dulu');
        return;
      }
      isCorrect = selectedSingle === q.answer;
      userLabel = q.options[selectedSingle];
      correctLabel = q.options[q.answer];
    } else if (q.type === 'tf') {
      if (selectedSingle === null) {
        openLayer('layer-pilih-dulu');
        return;
      }
      isCorrect = selectedSingle === q.answer;
      userLabel = selectedSingle ? 'Benar' : 'Salah';
      correctLabel = q.answer ? 'Benar' : 'Salah';
    } else if (q.type === 'mr') {
      if (selectedMulti.size === 0) {
        openLayer('layer-pilih-dulu');
        return;
      }
      const chosen = Array.from(selectedMulti).sort();
      const target = [...q.answers].sort();
      isCorrect = chosen.length === target.length && chosen.every((v, idx) => v === target[idx]);
      userLabel = chosen.map(i => q.options[i]).join(', ');
      correctLabel = target.map(i => q.options[i]).join(', ');
    } else if (q.type === 'hotspot') {
      if (!selectedHotspot) {
        openLayer('layer-pilih-dulu');
        return;
      }
      const dx = selectedHotspot.x - q.target.x;
      const dy = selectedHotspot.y - q.target.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      isCorrect = dist <= q.target.radius;
      userLabel = isCorrect ? 'Tepat di titik emas dahi' : 'Di luar area titik emas';
      correctLabel = 'Titik emas di antara kedua alis';
    } else if (q.type === 'match') {
      if (Object.keys(matchState.pairs).length < q.pairs.length) {
        openLayer('layer-pilih-dulu');
        return;
      }
      isCorrect = q.pairs.every((p, idx) => matchState.pairs[idx] === p.right);
      userLabel = isCorrect ? 'Semua pasangan tepat' : 'Ada pasangan yang tertukar';
      correctLabel = q.pairs.map(p => `${p.left} = ${p.right}`).join(' | ');
    }

    state.quizChecked = true;
    state.quizAnswers[state.quizIndex] = {
      prompt: q.prompt,
      correct: isCorrect,
      userLabel,
      correctLabel,
      explanation: q.explanation
    };

    const correctCountNow = state.quizAnswers.filter(a => a && a.correct).length;
    state.SkorKuis = Math.round((correctCountNow / QUIZ_QUESTIONS.length) * 100);

    if (isCorrect) {
      GamelanAudio.playCorrect();
    } else {
      GamelanAudio.playWrong();
    }

    // Tahap 1: Mainkan animasi langsung pada kartu/board soal
    applyQuizStage1Visuals(q, isCorrect);

    // Persiapkan Konten Modal Penjelasan (Tahap 2)
    const fbLayer = document.getElementById('layer-umpan-balik');
    const fbCard = fbLayer ? fbLayer.querySelector('.sl-layer-card') : null;
    const scorePill = document.getElementById('quizScorePill');
    const fbIcon = document.getElementById('fbIcon');
    const fbTitle = document.getElementById('fbTitle');
    const fbText = document.getElementById('fbText');
    const fbCorrectBox = document.getElementById('fbCorrectBox');

    if (fbCard) {
      fbCard.classList.remove('is-fb-correct', 'is-fb-wrong');
      void fbCard.offsetWidth;
      fbCard.classList.add(isCorrect ? 'is-fb-correct' : 'is-fb-wrong');
    }
    if (scorePill && isCorrect) {
      scorePill.classList.remove('is-score-pop');
      void scorePill.offsetWidth;
      scorePill.classList.add('is-score-pop');
    }

    if (isCorrect) {
      fbIcon.innerHTML = ICO.fbOk;
      fbTitle.textContent = `Bagus, ${getDisplayName()}! Jawabanmu Benar`;
      fbTitle.style.color = 'var(--green-panji)';
      fbText.textContent = q.explanation;
      fbCorrectBox.style.display = 'none';
    } else {
      fbIcon.innerHTML = ICO.fbHint;
      fbTitle.textContent = `Belum tepat, ${getDisplayName()}. Ayo perhatikan lagi`;
      fbTitle.style.color = 'var(--coral-soft)';
      fbText.textContent = q.explanation;
      fbCorrectBox.style.display = 'block';
      fbCorrectBox.innerHTML = `<strong>Jawaban yang benar:</strong> ${correctLabel}`;
    }

    const btnNextQ = document.getElementById('btnFbNext');
    btnNextQ.textContent = state.quizIndex === QUIZ_QUESTIONS.length - 1
      ? 'Lihat Hasil Akhir'
      : 'Lanjut ke Soal Berikutnya';

    syncBindings();
    clearQuizRevealTimer();
    quizRevealTimer = setTimeout(() => {
      quizRevealTimer = null;
      openLayer('layer-umpan-balik');
    }, QUIZ_FEEDBACK_DELAY_MS);
  }

  function renderResultSlide() {
    const score = state.SkorKuis;
    const correctCount = state.quizAnswers.filter(a => a && a.correct).length;
    const wrongCount = QUIZ_QUESTIONS.length - correctCount;

    document.getElementById('resCorrectCount').textContent = correctCount;
    document.getElementById('resWrongCount').textContent = wrongCount;

    let category = '';
    let starCount = 1;
    let advice = '';
    if (score >= 80) {
      category = 'Pelestari Budaya Hebat (Lulus KKM)';
      starCount = 3;
      advice = 'Luar biasa! Kamu berhasil melampaui KKM 70 dan mengenal Topeng, Tari, Batik, serta Gamelan Malangan dengan sangat baik.';
      spawnConfetti();
      if (window.GamelanAudio) GamelanAudio.playCorrect();
    } else if (score >= 70) {
      category = 'Penjelajah Budaya (Lulus KKM)';
      starCount = 2;
      advice = 'Bagus! Kamu sudah mencapai KKM 70. Yuk baca lagi sedikit bagian yang masih keliru agar nilaimu 100!';
      spawnConfetti();
      if (window.GamelanAudio) GamelanAudio.playCorrect();
    } else {
      category = 'Ayo Belajar Lagi (Belum Capai KKM 70)';
      starCount = 1;
      advice = 'Skor kamu belum mencapai batas lulus (KKM 70). Ayo buka lagi Menu Topeng, Tari, Batik, dan Gamelan lalu ulangi kuisnya!';
    }

    document.getElementById('resCategoryTitle').textContent = category;
    const starItems = [];
    for (let s = 0; s < 3; s++) {
      starItems.push(`<span class="star-pop-item">${s < starCount ? ICO.starFilled : ICO.starEmpty}</span>`);
    }
    document.getElementById('resStars').innerHTML = `<span class="star-row">${starItems.join('')}</span>`;
    document.getElementById('resAdvice').textContent = advice;

    // Animated Score Count-Up
    const scoreNumEl = document.getElementById('resScoreAnimated');
    let cur = 0;
    const timer = setInterval(() => {
      if (cur >= score) {
        scoreNumEl.textContent = score;
        clearInterval(timer);
      } else {
        cur += 2;
        scoreNumEl.textContent = Math.min(cur, score);
      }
    }, 20);
  }

  function spawnConfetti() {
    const stage = document.getElementById('slide-hasil');
    const colors = ['#7B1E1E', '#F4C44E', '#2E7D4F', '#C88A12', '#E07A5F'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.9) + 's';
      stage.appendChild(piece);
      setTimeout(() => piece.remove(), 4200);
    }
  }

  function openReviewQuizLayer() {
    const list = document.getElementById('reviewQuizList');
    list.innerHTML = '';
    state.quizAnswers.forEach((ans, idx) => {
      const item = document.createElement('div');
      item.style.cssText = `padding:12px 16px; border-radius:14px; margin-bottom:10px; border:2px solid ${ans.correct ? '#2E7D4F' : '#C94A38'}; background:${ans.correct ? '#ECF9F0' : '#FDECE9'};`;
      item.innerHTML = `
        <div style="font-weight:900; color:var(--wood-dark); margin-bottom:4px; display:flex; align-items:flex-start; gap:8px;">
          <span style="color:${ans.correct ? '#2E7D4F' : '#C94A38'}; margin-top:2px;">${ans.correct ? ICO.check : ICO.cross}</span>
          <span>Soal ${idx + 1}: ${ans.prompt}</span>
        </div>
        <div style="font-size:14px; font-weight:700;">
          Jawabanmu: <em>${ans.userLabel}</em><br/>
          ${ans.correct ? '' : `Jawaban Benar: <strong>${ans.correctLabel}</strong><br/>`}
          Penjelasan: ${ans.explanation}
        </div>
      `;
      list.appendChild(item);
    });
    openLayer('layer-review-kuis');
  }

  function initQuizEvents() {
    document.getElementById('btnMulaiKuis').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      startQuiz();
    });

    document.getElementById('btnQuizAudioHint').addEventListener('click', () => {
      GamelanAudio.ensureCtx();
      GamelanAudio.playInstrument('saron');
      setTimeout(() => GamelanAudio.playInstrument('kendang'), 450);
      setTimeout(() => GamelanAudio.playInstrument('kenong'), 900);
    });

    document.getElementById('btnFbNext').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      closeLayer('layer-umpan-balik');
      if (state.quizIndex < QUIZ_QUESTIONS.length - 1) {
        state.quizIndex++;
        renderQuizQuestion();
      } else {
        showSlide('slide-hasil');
      }
    });

    document.getElementById('btnReviewQuiz').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      openReviewQuizLayer();
    });

    document.getElementById('btnUlangiKuis').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      startQuiz();
    });

    document.getElementById('btnKePenutup').addEventListener('click', () => {
      GamelanAudio.playGong();
      showSlide('slide-penutup');
    });

    document.getElementById('btnRestartAll').addEventListener('click', () => {
      GamelanAudio.playKenongClick();
      const cl = document.querySelector('.curtain-left');
      const cr = document.querySelector('.curtain-right');
      if (cl && cr) {
        cl.style.transform = 'translateX(0)';
        cr.style.transform = 'translateX(0)';
      }
      showSlide('slide-cover');
    });
  }

  function initTujuanAnimations() {
    const rows = Array.from(document.querySelectorAll('#slide-tujuan .tujuan-scroll-row'));
    if (!rows.length) return;
    const playRow = row => {
      if (window.GamelanAudio) {
        GamelanAudio.ensureCtx();
        if (row.getAttribute('data-goal-idx') === '3') {
          GamelanAudio.playInstrument('saron');
        } else {
          GamelanAudio.playKenongClick();
        }
      }
    };
    rows.forEach(row => {
      row.addEventListener('click', () => playRow(row));
      row.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playRow(row);
        }
      });
    });
  }

  const DETAIL_CONTROLLERS = new Map();

  function stopAllDetailTimers() {
    DETAIL_CONTROLLERS.forEach(ctrl => ctrl.stopTimers());
  }

  function resetDetailReveal(slideId) {
    const ctrl = DETAIL_CONTROLLERS.get(slideId);
    if (ctrl) ctrl.reset();
  }

  function splitParagraphSentencesSafe(pEl) {
    if (!pEl || pEl.dataset.sentSplitDone === '1') return [];
    if (pEl.querySelector('[data-bind], .reveal-sent')) return [];
    const html = pEl.innerHTML.trim().replace(/\s+/g, ' ');
    let depth = 0;
    const cuts = [];
    for (let i = 0; i < html.length; i++) {
      const ch = html[i];
      if (ch === '<') depth++;
      else if (ch === '>') depth = Math.max(0, depth - 1);
      else if (depth === 0 && (ch === '.' || ch === '!' || ch === '?') && html[i + 1] === ' ') {
        const rest = html.slice(i + 2);
        if (/^(?:<[a-z]+[^>]*>)?[A-Z0-9]/i.test(rest) && i > 18) {
          cuts.push(i + 1);
        }
      }
    }
    if (cuts.length === 0) return [];
    const parts = [];
    let start = 0;
    cuts.forEach(c => {
      parts.push(html.slice(start, c).trim());
      start = c + 1;
    });
    const tail = html.slice(start).trim();
    if (tail) parts.push(tail);
    if (parts.length < 2) return [];
    pEl.dataset.sentSplitDone = '1';
    pEl.innerHTML = parts.map(part => `<span class="reveal-step-item reveal-sent">${part}</span>`).join(' ');
    return Array.from(pEl.querySelectorAll(':scope > .reveal-sent'));
  }

  function collectCardRevealItems(card) {
    const raw = [];
    card.querySelectorAll('.deep-text').forEach(p => {
      const sents = splitParagraphSentencesSafe(p);
      if (sents.length > 0) {
        sents.forEach(s => raw.push(s));
      } else if (!p.querySelector('[data-bind]')) {
        raw.push(p);
      }
    });
    card.querySelectorAll('.skripsi-table tbody tr').forEach(tr => raw.push(tr));
    card.querySelectorAll('.tokoh-mini-card, .unsur-6-card, .rangkuman-pillar').forEach(el => raw.push(el));
    card.querySelectorAll('.deep-subbox').forEach(sb => {
      const lis = sb.querySelectorAll('li');
      if (lis.length > 0) lis.forEach(li => raw.push(li));
      else raw.push(sb);
    });
    if (card.classList.contains('batik-fun-card')) {
      card.querySelectorAll('li').forEach(li => raw.push(li));
    }
    card.querySelectorAll('.cite-pill').forEach(cp => raw.push(cp));

    const seen = [];
    raw.forEach(el => {
      if (seen.indexOf(el) === -1) {
        el.classList.add('reveal-step-item');
        seen.push(el);
      }
    });
    seen.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);
    return seen;
  }

  function buildDetailStepController(cfg) {
    const slide = document.getElementById(cfg.id);
    if (!slide) return;
    const scrollBody = slide.querySelector('.materi-scroll-body');
    const cards = Array.from(slide.querySelectorAll(cfg.cardSel));
    if (!scrollBody || cards.length < 2) return;

    cards.forEach(c => c.classList.add('detail-managed-card'));
    const cardItemsMap = new Map();
    cards.forEach(c => cardItemsMap.set(c, collectCardRevealItems(c)));

    const scrollHint = slide.querySelector('.scroll-hint-bar');
    if (scrollHint) scrollHint.textContent = 'Klik Lanjut untuk membaca materi satu per satu!';

    // Top stepper bar
    const stepperBar = document.createElement('div');
    stepperBar.className = 'detail-stepper-bar' + (cfg.compact ? ' is-compact' : '');
    const tabsWrap = document.createElement('div');
    tabsWrap.className = 'detail-step-tabs';

    const tabBtns = cards.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'detail-step-tab';
      const label = cfg.tabLabels[i] || `Bagian ${i + 1}`;
      b.innerHTML = `<span class="step-dot-num">${i + 1}</span><span>${label}</span>`;
      tabsWrap.appendChild(b);
      return b;
    });

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'detail-step-actions';
    const statusPill = document.createElement('span');
    statusPill.className = 'detail-status-pill';
    statusPill.textContent = 'Siap';
    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'detail-ctrl-btn';
    replayBtn.textContent = 'Ulangi';
    const toggleAllBtn = document.createElement('button');
    toggleAllBtn.type = 'button';
    toggleAllBtn.className = 'detail-ctrl-btn';
    toggleAllBtn.textContent = 'Lihat Semua';
    actionsWrap.appendChild(statusPill);
    actionsWrap.appendChild(replayBtn);
    actionsWrap.appendChild(toggleAllBtn);

    stepperBar.appendChild(tabsWrap);
    stepperBar.appendChild(actionsWrap);

    // Bottom step footer inside slide
    const stepFooter = document.createElement('div');
    stepFooter.className = 'detail-step-footer' + (cfg.compact ? ' is-compact' : '');
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'detail-nav-btn';
    prevBtn.textContent = '< Sebelumnya';

    const midWrap = document.createElement('div');
    midWrap.className = 'detail-mid-controls';
    const counterLbl = document.createElement('span');
    counterLbl.className = 'detail-step-counter';
    const revealNowBtn = document.createElement('button');
    revealNowBtn.type = 'button';
    revealNowBtn.className = 'detail-reveal-now-btn';
    revealNowBtn.textContent = 'Munculkan Poin Ini';
    midWrap.appendChild(counterLbl);
    midWrap.appendChild(revealNowBtn);

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'detail-nav-btn is-next';
    nextBtn.textContent = 'Berikutnya >';

    stepFooter.appendChild(prevBtn);
    stepFooter.appendChild(midWrap);
    stepFooter.appendChild(nextBtn);

    if (cfg.compact) {
      const firstFun = scrollBody.querySelector(cfg.cardSel);
      scrollBody.insertBefore(stepperBar, firstFun);
      scrollBody.parentNode.insertBefore(stepFooter, scrollBody.nextSibling);
    } else {
      scrollBody.parentNode.insertBefore(stepperBar, scrollBody);
      scrollBody.parentNode.insertBefore(stepFooter, scrollBody.nextSibling);
    }

    let stepIndex = 0;
    let allMode = false;
    let visited = new Set([0]);
    let seqTimer = null;
    let spotTimer = null;

    function stopTimers() {
      if (seqTimer) {
        clearTimeout(seqTimer);
        seqTimer = null;
      }
      if (spotTimer) {
        clearTimeout(spotTimer);
        spotTimer = null;
      }
    }

    function clearSpotlight(items) {
      items.forEach(el => el.classList.remove('is-spotlight'));
    }

    function markStepCompleteState(totalCount) {
      statusPill.textContent = totalCount > 1 ? `Semua ${totalCount} poin tampil` : 'Siap lanjut!';
      statusPill.classList.add('is-done');
      revealNowBtn.classList.add('is-done');
      if (stepIndex < cards.length - 1) {
        nextBtn.classList.add('is-ready-pulse');
      }
    }

    function revealAllInCard(card) {
      stopTimers();
      const items = cardItemsMap.get(card) || [];
      items.forEach(el => {
        el.classList.add('is-revealed');
        el.classList.remove('is-spotlight');
      });
      markStepCompleteState(items.length);
    }

    function runSequentialReveal(card) {
      stopTimers();
      const items = cardItemsMap.get(card) || [];
      items.forEach(el => el.classList.remove('is-revealed', 'is-spotlight'));
      nextBtn.classList.remove('is-ready-pulse');
      if (!items.length) {
        markStepCompleteState(0);
        return;
      }
      if (items.length === 1) {
        statusPill.textContent = 'Menjelaskan...';
        statusPill.classList.remove('is-done');
        revealNowBtn.classList.remove('is-done');
        seqTimer = setTimeout(() => {
          items[0].classList.add('is-revealed', 'is-spotlight');
          spotTimer = setTimeout(() => items[0].classList.remove('is-spotlight'), 900);
          markStepCompleteState(1);
        }, 120);
        return;
      }

      statusPill.textContent = `Poin 1 / ${items.length}`;
      statusPill.classList.remove('is-done');
      revealNowBtn.classList.remove('is-done');

      let pos = 0;
      function stepNextItem() {
        clearSpotlight(items);
        const cur = items[pos];
        cur.classList.add('is-revealed', 'is-spotlight');
        if (!cfg.compact && scrollBody.scrollHeight > scrollBody.clientHeight + 8) {
          const sbRect = scrollBody.getBoundingClientRect();
          const elRect = cur.getBoundingClientRect();
          if (elRect.bottom > sbRect.bottom - 10) {
            scrollBody.scrollTop += (elRect.bottom - sbRect.bottom) + 18;
          }
        }
        statusPill.textContent = `Poin ${pos + 1} / ${items.length}`;
        pos += 1;
        if (pos < items.length) {
          seqTimer = setTimeout(stepNextItem, 650);
        } else {
          spotTimer = setTimeout(() => clearSpotlight(items), 850);
          markStepCompleteState(items.length);
        }
      }
      seqTimer = setTimeout(stepNextItem, 130);
    }

    function syncUI() {
      slide.classList.toggle('is-step-mode', !allMode);
      stepFooter.classList.toggle('is-hidden-all', allMode);
      toggleAllBtn.classList.toggle('is-active-all', allMode);
      toggleAllBtn.textContent = allMode ? 'Mode Satu-Satu' : 'Lihat Semua';
      replayBtn.style.display = allMode ? 'none' : '';

      cards.forEach((c, i) => {
        c.classList.toggle('is-step-current', allMode || i === stepIndex);
      });
      tabBtns.forEach((b, i) => {
        b.classList.toggle('is-active', !allMode && i === stepIndex);
        b.classList.toggle('is-visited', visited.has(i));
      });

      counterLbl.textContent = `Bagian ${stepIndex + 1} dari ${cards.length}`;
      prevBtn.disabled = stepIndex === 0;
      const isLast = stepIndex === cards.length - 1;
      nextBtn.classList.toggle('is-finished-step', isLast);
      nextBtn.textContent = isLast ? 'Selesai Dibaca' : `Bagian ${stepIndex + 2} >`;
    }

    function applyStep(idx, instant) {
      stepIndex = Math.max(0, Math.min(cards.length - 1, idx));
      visited.add(stepIndex);
      scrollBody.scrollTop = 0;
      syncUI();
      if (allMode) {
        stopTimers();
        cards.forEach(c => revealAllInCard(c));
        statusPill.textContent = 'Semua bagian tampil';
        statusPill.classList.add('is-done');
        return;
      }
      if (instant) {
        revealAllInCard(cards[stepIndex]);
      } else {
        runSequentialReveal(cards[stepIndex]);
      }
    }

    tabBtns.forEach((b, i) => {
      b.addEventListener('click', () => {
        GamelanAudio.ensureCtx();
        GamelanAudio.playKenongClick();
        allMode = false;
        applyStep(i, false);
      });
    });

    prevBtn.addEventListener('click', () => {
      if (stepIndex > 0) {
        GamelanAudio.ensureCtx();
        GamelanAudio.playKenongClick();
        applyStep(stepIndex - 1, false);
      }
    });

    nextBtn.addEventListener('click', () => {
      GamelanAudio.ensureCtx();
      GamelanAudio.playKenongClick();
      if (stepIndex < cards.length - 1) {
        applyStep(stepIndex + 1, false);
      } else {
        revealAllInCard(cards[stepIndex]);
      }
    });

    revealNowBtn.addEventListener('click', () => {
      revealAllInCard(cards[stepIndex]);
    });

    replayBtn.addEventListener('click', () => {
      GamelanAudio.ensureCtx();
      GamelanAudio.playKenongClick();
      runSequentialReveal(cards[stepIndex]);
    });

    toggleAllBtn.addEventListener('click', () => {
      GamelanAudio.ensureCtx();
      GamelanAudio.playKenongClick();
      allMode = !allMode;
      applyStep(stepIndex, false);
    });

    const controller = {
      stopTimers,
      reset: () => {
        allMode = false;
        visited = new Set([0]);
        applyStep(0, false);
      }
    };
    DETAIL_CONTROLLERS.set(cfg.id, controller);
    applyStep(0, true);
  }

  function initDetailStepReveals() {
    [
      {
        id: 'slide-topeng-detail',
        cardSel: '.deep-section-card',
        compact: false,
        tabLabels: ['Hakikat Topeng', 'Panji vs Sekartaji', '6 Tokoh Topeng']
      },
      {
        id: 'slide-tari-detail',
        cardSel: '.deep-section-card',
        compact: false,
        tabLabels: ['Arti Tari Beskalan', '6 Unsur Tari', 'Beskalan vs Bedayan']
      },
      {
        id: 'slide-batik-unsur',
        cardSel: '.deep-section-card',
        compact: false,
        tabLabels: ['Apa Itu Batik?', '4 Unsur Visual', 'Teknik & 4 Motif']
      },
      {
        id: 'slide-gamelan-detail',
        cardSel: '.deep-section-card',
        compact: false,
        tabLabels: ['Iringan Gamelan', 'Gending Bapang', '5 Alat Gamelan']
      },
      {
        id: 'slide-rangkuman',
        cardSel: '.deep-section-card',
        compact: false,
        tabLabels: ['Tabel 4 Seni', 'Pesan Penutup']
      },
      {
        id: 'slide-batik-topeng',
        cardSel: '.batik-fun-card',
        compact: true,
        tabLabels: ['Pembuat Batik', 'Rahasia Cantik']
      },
      {
        id: 'slide-batik-tugu',
        cardSel: '.batik-fun-card',
        compact: true,
        tabLabels: ['Fakta Tugu', 'Beda Motif']
      }
    ].forEach(buildDetailStepController);
  }

  function initKidSparkles() {
    const colors = ['#FFD447', '#FF7597', '#52A5CE', '#2FA35B', '#FF8C2A'];
    document.addEventListener('click', e => {
      const target = e.target.closest('.gunungan-btn, .btn-story, .art-board-card, .inst-btn, .tab-btn, .detail-step-tab, .detail-nav-btn, .detail-ctrl-btn, .detail-reveal-now-btn, .quiz-opt, .tujuan-scroll-row');
      if (!target || target.disabled) return;
      const cx = e.clientX || (target.getBoundingClientRect().left + target.offsetWidth / 2);
      const cy = e.clientY || (target.getBoundingClientRect().top + target.offsetHeight / 2);
      for (let i = 0; i < 6; i++) {
        const dot = document.createElement('span');
        dot.className = 'click-spark-dot';
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4);
        const dist = 24 + Math.random() * 22;
        dot.style.left = cx + 'px';
        dot.style.top = cy + 'px';
        dot.style.background = colors[i % colors.length];
        dot.style.setProperty('--tx', Math.round(Math.cos(angle) * dist) + 'px');
        dot.style.setProperty('--ty', Math.round(Math.sin(angle) * dist) + 'px');
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 600);
      }
    });
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  window.addEventListener('DOMContentLoaded', () => {
    scaleStage();
    window.addEventListener('resize', scaleStage);
    initNavigation();
    initTopengHotspots();
    initTariPlayer();
    initBatikInteractions();
    initGamelanInteractions();
    initTujuanAnimations();
    initDetailStepReveals();
    initQuizEvents();
    initKidSparkles();
    showSlide('slide-cover');
  });
})();
