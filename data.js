/**
 * Data terstruktur Flipbook Profil Desa Luyubakti 2026.
 * Materi terisi penuh berasal dari data Pendidikan dan pendataan 11 UMKM.
 * Data yang belum tersedia ditandai dengan placeholder "[isi]".
 */
const FLIPBOOK_DATA = {
  meta: {
    title: "Profil Desa Luyubakti",
    subtitle: "Potensi Pendidikan, Ekonomi Masyarakat (UMKM), Fasilitas, dan Gambaran Umum Wilayah",
    location: "Kecamatan Puspahiang • Kabupaten Tasikmalaya • Jawa Barat",
    year: "2026"
  },

  chapters: [
    {
      id: "profil-umum",
      number: "01",
      title: "Profil Umum Desa",
      description: "Letak geografis, batas wilayah, luas, jumlah penduduk, dan pembagian dusun/RW/RT.",
      status: "Data Tersedia"
    },
    {
      id: "sejarah",
      number: "02",
      title: "Sejarah Desa",
      description: "Asal-usul pemekaran, makna nama, tokoh pendiri, dan garis waktu kepala desa.",
      status: "Data Tersedia"
    },
    {
      id: "pendidikan",
      number: "03",
      title: "Lembaga Pendidikan",
      description: "Profil PAUD, TK/RA, MDT, SD, SMP, MTs, dan SMA di wilayah Desa Luyubakti.",
      status: "Data Tersedia"
    },
    {
      id: "kesehatan",
      number: "04",
      title: "Lembaga Kesehatan",
      description: "Layanan Puskesmas, Pustu, dan Posyandu Desa Luyubakti.",
      status: "Data Tersedia"
    },
    {
      id: "umkm",
      number: "05",
      title: "UMKM Desa Luyubakti",
      description: "Ringkasan temuan, potensi BUMDes, serta profil 11 UMKM hasil pendataan lapangan.",
      status: "Data Tersedia"
    },
    {
      id: "fasilitas",
      number: "06",
      title: "Fasilitas Desa",
      description: "Kantor desa, 11 DKM masjid & 23 mushola, 2 lapangan, serta sarana umum desa.",
      status: "Data Tersedia"
    },
    {
      id: "dokumentasi",
      number: "07",
      title: "Dokumentasi",
      description: "Galeri foto kegiatan desa, profil 18 peserta KKN 99 (Desember 2026), serta kolase dokumentasi tambahan.",
      status: "Data Tersedia"
    },
    {
      id: "penutup",
      number: "08",
      title: "Penutup",
      description: "Ucapan terima kasih dan susunan tim penyusun profil desa.",
      status: "Final"
    }
  ],

  pages: [
    // 1. SAMPUL BUKU
    {
      id: "cover",
      type: "cover",
      chapterId: "cover",
      title: "Sampul Buku",
      category: "Sampul",
      cover: {
        title: "Profil Desa Luyubakti",
        subtitle: "Potensi Pendidikan, Ekonomi Masyarakat (UMKM), Fasilitas, dan Gambaran Umum Wilayah",
        location: "Kecamatan Puspahiang, Kabupaten Tasikmalaya, Jawa Barat",
        year: "2026",
        publisher: "Disusun oleh Tim KKN 99 Desa Luyubakti"
      }
    },

    // 2. EDISI & KATA PENGANTAR
    {
      id: "edisi-pengantar",
      type: "preface",
      chapterId: "pendahuluan",
      category: "Edisi & Pengantar",
      subLabel: "Kata Pengantar • Profil Desa Luyubakti 2026",
      left: {
        theme: "forest",
        eyebrow: "Edisi",
        title: "Edisi Tahun 2026",
        summary:
          "Dokumen Profil Desa Luyubakti disusun sebagai rujukan terpadu mengenai gambaran wilayah, sejarah, layanan pendidikan dan kesehatan, profil UMKM, serta sarana prasarana desa.",
        highlightsSolid: true,
        highlightsTitle: "Identitas Buku",
        highlights: [
          { label: "Judul Buku", value: "Profil Desa Luyubakti" },
          { label: "Edisi", value: "Tahun 2026" },
          { label: "Lokasi", value: "Kec. Puspahiang, Kab. Tasikmalaya" },
          { label: "Penyusun", value: "Tim KKN 99 Desa Luyubakti" },
          { label: "Penerbit", value: "Pemerintah Desa Luyubakti" },
          { label: "Tahun Terbit", value: "2026" },
          { label: "Cetakan Ke-", value: "Pertama" },
          { label: "Kontak", value: "luyubakti@gmail.com" }
        ]
      },
      preface: {
        title: "Kata Pengantar",
        paragraphs: [
          "Puji syukur ke hadirat Tuhan Yang Maha Esa karena atas rahmat dan karunia-Nya, buku Profil Desa Luyubakti Tahun 2026 ini dapat disusun dan dihadirkan sebagai dokumen informasi mengenai kondisi serta potensi desa.",
          "Buku ini memuat gambaran umum wilayah dan kependudukan, jejak sejarah desa, daftar lembaga pendidikan dan layanan kesehatan, profil pelaku UMKM hasil pendataan lapangan, inventarisasi fasilitas desa, serta dokumentasi kegiatan masyarakat.",
          "Ucapan terima kasih yang sebesar-besarnya kami sampaikan kepada perangkat desa, pimpinan dan operator sekolah, kader kesehatan, para pelaku UMKM yang telah bersedia diwawancarai, serta seluruh warga Desa Luyubakti atas dukungan data dan partisipasinya.",
          "Kami menyadari bahwa penyusunan profil desa ini masih memerlukan penyempurnaan serta pembaruan data berkala. Kritik, saran, dan masukan yang membangun sangat kami harapkan demi kelengkapan dokumen pada edisi mendatang."
        ],
        place: "Desa Luyubakti, 25 Desember 2026",
        role: "Kepala Desa Luyubakti",
        name: "Muksin, S.Sos"
      }
    },

    // 3. PETA WILAYAH DESA (2 HALAMAN TERSAMBUNG)
    {
      id: "peta-desa",
      type: "map",
      chapterId: "pendahuluan",
      category: "Peta Wilayah",
      subLabel: "Peta Administrasi & Sebaran Wilayah",
      left: {
        eyebrow: "Peta Wilayah",
        title: "Peta Wilayah Desa Luyubakti",
        summary: "Menampilkan gambaran batas wilayah dan sebaran kampung di Desa Luyubakti."
      },
      map: {
        image: "peta-desa.jpg",
        imageAlt: "peta-desa.png",
        title: "Peta Wilayah Desa Luyubakti",
        subtitle: "Kec. Puspahiang • Kab. Tasikmalaya • Jawa Barat",
        source: "Sumber: BIG, InaGeoportal, Hasil Survei 2026 • Skala 1:12.500"
      }
    },

    // 4. DAFTAR ISI
    {
      id: "toc",
      type: "toc",
      chapterId: "toc",
      category: "Navigasi Buku",
      left: {
        eyebrow: "Panduan Pembaca",
        title: "Daftar Isi",
        summary:
          "Pilih salah satu bab di halaman kanan untuk langsung membuka halaman terkait. Seluruh bab utama kini telah dilengkapi data dari Sekretaris Desa, sekolah, serta wawancara 11 UMKM Desa Luyubakti.",
        highlightsTitle: "Status Kelengkapan Data",
        highlights: [
          { label: "Profil Umum & Sejarah", value: "Data Terisi Lengkap" },
          { label: "Pendidikan & MDT", value: "PAUD, TK/RA, 6 MDT & 6 Sekolah" },
          { label: "Kesehatan & Fasilitas", value: "Data Terisi Lengkap" },
          { label: "UMKM & Potensi", value: "11 UMKM, BUMDes & APBDes 2026" }
        ]
      }
    },

    // 3. PROFIL UMUM DESA
    {
      id: "profil-umum",
      type: "general-profile",
      chapterId: "profil-umum",
      category: "Profil Umum",
      subLabel: "Bab 01 • Gambaran Wilayah & Demografi",
      left: {
        eyebrow: "Bab 01 • Profil Umum Desa",
        title: "Gambaran Umum Desa Luyubakti",
        summary:
          "Desa Luyubakti berada di Kecamatan Puspahiang, Kabupaten Tasikmalaya, Provinsi Jawa Barat (Kode Pos 46472), dengan luas sekitar 690,47 Ha yang terbagi ke dalam 5 Dusun, 5 RW, dan 22 RT.",
        bigStat: {
          label: "Jumlah Penduduk Desa",
          value: "3.451 Jiwa",
          caption: "Terdiri dari 1.283 Kepala Keluarga • Laki-laki 1.724 jiwa & Perempuan 1.727 jiwa"
        }
      },
      data: {
        geography: [
          { label: "Kecamatan / Kab.", value: "Puspahiang / Tasikmalaya" },
          { label: "Jarak Kec. / Kab.", value: "7 Km / 21 Km" },
          { label: "Ketinggian", value: "443 mdpl" },
          { label: "Luas Wilayah", value: "± 690,47 Ha" },
          { label: "Lahan Utama", value: "Tegal/Ladang 494,92 • Sawah 128,45 Ha" }
        ],
        boundaries: [
          { label: "Sebelah Utara", value: "Desa Cimanggu (Puspahiang)" },
          { label: "Sebelah Timur", value: "Desa Sukanagara (Tanjungjaya)" },
          { label: "Sebelah Selatan", value: "Desa Muncang (Sodonghilir)" },
          { label: "Sebelah Barat", value: "Pusparahayu & Puspajaya" }
        ],
        demographics: [
          { label: "Total Penduduk", value: "3.451 Jiwa" },
          { label: "Laki-laki", value: "1.724 Jiwa" },
          { label: "Perempuan", value: "1.727 Jiwa" },
          { label: "Kepala Keluarga", value: "1.283 KK" }
        ],
        administration: [
          { label: "Jumlah Dusun", value: "5 Dusun" },
          { label: "Daftar Dusun", value: "Mulyasari, Karangsari, Bunisari, Cilangkap I & II" },
          { label: "Jumlah RW / RT", value: "5 RW / 22 RT" },
          { label: "Kades Aktif", value: "Bpk. Muksin, S.Sos" }
        ]
      }
    },

    // 4a. SEJARAH DESA (BAGIAN 1)
    {
      id: "sejarah",
      type: "history",
      chapterId: "sejarah",
      category: "Sejarah Desa",
      subLabel: "Bab 02 • Asal-Usul & Kepala Desa (Bagian 1 dari 2)",
      compact: true,
      left: {
        eyebrow: "Bab 02 • Sejarah Desa",
        title: "Jejak Sejarah Desa Luyubakti",
        summary:
          "Desa Luyubakti berdiri tahun 1980 (awal bernama Desa Layabakti, Kec. Salawu) hasil pemekaran Desa Cimanggu. Nama Luyubakti berasal dari 'Saluyu dina Babakti' (sejalan dalam berbakti / sauyunan).",
        highlightsTitle: "Tokoh Pendiri & Ringkasan",
        highlights: [
          { label: "Tahun Pemekaran", value: "1980 (Desa Layabakti)" },
          { label: "Makna Nama", value: "Saluyu dina Babakti" },
          { label: "Tokoh Pendiri", value: "Drs. E. Kosasih (alm), Cahya (alm)" },
          { label: "Para Punduh", value: "Mahpud, Dori, Enon, Ramdon (alm)" },
          { label: "Kecamatan Baru", value: "Kec. Puspahiang (2002)" }
        ]
      },
      story: {
        originTitle: "Asal-Usul & Makna Nama",
        originText:
          "Pemekaran Desa Cimanggu (1980) bernama awal Desa Layabakti. Pada masa Bpk. Damiji (2002), diganti menjadi Luyubakti ('Saluyu dina Babakti' = sejalan dalam berbakti / sauyunan).",
        foundersTitle: "Tokoh Pendiri Desa",
        foundersText:
          "Bpk. Drs. E. Kosasih (alm), Bpk. Cahya (alm), Bpk. Punduh Mahpud (alm), Bpk. Punduh Dori (alm), Bpk. Punduh Enon (alm), dan Bpk. Punduh Ramdon (alm)."
      },
      timelineTitle: "Garis Waktu Kepala Desa (1980–2004)",
      timeline: [
        {
          period: "1980–1983 (Pjs) & 1984–1992",
          name: "Bpk. Muksin (Alm)",
          note:
            "Pjs hasil pemekaran (1980–1983) lalu Kepala Desa Definitif pertama (1984–1992). Merintis Kantor Desa, aparatur, Jl. Cikuyagirang menuju Puspajaya, SDN Mulyasari, dll."
        },
        {
          period: "1993",
          name: "Bapak Ukaman Hidayat",
          note:
            "Menjabat sementara sebagai Penjabat Kepala Desa Layabakti sambil menunggu pelaksanaan pemilihan kepala desa yang baru."
        },
        {
          period: "1993 – 1996",
          name: "Bpk. Mamat Suparman (Alm)",
          note:
            "Membangun Balai Desa, Jl. Cilangkap, Irigasi Citaringgul, Puskesmas Pembantu, dan pipanisasi air bersih (wafat akibat kecelakaan lalu lintas sebelum akhir masa jabatan)."
        },
        {
          period: "1997 – 1998",
          name: "Bpk. E. Sayripudin",
          note:
            "Penjabat Kepala Desa menggantikan Bpk. Mamat Suparman (Alm) untuk menyelesaikan program yang belum tuntas dan melaksanakan pemilihan kepala desa."
        },
        {
          period: "1999 – 2004",
          name: "Bapak Damiji",
          note:
            "Mengganti nama Desa Layabakti menjadi Desa Luyubakti; mendapat bantuan PPK (2002), Program TMSS, dan membangun lapang desa. Mengundurkan diri secara hormat sebelum akhir jabatan."
        }
      ]
    },

    // 4b. SEJARAH DESA (BAGIAN 2)
    {
      id: "sejarah-2",
      type: "history",
      chapterId: "sejarah",
      category: "Sejarah Desa",
      subLabel: "Bab 02 • Kepemimpinan Lanjutan (Bagian 2 dari 2)",
      compact: true,
      left: {
        eyebrow: "Bab 02 • Sejarah Desa",
        title: "Kepemimpinan Era 2004–Sekarang",
        summary:
          "Melanjutkan catatan estafet kepemimpinan Desa Luyubakti dari periode tujuh tahun Bapak Rohman, dua periode Bapak Suryana, penugasan PLH/PJS, hingga kepemimpinan aktif Bapak Muksin, S.Sos sejak Desember 2023.",
        highlightsTitle: "Ringkasan Era 2004–2026",
        highlights: [
          { label: "Masa Jabatan 7 Thn", value: "Bpk. Rohman (2004–2011)" },
          { label: "Pilkades 2011 & 2017", value: "Bpk. Suryana (2 Periode)" },
          { label: "PLH & PJS", value: "Bpk. Muksin (2011 & 2017)" },
          { label: "Kades 2023–Sekarang", value: "Bpk. Muksin, S.Sos" }
        ]
      },
      story: null,
      timelineTitle: "Garis Waktu Kepala Desa (2004–Sekarang)",
      timeline: [
        {
          period: "2004 – 17 Februari 2011",
          name: "Bapak Rohman",
          note:
            "Menjabat hingga Des 2010 lalu Penjabat Kades s.d. 17 Feb 2011 (7 tahun). Program: PPK (2 thn), PNPM (2 thn), KUBE penggemukan sapi, Raksa Desa, ADD, jalan lingkungan 2 dusun, dan 2 titik Dana Aspirasi."
        },
        {
          period: "2011 (PLH)",
          name: "Bapak Muksin (Sekretaris Desa)",
          note:
            "Menjabat sebagai Pelaksana Harian (PLH) untuk mengisi kekosongan jabatan setelah berakhirnya masa jabatan Bapak Rohman pada 17 Februari 2011."
        },
        {
          period: "2011 – 2017",
          name: "Bapak Suryana (Periode ke-1)",
          note:
            "Memenangkan Pilkades 17 April 2011 dan dilantik 30 Mei 2011 (hingga 30 Mei 2017). Program: Dana Desa, Banprop, sarana prasarana desa, serta penguatan infrastruktur desa."
        },
        {
          period: "2017 (PJS)",
          name: "Bapak Muksin, S.Sos (Staf Kec. Puspahiang)",
          note:
            "Ditugaskan sebagai Penjabat Sementara (PJS) untuk mengisi kekosongan pasca habisnya masa jabatan Bapak Suryana pada 30 Mei 2017."
        },
        {
          period: "2017 – 2023",
          name: "Bapak Suryana (Periode ke-2)",
          note:
            "Kembali terpilih pada Pilkades 2017 dan dilantik 18 Desember 2017 (hingga 18 Desember 2023) sehingga dapat melanjutkan program-program pada periode sebelumnya."
        },
        {
          period: "2023 – Sekarang",
          name: "Bapak Muksin, S.Sos",
          note:
            "Memenangkan Pilkades 2023 dan dilantik 18 Desember 2023. Melanjutkan program-program Kepala Desa sebelumnya yang belum tuntas."
        }
      ]
    },

    // 5a. LEMBAGA PENDIDIKAN - PAUD / KOBER
    {
      id: "pendidikan-paud",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Pendidikan Anak Usia Dini (Bagian 1 dari 2)",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "PAUD Nurul Iman & MDT",
        summary:
          "Layanan pendidikan anak usia dini di Desa Luyubakti serta enam Madrasah Diniyah Takmiliyah (MDT) yang aktif membina pendidikan keagamaan anak.",
        highlightsTitle: "Daftar 6 MDT Terdata",
        highlights: [
          { label: "MDT Al-Barokah", value: "Tika (0822 1757 1958)" },
          { label: "MDT Al-Ikhlas", value: "Yayan Indraguna (08128208 2812)" },
          { label: "MDT Al-Ihya", value: "Aj. Rasili (0853 2295 8765)" },
          { label: "MDT Nurul Iman Cicanir", value: "Cecep, S.Pd (0822 4055 4145)" },
          { label: "MDT Miftahul Huda", value: "Ibu Kokom (0852 2150 7870)" },
          { label: "MDT As-Shiddiqiyah", value: "Ust. Yana Suryana (0821 1928 5739)" }
        ]
      },
      profiles: [
        {
          number: "01",
          name: "PAUD Nurul Iman",
          shortInfo: [
            { label: "Jenjang", value: "PAUD / Kober" },
            { label: "Pengelola", value: "Ibu Reti" },
            { label: "Peserta Didik", value: "-" }
          ],
          description:
            "Lembaga Pendidikan Anak Usia Dini (PAUD) Nurul Iman yang melayani pembelajaran dasar dan pengenalan karakter anak usia dini di Desa Luyubakti.",
          contactBox: [
            { label: "Alamat", value: "Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya", full: true },
            { label: "NPSN", value: "69908183" },
            { label: "Nomor Telepon", value: "0852 2300 0832 (Ibu Reti)" },
            { label: "Email", value: "-" }
          ],
          notes: "Enam MDT aktif di desa juga tercatat pada panel ringkasan di sebelah kiri."
        }
      ]
    },

    // 5b. LEMBAGA PENDIDIKAN - TK / RA
    {
      id: "pendidikan-tk",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Taman Kanak-Kanak & RA (Bagian 2 dari 2)",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "TK & Raudhatul Athfal (RA)",
        summary:
          "Terdapat empat layanan TK/RA terdata di Desa Luyubakti sebagai pendidikan prasekolah sebelum memasuki jenjang Sekolah Dasar.",
        highlightsTitle: "Daftar TK / RA Terdata",
        highlights: [
          { label: "TK As-Salam", value: "Ibu Taryati (0823 2058 4449)" },
          { label: "RA Taman Harapan", value: "Ibu Dewi (-)" },
          { label: "RA Nurul Huda", value: "Ibu Kokom (0852 2150 7870)" },
          { label: "RA Nurul Iman", value: "-" }
        ]
      },
      profiles: [
        {
          number: "02",
          name: "TK As-Salam & 3 RA Desa Luyubakti",
          shortInfo: [
            { label: "Jenjang", value: "TK / RA" },
            { label: "Jumlah Lembaga", value: "4 Unit (1 TK, 3 RA)" }
          ],
          description:
            "Terdiri atas TK As-Salam (pengelola Ibu Taryati), RA Taman Harapan (Ibu Dewi), RA Nurul Huda (Ibu Kokom), dan RA Nurul Iman (-).",
          contactBox: [
            { label: "TK As-Salam", value: "0823 2058 4449 (Ibu Taryati)" },
            { label: "RA Nurul Huda", value: "0852 2150 7870 (Ibu Kokom)" },
            { label: "RA Taman Harapan", value: "Ibu Dewi (HP: -)" },
            { label: "RA Nurul Iman", value: "-" }
          ],
          notes: "Data alamat rinci per kampung, NPSN, dan jumlah peserta didik TK/RA disajikan sesuai informasi yang tersedia saat pendataan."
        }
      ]
    },

    // 6. PENDIDIKAN - SDN CILANGKAP
    {
      id: "pendidikan-sdn-cilangkap",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Sekolah Dasar Negeri",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "SDN Cilangkap",
        summary:
          "Salah satu sekolah dasar negeri tertua di Desa Luyubakti yang berdiri sejak 6 Juni 1964 di bawah naungan Kementerian Pendidikan dan Kebudayaan.",
        highlightsTitle: "Ringkasan Statistik",
        highlights: [
          { label: "Jenjang / Status", value: "SD / Negeri" },
          { label: "Akreditasi", value: "B" },
          { label: "Kepala Sekolah", value: "Dudung" },
          { label: "Jumlah Guru", value: "6 Guru" },
          { label: "Jumlah Siswa", value: "104 Siswa" }
        ]
      },
      profiles: [
        {
          number: "03",
          name: "SDN Cilangkap",
          shortInfo: [
            { label: "Jenjang", value: "SD (Negeri)" },
            { label: "Akreditasi", value: "B" },
            { label: "Berdiri", value: "6 Juni 1964" }
          ],
          description:
            "SDN Cilangkap resmi berdiri pada 6 Juni 1964 berdasarkan SK Pendirian nomor 161/prb/64 dan beroperasi dengan status akreditasi B. Kegiatan operasional dipimpin oleh Bapak Dudung sebagai Kepala Sekolah dengan pengelolaan data oleh operator Bapak Usep Setiadi.",
          facts: [
            { label: "Pimpinan & Operator", value: "Kepala Sekolah: Dudung • Operator: Usep Setiadi" },
            { label: "Pendidik & Siswa", value: "6 tenaga pendidik membimbing sekitar 104 siswa" }
          ],
          contactBox: [
            { label: "Alamat", value: "Jl. Raya Cilangkap, Luyubakti (sekitar area Pusparahayu), Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat 46472", full: true },
            { label: "NPSN", value: "20210643" },
            { label: "Nomor Telepon", value: "-" },
            { label: "Email", value: "sdncilangkappuspahiang@gmail.com" }
          ],
          notes: "Nomor telepon resmi sekolah belum tersedia."
        }
      ]
    },

    // 7. PENDIDIKAN - SDN MULYASARI
    {
      id: "pendidikan-sdn-mulyasari",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Sekolah Dasar Negeri",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "SDN Mulyasari",
        summary:
          "Sekolah dasar negeri di Kampung Cimedang yang mulai beroperasi sejak 4 Januari 1982 dengan 6 rombongan belajar.",
        highlightsTitle: "Ringkasan Statistik",
        highlights: [
          { label: "Jenjang / Status", value: "SD / Negeri" },
          { label: "Akreditasi", value: "C (SK 2019)" },
          { label: "Kepala Sekolah", value: "Heniawati, S.Pd" },
          { label: "Jumlah Guru", value: "5 Guru (80% PNS)" },
          { label: "Jumlah Siswa", value: "55 Siswa (24 L, 31 P)" }
        ]
      },
      profiles: [
        {
          number: "04",
          name: "SDN Mulyasari",
          shortInfo: [
            { label: "Jenjang", value: "SD (Negeri)" },
            { label: "Akreditasi", value: "C" },
            { label: "Jadwal", value: "Pagi / 6 Hari" }
          ],
          description:
            "Berdiri dan beroperasi sejak 4 Januari 1982 melalui SK Pendirian 642.2/848.TTNT/86 (SK Operasional 26) di bawah naungan Kemendikdasmen dengan Kepala Sekolah Heniawati, S.Pd. Tercatat memiliki akreditasi C (SK 763/BAN-SM/SK/2019 tertanggal 9 September 2019) dengan pasokan listrik PLN dan akses internet.",
          facts: [
            { label: "Tenaga Pendidik", value: "5 guru (100% berkualifikasi, 80% bersertifikasi, 80% PNS)" },
            { label: "Peserta Didik", value: "55 siswa (24 laki-laki, 31 perempuan) dalam 6 rombel" }
          ],
          contactBox: [
            { label: "Alamat", value: "Kp. Cimedang, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat", full: true },
            { label: "NPSN", value: "20210290" },
            { label: "Nomor Telepon", value: "082317476008" },
            { label: "Email", value: "sdnmulyasari20210290@gmail.com" }
          ],
          notes: "Kepala Sekolah: Heniawati, S.Pd • Luas lahan ±1.122 m²."
        }
      ]
    },

    // 8. PENDIDIKAN - SDN BUNISARI
    {
      id: "pendidikan-sdn-bunisari",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Sekolah Dasar Negeri",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "SDN Bunisari",
        summary:
          "Sekolah dasar negeri di Kampung Bunisari yang menerapkan Kurikulum SD Merdeka dengan penyelenggaraan pagi selama 5 hari sekolah.",
        highlightsTitle: "Ringkasan Statistik",
        highlights: [
          { label: "Jenjang / Status", value: "SD / Negeri" },
          { label: "Akreditasi", value: "B" },
          { label: "Kepala Sekolah", value: "Undang Abdul Latif" },
          { label: "Jumlah Guru", value: "6 Guru (100% Kualifikasi)" },
          { label: "Jumlah Siswa", value: "109 Siswa (59 L, 50 P)" }
        ]
      },
      profiles: [
        {
          number: "05",
          name: "SDN Bunisari",
          shortInfo: [
            { label: "Jenjang", value: "SD (Negeri)" },
            { label: "Akreditasi", value: "B" },
            { label: "Kurikulum", value: "SD Merdeka (5 Hari)" }
          ],
          description:
            "Mulai beroperasi sejak 3 Januari 1973 (TMT SK Operasional) dengan pembaruan SK Izin Operasional 800/3623/Disdik/2016. Dipimpin Kepala Sekolah Undang Abdul Latif dan operator Anita Rahayu, didukung 6 ruang kelas, 1 perpustakaan, listrik PLN 900 VA, serta akses internet.",
          facts: [
            { label: "Tenaga Pendidik", value: "6 guru (100% berkualifikasi, 83,33% bersertifikasi, 66,67% PNS)" },
            { label: "Peserta Didik", value: "109 siswa (59 laki-laki, 50 perempuan) dalam 6 rombel" }
          ],
          contactBox: [
            { label: "Alamat", value: "Kp. Bunisari, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat", full: true },
            { label: "NPSN", value: "20210519" },
            { label: "Nomor Telepon", value: "-" },
            { label: "Email", value: "bunisari.021@gmail.com" }
          ],
          notes: "Kepala Sekolah: Undang Abdul Latif • Luas lahan 1.734 m². Nomor telepon sekolah belum tersedia."
        }
      ]
    },

    // 9. PENDIDIKAN - SMP AS-SHIDDIQIYAH
    {
      id: "pendidikan-smp-asshiddiqiyah",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Sekolah Menengah Pertama",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "SMP As-Shiddiqiyah",
        summary:
          "Sekolah menengah pertama swasta di Kampung Citiwu di bawah naungan Yayasan AS-SHIDDIQIYAH dengan Kurikulum SMP Merdeka.",
        highlightsTitle: "Ringkasan Statistik",
        highlights: [
          { label: "Jenjang / Status", value: "SMP / Swasta" },
          { label: "Akreditasi", value: "B" },
          { label: "Kepala Sekolah", value: "Latip Usman" },
          { label: "Jumlah Guru", value: "11 Guru" },
          { label: "Jumlah Siswa", value: "94 Siswa (58 L, 36 P)" }
        ]
      },
      profiles: [
        {
          number: "06",
          name: "SMP As-Shiddiqiyah",
          shortInfo: [
            { label: "Jenjang", value: "SMP (Swasta)" },
            { label: "Akreditasi", value: "B" },
            { label: "Jadwal", value: "Pagi / 5 Hari" }
          ],
          description:
            "Bernaung di bawah Yayasan AS-SHIDDIQIYAH (SK C-374.HT.03.02-TH.2003; Pimpinan Yayasan Ina Reksy Yulian; Kepala Sekolah Latip Usman; Operator Ade Hadiana, S.IP). Memiliki 5 ruang kelas, 1 perpustakaan, listrik PLN 2.200 VA, serta lahan seluas 2.250 m².",
          facts: [
            { label: "Tenaga Pendidik", value: "11 guru (63,64% berkualifikasi standar, 36,36% tersertifikasi)" },
            { label: "Peserta Didik", value: "94 siswa (58 L, 36 P) terbagi dalam 5 rombel (rata-rata 19/rombel)" }
          ],
          contactBox: [
            { label: "Alamat", value: "Kp. Citiwu, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat", full: true },
            { label: "NPSN", value: "69914355" },
            { label: "Nomor Telepon", value: "0852-2223-9323" },
            { label: "Email", value: "asshiddiqiyah69914355@gmail.com (Yayasan: info@as-shiddiqiyah.sch.id)" }
          ],
          notes: "Kepala Sekolah: Latip Usman • Pimpinan Yayasan: Ina Reksy Yulian."
        }
      ]
    },

    // 10. PENDIDIKAN - MTS AL HIDAYAH SINDANGLENGO
    {
      id: "pendidikan-mts-alhidayah",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Madrasah Tsanawiyah",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "MTsS Al Hidayah Sindanglengo",
        summary:
          "Madrasah Tsanawiyah swasta di bawah naungan Kementerian Agama yang berada satu kompleks pendidikan dengan SMAS Al Hidayah dan PKBM Al-Hidayah.",
        highlightsTitle: "Ringkasan Lembaga",
        highlights: [
          { label: "Jenjang / Status", value: "MTs / Swasta" },
          { label: "Akreditasi", value: "B" },
          { label: "Berdiri", value: "1 Januari 1970" },
          { label: "Naungan", value: "Kemenag & Yayasan Al-Hidayah" },
          { label: "Operator", value: "Anwar" }
        ]
      },
      profiles: [
        {
          number: "07",
          name: "MTsS Al Hidayah Sindanglengo",
          shortInfo: [
            { label: "Jenjang", value: "Madrasah Tsanawiyah" },
            { label: "Akreditasi", value: "B" },
            { label: "Berdiri", value: "1 Januari 1970" }
          ],
          description:
            "MTsS Al Hidayah Sindanglengo bernaung di bawah Kementerian Agama dan Yayasan Al-Hidayah Sindanglengo. Berlokasi satu kompleks bersama SMAS Al Hidayah Puspahiang dan PKBM Al-Hidayah dengan penanggung jawab operator Bapak Anwar.",
          facts: [
            { label: "Satu Kompleks Yayasan", value: "Bersama SMAS Al Hidayah Puspahiang & PKBM Al-Hidayah" },
            { label: "Kepala Madrasah & Statistik", value: "Kepala Madrasah: - • Guru: - • Siswa: -" }
          ],
          contactBox: [
            { label: "Alamat", value: "Jl. Cicanir, Kp. Sindanglengo RT 001/RW 001, Dusun Mulyasari, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat", full: true },
            { label: "NPSN", value: "20278526" },
            { label: "Nomor Telepon", value: "0852-2313-4876 (kontak koordinasi satu yayasan)" },
            { label: "Email", value: "-" }
          ],
          notes: "Data disajikan sesuai informasi yang tersedia saat pendataan."
        }
      ]
    },

    // 11. PENDIDIKAN - SMAS AL HIDAYAH PUSPAHIANG
    {
      id: "pendidikan-sma-alhidayah",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Sekolah Menengah Atas",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "SMAS Al Hidayah Puspahiang",
        summary:
          "Satu-satunya jenjang SMA terdata di Desa Luyubakti, berdiri sejak 9 Juli 2001 di bawah Yayasan Al-Hidayah Sindanglengo.",
        highlightsTitle: "Ringkasan Statistik",
        highlights: [
          { label: "Jenjang / Status", value: "SMA / Swasta" },
          { label: "Akreditasi", value: "B" },
          { label: "Kepala Sekolah", value: "Aa Darunajat" },
          { label: "Jumlah Guru", value: "7 Guru (100% S1/D4)" },
          { label: "Jumlah Siswa", value: "93 Siswa (40 L, 53 P)" }
        ]
      },
      profiles: [
        {
          number: "08",
          name: "SMAS Al Hidayah Puspahiang",
          shortInfo: [
            { label: "Jenjang", value: "SMA (Swasta)" },
            { label: "Akreditasi", value: "B" },
            { label: "Kurikulum", value: "SMA Merdeka (Pagi/6 Hari)" }
          ],
          description:
            "Didirikan 9 Juli 2001 (SK 008/YPAH/2001, nama awal SMU Islam Al-Hidayah Puspahiang), memperoleh izin operasional 9 Juni 2003, dan pengesahan Kemenkumham 8 Oktober 2015. Dipimpin Kepala Sekolah Aa Darunajat di bawah Ketua Yayasan KH. Said Burhanudin. Berdiri di lahan 2.400 m² dengan 3 ruang kelas, 1 lab, listrik 2.200 VA, serta internet dedicated.",
          facts: [
            { label: "Pendidik & Kualifikasi", value: "7 guru (2 L, 5 P) • 100% S1/D4, 57,14% bersertifikat pendidik" },
            { label: "Siswa & Media Sosial", value: "93 siswa (40 L, 53 P), 6 rombel • IG @smasalhidayahpuspahiang" }
          ],
          contactBox: [
            { label: "Alamat", value: "Jl. Cicanir, Kp. Sindanglengo RT 01/RW 01, Dusun Mulyasari, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat 46472", full: true },
            { label: "NPSN", value: "20210748" },
            { label: "Nomor Telepon", value: "085223134876" },
            { label: "Email", value: "smaihidayahpsp@gmail.com (Yayasan: ponpesalhidayahsindanglengo@gmail.com)" }
          ],
          notes: "Kepala Sekolah: Aa Darunajat • Ketua Yayasan: KH. Said Burhanudin."
        }
      ]
    },

    // 12a. LEMBAGA KESEHATAN - PUSKESMAS
    {
      id: "kesehatan-puskesmas",
      type: "profiles",
      chapterId: "kesehatan",
      category: "Kesehatan",
      subLabel: "Bab 04 • Fasilitas Kesehatan Rujukan",
      left: {
        eyebrow: "Bab 04 • Lembaga Kesehatan",
        title: "Puskesmas Puspahiang",
        summary:
          "Pelayanan kesehatan tingkat pertama bagi warga Desa Luyubakti dilayani melalui Puskesmas induk kecamatan, yaitu Puskesmas Puspahiang.",
        highlightsTitle: "Informasi Layanan",
        highlights: [
          { label: "Puskesmas Rujukan", value: "Puskesmas Puspahiang" },
          { label: "Kapasitas Layanan", value: "Puskesmas Rawat Inap" },
          { label: "Nomor Telepon", value: "0265 2550118" }
        ]
      },
      profiles: [
        {
          number: "01",
          name: "Puskesmas Puspahiang",
          shortInfo: [
            { label: "Jenis", value: "Puskesmas Rawat Inap" },
            { label: "Layanan", value: "Layanan Dasar, KIA, Gizi" }
          ],
          description:
            "Puskesmas (Pusat Kesehatan Masyarakat) adalah fasilitas pelayanan kesehatan tingkat pertama milik pemerintah di tingkat kecamatan yang mengutamakan upaya promotif dan preventif. Dipimpin oleh seorang Kepala Puskesmas yang bertanggung jawab kepada Dinas Kesehatan Kabupaten/Kota.",
          contactBox: [
            { label: "Alamat", value: "Jl. Raya Puspahiang No. 7, Kecamatan Puspahiang, Kabupaten Tasikmalaya", full: true },
            { label: "Nomor Telepon", value: "0265 2550118" },
            { label: "Jam Layanan", value: "Senin–Sabtu, pukul 08.00–14.00 WIB" }
          ],
          notes: "Layanan utama meliputi Layanan Dasar, KIA, dan Gizi dengan kapasitas Puskesmas Rawat Inap."
        }
      ]
    },

    // 12b. LEMBAGA KESEHATAN - PUSTU
    {
      id: "kesehatan-pustu",
      type: "profiles",
      chapterId: "kesehatan",
      category: "Kesehatan",
      subLabel: "Bab 04 • Puskesmas Pembantu",
      left: {
        eyebrow: "Bab 04 • Lembaga Kesehatan",
        title: "Puskesmas Pembantu (Pustu)",
        summary:
          "Unit pelayanan kesehatan pembantu di tingkat desa yang berlokasi di Kp. Legokkapol RT 006/002 untuk memudahkan akses pemeriksaan dasar warga.",
        highlightsTitle: "Informasi Layanan",
        highlights: [
          { label: "Lokasi", value: "Kp. Legokkapol RT 006/002" },
          { label: "Petugas", value: "Matri Risman Suryadarma, A.Mk" },
          { label: "Jadwal Buka", value: "Tiap hari" }
        ]
      },
      profiles: [
        {
          number: "02",
          name: "Puskesmas Pembantu (Pustu) Luyubakti",
          shortInfo: [
            { label: "Jenis", value: "Pustu" },
            { label: "Petugas", value: "Matri Risman Suryadarma, A.Mk" }
          ],
          description:
            "Berada di pusat desa dekat Kantor Desa Luyubakti, tepatnya di Dusun Legok Kapol. Melayani pemeriksaan kesehatan dasar dan konsultasi warga Desa Luyubakti setiap hari di bawah penanganan petugas Matri Risman Suryadarma, A.Mk.",
          contactBox: [
            { label: "Alamat", value: "Kp. Legokkapol RT 006/002, Desa Luyubakti, Kec. Puspahiang", full: true },
            { label: "Nomor Telepon", value: "-" },
            { label: "Jam Layanan", value: "Umum & KIA: Senin–Sabtu (08.00–14.00)\nImunisasi Rutin: Setiap Selasa (09.00–12.00)\nKonseling Gizi: Setiap Kamis (10.00–12.00)", full: true }
          ],
          notes: "Tidak ada nomor telepon layanan resmi. Layanan meliputi Pemeriksaan Umum & KIA, Imunisasi Rutin, serta Konseling Gizi."
        }
      ]
    },

    // 13a. LEMBAGA KESEHATAN - POSYANDU
    {
      id: "kesehatan-posyandu",
      type: "profiles",
      compactCards: true,
      chapterId: "kesehatan",
      category: "Kesehatan",
      subLabel: "Bab 04 • Layanan Kesehatan Berbasis Masyarakat",
      left: {
        eyebrow: "Bab 04 • Lembaga Kesehatan",
        title: "6 Posyandu Desa Luyubakti",
        summary:
          "Layanan pemantauan tumbuh kembang balita, imunisasi, dan kesehatan warga yang digerakkan kader di enam titik Posyandu di seluruh dusun.",
        highlightsTitle: "Ketua Kader per Unit",
        highlights: [
          { label: "Posyandu Mulyasari I", value: "Suminar" },
          { label: "Posyandu Mulyasari II", value: "Oom" },
          { label: "Posyandu Karangsari", value: "Titing Surtini" },
          { label: "Posyandu Bunisari", value: "Dadah" },
          { label: "Posyandu Cilangkap I", value: "Herpina" },
          { label: "Posyandu Cilangkap II", value: "Maryati" }
        ]
      },
      profiles: [
        {
          number: "03",
          name: "Posyandu Desa Luyubakti",
          shortInfo: [
            { label: "Jumlah Unit", value: "6 Unit SK / 7 Titik Lapangan" },
            { label: "Kader", value: "5 orang per Posyandu" }
          ],
          description:
            "Tersebar di lima dusun Desa Luyubakti dengan 5 kader di tiap unit. Jadwal rutin bulanan berdasarkan pendataan lapangan:",
          facts: [
            { label: "Cilangkap I (dekat MDT Miftahul Huda)", value: "Dusun Cilangkap • Tgl 7 • 08.00–10.00" },
            { label: "Cilangkap II (kawasan SDN Cilangkap)", value: "Dusun Cilangkap • Tgl 15 • 10.00–11.00" },
            { label: "Posyandu Dangdeur", value: "Dusun Karangsari • Tgl 10 • 08.00–10.00" },
            { label: "Posyandu Cicanir", value: "Dusun Mulyasari • Tgl 10 • 10.00–11.00" },
            { label: "Posyandu Bunisari", value: "Dusun Bunisari • Tgl 5 • 08.00–10.00" },
            { label: "Cikuya Girang & Legok Kapol", value: "Mulyasari (Tgl 17, 10–11) • Karangsari (Tgl 12, 10–11)" }
          ],
          contactBox: [
            { label: "Cakupan Wilayah", value: "5 Dusun Desa Luyubakti, Kec. Puspahiang", full: true },
            { label: "Layanan", value: "Penimbangan Balita, Imunisasi, PMT, Lansia" },
            { label: "Jumlah Kader", value: "5 orang / unit Posyandu" }
          ],
          notes: "Konfirmasi Bidan Desa: perbedaan jumlah unit SK (6) dan titik lapangan (7) karena di dusun yang sama terdapat dua tempat Posyandu, tetapi yang terdata di SK hanya salah satu saja. Seluruh 7 foto titik Posyandu telah terpasang."
        }
      ]
    },

    // 14. UMKM - RINGKASAN PENDATAAN 11 UMKM
    {
      id: "umkm-ringkasan",
      type: "umkm-summary",
      chapterId: "umkm",
      category: "UMKM",
      subLabel: "Bab 05 • Gambaran Umum & 11 UMKM Terwawancara (Desember 2026)",
      left: {
        eyebrow: "Bab 05 • Ekonomi & UMKM",
        title: "Peta UMKM Desa Luyubakti",
        summary:
          "UMKM di Desa Luyubakti ada sekitar 125 UMKM yang terdata di desa. Dari jumlah tersebut, sebelas UMKM telah diwawancarai dan terbagi ke dalam tiga kelompok skala usaha.",
        highlightsTitle: "Temuan Utama & BUMDes",
        highlights: [
          { label: "UMKM Terdata di Desa", value: "Sekitar 125 UMKM" },
          { label: "BUMDes Anugrah", value: "BRI Link, Mollen, Sapi, Dagang" },
          { label: "Potensi Pertanian", value: "Padi, Manggis, Picung" },
          { label: "APBDes 2026", value: "Rp 1.055.760.972,-" },
          { label: "Dana Desa 2026", value: "Rp 338.273.000,-" }
        ]
      },
      groups: [
        {
          badge: "Skala Lebih Besar",
          title: "Pasar Luar Daerah",
          text: "Pengolahan picung (tonase), pengolahan kayu (per kubik), dan peternakan ayam pejantan bermitra perusahaan."
        },
        {
          badge: "Pangan Rumahan Mikro",
          title: "Produksi Camilan",
          text: "3 usaha keripik (Warta Jaya, Bu Eti & Keripik Sirkam), 1 camilan aci & sale (Ibu Suryatin), dan 2 pembuat opak ketan tradisional."
        },
        {
          badge: "Dagang & Jasa Lokal",
          title: "Layanan Warga",
          text: "Warung serba ada (Warung Kita) serta jasa bengkel sepeda dan sepeda motor (Bengkel KJM)."
        }
      ],
      summaryFindings: [
        {
          label: "Sumber Bahan Baku",
          text: "Mayoritas memanfaatkan hasil kebun atau petani sekitar (Cilangkap dan kebun sendiri), kecuali picung yang didatangkan dari beberapa kabupaten."
        },
        {
          label: "Saluran Pemasaran",
          text: "Usaha mikro mengandalkan titip warung serta pesanan kenalan dan WhatsApp, sedangkan usaha skala lebih besar menjangkau pasar antarkota."
        },
        {
          label: "Tantangan Produksi",
          text: "Kenaikan harga bahan baku dan plastik kemasan, pencatatan keuangan yang masih sederhana, serta minimnya regenerasi perajin muda pada usaha opak."
        }
      ],
      summaryNote:
        "UMKM di Desa Luyubakti ada sekitar 125 UMKM yang terdata di desa. Halaman-halaman berikutnya menampilkan profil lengkap 11 UMKM hasil wawancara lapangan."
    },

    // 15a. UMKM KELOMPOK 01/03 (BAGIAN 1/2) - PROFIL 01–02
    {
      id: "umkm-kelompok-1a",
      type: "profiles",
      chapterId: "umkm",
      category: "Usaha Lintas Daerah",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 01 / 03 (Hal. 1 dari 2)",
      left: {
        theme: "forest",
        eyebrow: "Kelompok 01 / 03 • Bagian 1",
        title: "Menjangkau luar daerah",
        summary:
          "Picung dan kayu sudah menjangkau pembeli lintas daerah. Halaman ini memuat dua usaha pengolahan berskala besar (Profil 01–02).",
        bigStat: {
          label: "Profil Usaha",
          value: "01–02",
          caption: "Picung diolah dalam skala tonase, sedangkan kayu dijual per kubik."
        }
      },
      rightEyebrow: "Profil 01–02",
      rightHeading: "Pengolahan picung & kayu",
      compactCards: true,
      profiles: [
        {
          number: "01",
          name: "Penampungan dan pengolahan picung",
          shortInfo: [
            { label: "Pemilik", value: "Suherman" },
            { label: "Berdiri", value: "Sejak 1986" },
            { label: "Tenaga Kerja", value: "15–40 pekerja, tergantung produksi" }
          ],
          description:
            "UMKM Pengolahan Picung merupakan usaha pengolahan picung menjadi bahan bumbu masakan yang berdiri sejak tahun 1986. Melibatkan 15–40 pekerja, produknya dipasarkan ke berbagai daerah di Indonesia dan berpotensi menembus pasar internasional.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H38C+8F5 Pusparahayu, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "081211305389" }
          ],
          notes: "Kendala: picung menghitam bila terlalu lama direndam & kendala pembayaran pembeli."
        },
        {
          number: "02",
          name: "Pengolahan kayu",
          shortInfo: [
            { label: "Pemilik", value: "Ibu Sovia Yunita" },
            { label: "Lama Usaha", value: "Sekitar 10–20 tahun" },
            { label: "Tenaga Kerja", value: "jumlah pekerja tidak dirinci (5 orang pekerja)" }
          ],
          description:
            "UMKM Pengolahan Kayu merupakan usaha yang memproduksi kaso, papan, kusen, dan bahan mebel. Telah berjalan sekitar 10–20 tahun dengan 5 orang pekerja. Produknya dipasarkan ke wilayah Bandung, Tasikmalaya, dan Garut dengan sistem penjualan per kubik.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H37C+GXW Pusparahayu, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "081223161706" }
          ],
          notes: "Kendala: bahan dari kebun jauh dari jalan, upah mahal, serta belum memiliki buku kas harian."
        }
      ]
    },

    // 15b. UMKM KELOMPOK 01/03 (BAGIAN 2/2) - PROFIL 03
    {
      id: "umkm-kelompok-1b",
      type: "profiles",
      chapterId: "umkm",
      category: "Usaha Lintas Daerah",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 01 / 03 (Hal. 2 dari 2)",
      left: {
        theme: "forest",
        eyebrow: "Kelompok 01 / 03 • Bagian 2",
        title: "Peternakan kemitraan",
        summary:
          "Peternakan ayam pejantan mengandalkan kemitraan perusahaan untuk pemasaran melalui bandar, sekaligus melayani pembelian eceran warga.",
        bigStat: {
          label: "Profil Usaha",
          value: "03",
          caption: "Dikelola oleh 2 orang pekerja dengan masa pemeliharaan sekitar 60 hari."
        }
      },
      rightEyebrow: "Profil 03",
      rightHeading: "Peternakan ayam pejantan",
      profiles: [
        {
          number: "03",
          name: "Peternakan ayam pejantan",
          shortInfo: [
            { label: "Pemilik", value: "PT NANDA BERKAH" },
            { label: "Lama Usaha", value: "Sekitar 2 tahun" },
            { label: "Tenaga Kerja", value: "2 pekerja" },
            { label: "Kapasitas Kandang", value: "12.000 ayam pejantan" }
          ],
          description:
            "UMKM Peternakan Ayam Pejantan merupakan usaha peternakan yang telah berjalan sekitar 2 tahun dan bermitra dengan PT Berkah Indonesia. Dikelola oleh 2 orang pekerja, hasil ternak dipasarkan melalui bandar lewat kantor mitra serta melayani pembelian langsung dalam jumlah kecil.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H38J+HH4 Luyubakti, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "-" }
          ],
          notes: "Kendala: penyakit (flu) saat hujan & pergantian cuaca. Kapasitas kandang 12.000 ayam pejantan."
        }
      ]
    },

    // 16a. UMKM KELOMPOK 02/03 BAGIAN I (HAL. 1/2) - PROFIL 04–05
    {
      id: "umkm-kelompok-2a-1",
      type: "profiles",
      chapterId: "umkm",
      category: "Pangan Rumahan",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 02 / 03 • Bagian I (Hal. 1 dari 3)",
      left: {
        theme: "terracotta",
        eyebrow: "Kelompok 02 / 03 • Bagian I",
        title: "Camilan & pangan rumahan",
        summary:
          "Dua usaha keripik rumahan mengolah hasil kebun lokal yang dipasarkan ke warung sekitar dan melalui pesanan.",
        bigStat: {
          label: "Profil Usaha",
          value: "04–05",
          caption: "Mengolah bahan hasil kebun sekitar Desa Luyubakti dengan harga eceran terjangkau."
        }
      },
      rightEyebrow: "Profil 04–05",
      rightHeading: "Usaha keripik & sale",
      compactCards: true,
      profiles: [
        {
          number: "04",
          name: "Keripik Warta Jaya (Karta Jaya)",
          shortInfo: [
            { label: "Pemilik", value: "Warda" },
            { label: "Lama Usaha", value: "Sekitar 2 tahun" },
            { label: "Tenaga Kerja", value: "Pekerja sedikit (mikro)" }
          ],
          description:
            "Memproduksi keripik talas, singkong, dan pisang dengan pemasaran ke warung dan pesanan (harga eceran sekitar Rp700–Rp1.000/bungkus). Sudah memiliki merek, logo, dan label halal pada kemasan.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H33F+V6Q Pusparahayu, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "082248510713" }
          ],
          notes:
            "Kendala: kayu bakar sulit & plastik kemasan mahal; dulu pernah ada varian rasa tambahan, namun karena bahan mahal kini hanya memproduksi 2 varian saja."
        },
        {
          number: "05",
          name: "Keripik dan Sale Bu Eti (C3: Cemal Cemil Cikuya)",
          shortInfo: [
            { label: "Merek", value: "C3 (Cemal Cemil Cikuya)" },
            { label: "Berdiri", value: "Sejak 2018" },
            { label: "Tenaga Kerja", value: "Dikerjakan sendiri" },
            { label: "Pemasaran", value: "Warung dan pesanan" }
          ],
          description:
            "Usaha keripik dan sale yang beroperasi sejak 2018 dengan merek C3 (Cemal Cemil Cikuya) untuk produk kemasannya.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H39P+243 Luyubakti, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "085285442263" }
          ],
          notes: "Kendala: kemasan masih menggunakan plastik polos."
        }
      ]
    },

    // 16b. UMKM KELOMPOK 02/03 BAGIAN I (HAL. 2/3) - PROFIL 06
    {
      id: "umkm-kelompok-2a-2",
      type: "profiles",
      chapterId: "umkm",
      category: "Pangan Rumahan",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 02 / 03 • Bagian I (Hal. 2 dari 3)",
      left: {
        theme: "terracotta",
        eyebrow: "Kelompok 02 / 03 • Bagian I",
        title: "Camilan aci & sale pisang",
        summary:
          "Usaha pangan mikro yang dikerjakan secara mandiri dengan menitipkan produk ke warung-warung sekitar dan melayani pesanan.",
        bigStat: {
          label: "Profil Usaha",
          value: "06",
          caption: "Berproduksi sekitar 10 tahun secara mandiri tanpa tenaga kerja tambahan."
        }
      },
      rightEyebrow: "Profil 06",
      rightHeading: "Camilan aci (moring) & sale",
      profiles: [
        {
          number: "06",
          name: "Camilan Aci (Moring) dan Sale Ibu Suryatin",
          shortInfo: [
            { label: "Merek", value: "Moring Adilanceuk" },
            { label: "Lama Usaha", value: "Sekitar 10 tahun" },
            { label: "Tenaga Kerja", value: "Dikerjakan sendiri" }
          ],
          description:
            "Usaha pangan mikro bermerek Moring Adilanceuk yang dikerjakan secara mandiri selama sekitar 10 tahun dengan produk camilan aci (moring) dan sale pisang yang dititipkan ke warung dan melayani pesanan.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H38Q+HJX Luyubakti, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "085224435474" }
          ],
          notes: "Kendala: harga bahan baku naik & penjualan sepi; perlu penguatan kemasan label dan pemasaran digital."
        }
      ]
    },

    // 16c. UMKM KELOMPOK 02/03 BAGIAN I (HAL. 3/3) - PROFIL 07 (KERIPIK SIRKAM)
    {
      id: "umkm-kelompok-2a-3",
      type: "profiles",
      chapterId: "umkm",
      category: "Pangan Rumahan",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 02 / 03 • Bagian I (Hal. 3 dari 3)",
      left: {
        theme: "terracotta",
        eyebrow: "Kelompok 02 / 03 • Bagian I",
        title: "Keripik sirkam kemasan",
        summary:
          "Usaha camilan rumahan yang dikerjakan bersama keluarga dengan produk keripik sirkam varian rasa berlabel kemasan dan sistem pemesanan melalui WhatsApp.",
        bigStat: {
          label: "Profil Usaha",
          value: "07",
          caption: "Berjualan sekitar 1 tahun dengan harga Rp10.000 per kemasan."
        }
      },
      rightEyebrow: "Profil 07",
      rightHeading: "Keripik Sirkam (Jawerku)",
      profiles: [
        {
          number: "07",
          name: "Keripik Sirkam",
          shortInfo: [
            { label: "Produk", value: "Keripik sirkam varian rasa" },
            { label: "Harga", value: "Rp10.000" },
            { label: "Lama Usaha", value: "1 tahun" },
            { label: "Tenaga Kerja", value: "Sendiri & orang tua" }
          ],
          description:
            "Usaha produksi keripik sirkam varian rasa yang dikerjakan sendiri bersama orang tua selama satu tahun. Bahan baku dibeli dari warung atau pasar. Produk dijual dengan harga Rp10.000 dalam kemasan berlabel (Keripik SIRKAM Jawerku) dengan sistem pemesanan hanya melalui japri WhatsApp.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "Kp. Cilangkap RT 016 / RW 004, Dusun Cilangkap II" },
            { label: "Nomor WA", value: "082121812465" }
          ],
          notes: "Ciri khas: keripik sirkam berlabel kemasan (Jawerku); pemesanan hanya melalui japri WA. Bahan baku beli dari warung/pasar."
        }
      ]
    },

    // 17a. UMKM KELOMPOK 02/03 BAGIAN II (HAL. 1/2) - PROFIL 08
    {
      id: "umkm-kelompok-2b-1",
      type: "profiles",
      chapterId: "umkm",
      category: "Opak Tradisional",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 02 / 03 • Bagian II (Hal. 1 dari 2)",
      left: {
        theme: "terracotta",
        eyebrow: "Kelompok 02 / 03 • Bagian II",
        title: "Menjaga tradisi opak ketan",
        summary:
          "Dua pembuat opak tradisional masih berproduksi sendiri. Pekerjaan menumbuk ketan berat, sementara penerus usaha sulit ditemukan.",
        bigStat: {
          label: "Tahun Usaha",
          value: "> 10",
          caption: "Opak Ibu Rodiyah telah dipasarkan hingga grosir Cicalengka dan toko oleh-oleh."
        }
      },
      rightEyebrow: "Profil 08",
      rightHeading: "Opak asin & manis",
      profiles: [
        {
          number: "08",
          name: "Opak Ibu Rodiyah",
          shortInfo: [
            { label: "Lama Usaha", value: "Lebih dari 10 tahun" },
            { label: "Tenaga Kerja", value: "dikerjakan sendiri" }
          ],
          description:
            "UMKM Opak Ibu Rodiyah merupakan usaha produksi opak ketan dengan varian rasa asin dan manis, serta sesekali memproduksi wajit. Telah berjalan lebih dari 10 tahun dengan proses produksi mandiri. Produknya dipasarkan melalui warung, grosir di Cicalengka, pasar, dan toko oleh-oleh.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H3FF+PMF Luyubakti, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "-" }
          ],
          notes: "Tenaga terbatas, volume kecil, produksi menunggu pesanan."
        }
      ]
    },

    // 17b. UMKM KELOMPOK 02/03 BAGIAN II (HAL. 2/2) - PROFIL 09 + REGENERASI
    {
      id: "umkm-kelompok-2b-2",
      type: "profiles",
      chapterId: "umkm",
      category: "Opak Tradisional",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 02 / 03 • Bagian II (Hal. 2 dari 2)",
      left: {
        theme: "terracotta",
        eyebrow: "Kelompok 02 / 03 • Bagian II",
        title: "Warisan kuliner 32 tahun",
        summary:
          "Resep turun-temurun opak ketan tradisional bertahan lebih dari tiga dekade, meski menghadapi tantangan beratnya proses menumbuk ketan.",
        bigStat: {
          label: "Tahun, Kira-Kira",
          value: "32",
          caption: "Perkiraan lama usaha Opak Ibu Suryani menurut laporan pendataan."
        }
      },
      rightEyebrow: "Profil 09",
      rightHeading: "Opak Ibu Suryani & regenerasi",
      profiles: [
        {
          number: "09",
          name: "Opak Ibu Suryani",
          shortInfo: [
            { label: "Lama Usaha", value: "Sekitar 32 tahun" },
            { label: "Tenaga Kerja", value: "dikerjakan sendiri" }
          ],
          description:
            "UMKM Opak Ibu Suryani merupakan usaha produksi opak ketan tradisional dengan varian rasa asin dan manis. Berdiri sekitar 32 tahun dengan resep turun-temurun dan proses produksi mandiri. Pemasaran dilakukan melalui pesanan acara dan oleh-oleh melalui WhatsApp.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H35G+WH7 Pusparahayu, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "085314567703" }
          ],
          notes: "Menumbuk ketan terasa berat, harga bahan mahal, dan produksi hanya sesekali."
        }
      ],
      pageNote: {
        title: "Regenerasi",
        text: "Laporan mencatat rendahnya minat anak muda untuk meneruskan produksi opak tradisional."
      }
    },

    // 18. UMKM KELOMPOK 03/03 - PROFIL 10–11
    {
      id: "umkm-kelompok-3",
      type: "profiles",
      chapterId: "umkm",
      category: "Dagang & Jasa Lokal",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 03 / 03",
      left: {
        theme: "slate",
        eyebrow: "Kelompok 03 / 03",
        title: "Usaha dagang & jasa lokal",
        summary:
          "Dua usaha lokal melayani kebutuhan harian dan mobilitas warga Desa Luyubakti secara langsung, yaitu warung serba ada dan bengkel sepeda/sepeda motor.",
        bigStat: {
          label: "Profil Usaha",
          value: "02",
          caption: "Melayani transaksi eceran warga serta perbaikan kendaraan harian."
        }
      },
      rightEyebrow: "Profil 10–11",
      rightHeading: "Warung & bengkel",
      compactCards: true,
      profiles: [
        {
          number: "10",
          name: "Warung Kita",
          shortInfo: [
            { label: "Lama Usaha", value: "Sekitar 10 tahun (warung utama)" },
            { label: "Tenaga Kerja", value: "Sekitar 2 orang" }
          ],
          description:
            "Usaha dagang lokal yang menyediakan sembako, pupuk, dan layanan jasa dengan sistem penjualan eceran bagi warga sekitar Desa Luyubakti.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H34F+6H4 Pusparahayu, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "-" }
          ],
          notes: "Kendala usaha belum ditanyakan pada wawancara awal."
        },
        {
          number: "11",
          name: "Bengkel KJM",
          shortInfo: [
            { label: "Lama Usaha", value: "Sekitar 10 tahun" },
            { label: "Layanan", value: "Bengkel sepeda dan sepeda motor" }
          ],
          description:
            "Bengkel lokal yang melayani perbaikan sepeda dan sepeda motor dengan pelanggan yang datang langsung ke lokasi usaha.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H37G+HJ4 Pusparahayu, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "-" }
          ],
          notes: "Kendala: listrik sering padam dan jumlah pelanggan tidak menentu."
        }
      ]
    },

    // 25a. FASILITAS DESA - KANTOR DESA
    {
      id: "fasilitas-kantor",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Pemerintahan Desa",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Kantor Desa Luyubakti",
        summary:
          "Pusat pelayanan administrasi kependudukan, pemerintahan desa, dan ruang musyawarah warga yang berlokasi di Kp. Legokkapol RT 006/002.",
        highlightsTitle: "Struktur Inti & Jadwal",
        highlights: [
          { label: "Kepala Desa", value: "Muksin, S.Sos" },
          { label: "Sekretaris Desa", value: "Daryanto, S.Kom" },
          { label: "Senin – Kamis", value: "07.30 – 15.30 WIB" },
          { label: "Jum'at", value: "07.30 – 16.00 WIB" }
        ]
      },
      profiles: [
        {
          number: "01",
          name: "Kantor Desa Luyubakti",
          shortInfo: [
            { label: "Fungsi", value: "Pusat Pemerintahan & Layanan Administrasi Warga" },
            { label: "Status", value: "Aktif" }
          ],
          description:
            "Melayani administrasi kependudukan dan pemerintahan desa. Perangkat inti meliputi Kaur Keuangan (Wini Sukandani, A.Md), Kaur TU & Umum (Abdullah Starsky, ST), Kaur Perencanaan (Tatang), Kasi Pemerintahan (Yayan Indraguna), Kasi Pelayanan (Cecep Apip Munawar, SP), Kasi Kesejahteraan (Rudi Gunawan), serta Staf Desa (Daryana).",
          contactBox: [
            { label: "Alamat", value: "Kp. Legokkapol RT 006/002, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya 46472" },
            { label: "Kontak Resmi", value: "luyubakti@gmail.com • www.luyubakti.desa.id" }
          ],
          notes: "Jam layanan: Senin–Kamis pukul 07.30–15.30 WIB • Jum'at pukul 07.30–16.00 WIB."
        }
      ]
    },

    // 25b. FASILITAS DESA - MASJID
    {
      id: "fasilitas-masjid",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Sarana Ibadah",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Masjid & Sarana Ibadah",
        summary:
          "Desa Luyubakti memiliki 11 DKM masjid yang tersebar di seluruh lima dusun serta 23 mushola untuk kegiatan ibadah dan pengajian warga.",
        highlightsTitle: "Rekap Sarana Ibadah",
        highlights: [
          { label: "Masjid / DKM", value: "11 DKM Terdata" },
          { label: "Mushola", value: "23 Buah (via Kawil)" },
          { label: "Mulyasari", value: "3 DKM (Al-Barokah, Al-Huda, Nurul Iman)" },
          { label: "Karangsari", value: "3 DKM (Al-Ittihad, As-Salam, Al-Ikhlas)" },
          { label: "Bunisari & Cilangkap", value: "3 DKM Bunisari • 2 DKM Cilangkap" }
        ]
      },
      profiles: [
        {
          number: "02",
          name: "11 DKM Masjid & 23 Mushola",
          shortInfo: [
            { label: "Fungsi", value: "Pusat Ibadah, Pengajian & Kegiatan Keagamaan" },
            { label: "Total", value: "11 Masjid DKM • 23 Mushola" }
          ],
          description:
            "Mulyasari: Al-Barokah (Cikuyagirang, Endang), Al-Huda (Citipung, Endang), Nurul Iman (Cicanir, Ruhiat). Karangsari: Al-Ittihad (Cikuya, Rohman), As-Salam (Legokkapol, Endi), Al-Ikhlas (Cukcrukan, Ahid). Bunisari: Nurul Huda (Nangkabeurit, Samsu), Al-Hidayah (Citiwu, Yaya), Nurul Huda (Cibengang, Soleh). Cilangkap I: Miftahul Huda (Yogi). Cilangkap II: Nurul Iman (Enjang Kusmana).",
          contactBox: [
            { label: "Cakupan", value: "5 Dusun Desa Luyubakti, Kec. Puspahiang" },
            { label: "Mushola (23 Buah)", value: "Koordinasi via Kepala Wilayah (Kawil) masing-masing" }
          ],
          notes: "Seluruh nama DKM dan Ketua DKM terkonfirmasi oleh Sekretaris Desa Luyubakti."
        }
      ]
    },

    // 26a. FASILITAS DESA - LAPANGAN DESA
    {
      id: "fasilitas-lapangan",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Sarana Olahraga & Ruang Terbuka",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Lapangan Desa",
        summary:
          "Ruang terbuka publik untuk kegiatan olahraga, upacara peringatan hari besar, serta acara kemasyarakatan warga Desa Luyubakti.",
        highlightsTitle: "Lokasi Lapangan",
        highlights: [
          { label: "Lapang Sepak Bola", value: "2 Buah" },
          { label: "Lokasi 1", value: "Kp. Cimedang" },
          { label: "Lokasi 2", value: "Kp. Cilangkap" }
        ]
      },
      profiles: [
        {
          number: "03",
          name: "Lapang Sepak Bola Desa (2 Unit)",
          shortInfo: [
            { label: "Fungsi", value: "Kegiatan Olahraga, Upacara & Acara Kemasyarakatan" },
            { label: "Jumlah", value: "2 Lapang Sepak Bola" }
          ],
          description:
            "Desa Luyubakti memiliki dua lapang sepak bola yang berlokasi di Kampung Cimedang dan Kampung Cilangkap untuk mendukung kegiatan olahraga dan kemasyarakatan.",
          contactBox: [
            { label: "Alamat", value: "Kp. Cimedang & Kp. Cilangkap, Desa Luyubakti" },
            { label: "Pengelola", value: "-" }
          ],
          notes: "Dua lapang sepak bola aktif digunakan untuk kegiatan olahraga, upacara, dan acara kemasyarakatan warga."
        }
      ]
    },

    // 26b. FASILITAS DESA - PASAR & FASILITAS UMUM
    {
      id: "fasilitas-pasar",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Ekonomi & Fasilitas Umum Lainnya",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Pasar & Fasilitas Umum",
        summary:
          "Desa Luyubakti tidak memiliki pasar desa permanen, namun ditunjang Balai Pertemuan, Poskamling di setiap RT, serta sarana air bersih di setiap RT.",
        highlightsTitle: "Fasilitas Umum Desa",
        highlights: [
          { label: "Pasar Desa", value: "Tidak Ada" },
          { label: "Balai Pertemuan", value: "Ada (samping Kantor Desa)" },
          { label: "Poskamling & Air Bersih", value: "Ada di setiap RT (22 RT)" }
        ]
      },
      profiles: [
        {
          number: "04",
          name: "Sarana Umum Desa Luyubakti",
          shortInfo: [
            { label: "Pasar Desa", value: "Tidak Ada" },
            { label: "Balai Pertemuan", value: "Samping Kantor Desa" }
          ],
          description:
            "Fasilitas umum yang tersedia meliputi Balai Pertemuan di samping Kantor Desa, Poskamling di seluruh 22 RT, serta sarana air bersih yang menjangkau tiap RT.",
          contactBox: [
            { label: "Balai Pertemuan", value: "Samping Kantor Desa (Kp. Legokkapol RT 006/002)" },
            { label: "Poskamling & Air Bersih", value: "Tersebar di setiap RT (22 RT)" }
          ],
          notes: "Ketersediaan fasilitas terkonfirmasi oleh Sekretaris Desa Luyubakti."
        }
      ]
    },

    // 27. DOKUMENTASI - GALERI 2x3
    {
      id: "dokumentasi",
      type: "gallery",
      chapterId: "dokumentasi",
      category: "Dokumentasi",
      subLabel: "Bab 07 • Galeri Kegiatan & Potensi Desa (Grid 2×3)",
      left: {
        eyebrow: "Bab 07 • Dokumentasi",
        title: "Galeri Foto Desa Luyubakti",
        summary:
          "Dokumentasi visual kegiatan pemerintahan desa, proses belajar di sekolah, aktivitas produksi UMKM, serta potret kehidupan masyarakat Desa Luyubakti tahun 2026.",
        highlightsTitle: "Panduan Pengisian Foto",
        highlights: [
          { label: "Tata Letak", value: "Grid 2 × 3 (6 Foto Utama)" },
          { label: "Format Disarankan", value: "JPG / PNG Lanskap" },
          { label: "Kelengkapan", value: "Judul, Keterangan & Tanggal" }
        ]
      },
      photos: [
        {
          number: "Foto 01",
          image: "foto-halaman-28.jpg",
          caption: "Tampak depan Kantor Desa Luyubakti sebagai pusat pelayanan warga.",
          date: "Desember 2026"
        },
        {
          number: "Foto 02",
          image: "foto-galeri-02.jpg",
          caption: "Kegiatan belajar mengajar di SDN Bunisari dengan tema EDUKARA.",
          date: "17 Desember 2026"
        },
        {
          number: "Foto 03",
          image: "foto-galeri-03.jpg",
          caption: "Aktivitas pengolahan picung oleh pelaku UMKM lokal.",
          date: "11 Desember 2026"
        },
        {
          number: "Foto 04",
          image: "foto-galeri-04.jpg",
          caption: "Proses produksi keripik, camilan, dan opak ketan tradisional.",
          date: "11 Desember 2026"
        },
        {
          number: "Foto 05",
          image: "foto-galeri-05.jpg",
          caption: "Kegiatan pelayanan kesehatan di Posyandu Legok Kapol.",
          date: "12 Desember 2026"
        },
        {
          number: "Foto 06",
          image: "foto-galeri-06.jpg",
          caption: "Kegiatan senam bersama ibu-ibu kader Dangdeur.",
          date: "19 Desember 2026"
        }
      ]
    },

    // 27b. DOKUMENTASI PESERTA KKN 99 LUYUBAKTI - FOTO UTAMA (BERSAMA)
    {
      id: "kkn-foto-bersama",
      type: "kkn-group",
      chapterId: "dokumentasi",
      category: "KKN 99 Luyubakti",
      subLabel: "Bab 07 • Dokumentasi Peserta KKN 99 (Desember 2026)",
      left: {
        theme: "forest",
        eyebrow: "KKN 99 • Universitas Siliwangi",
        title: "Peserta KKN 99 Desa Luyubakti",
        summary:
          "Dokumentasi kebersamaan 18 mahasiswa Kuliah Kerja Nyata (KKN) Kelompok 99 Universitas Siliwangi di Desa Luyubakti, Kecamatan Puspahiang, pada Desember 2026.",
        highlightsTitle: "Ringkasan Tim",
        highlights: [
          { label: "Kelompok", value: "KKN 99 Desa Luyubakti" },
          { label: "Perguruan Tinggi", value: "Universitas Siliwangi" },
          { label: "Jumlah Anggota", value: "18 Orang" },
          { label: "Periode", value: "Desember 2026" }
        ]
      },
      groupPhoto: {
        image: "foto-kkn-bersama.jpg",
        title: "Foto Bersama Peserta KKN 99 Luyubakti",
        caption: "Foto bersama seluruh 18 anggota KKN 99 Universitas Siliwangi di Desa Luyubakti, Kecamatan Puspahiang, Kabupaten Tasikmalaya.",
        date: "Desember 2026",
        location: "Desa Luyubakti, Kec. Puspahiang",
        note: "Kami, mahasiswa KKN 99 Universitas Siliwangi, mengucapkan terima kasih kepada Pemerintah Desa Luyubakti, para tokoh masyarakat, dan seluruh warga atas sambutan, bimbingan, serta dukungan yang diberikan. Semoga silaturahmi yang telah terjalin tetap terjaga meskipun masa pengabdian kami telah berakhir."
      }
    },

    // 27c. ANGGOTA KKN 99 (01-18, 5 SPREAD LEGA)
    {
      "id": "kkn-anggota-1",
      "type": "kkn-members",
      "chapterId": "dokumentasi",
      "category": "KKN 99 Luyubakti",
      "subLabel": "Bab 07 • Profil Anggota KKN 99 (Bagian 1 dari 5 • 01-02)",
      "left": {
        "theme": "forest",
        "eyebrow": "Anggota 01-02 • Desember 2026",
        "title": "Tim KKN 99 Luyubakti",
        "summary": "Profil anggota KKN 99 Universitas Siliwangi (01-02) meliputi foto, nama, jabatan, jurusan, asal daerah, serta pesan dan kesan selama mengabdi di Desa Luyubakti.",
        "bigStat": {
          "label": "Halaman Anggota",
          "value": "01-02",
          "caption": "Dari total 18 anggota KKN 99 Desa Luyubakti (Desember 2026)."
        }
      },
      "members": [
        {
          "number": "01",
          "photo": "foto-kkn-01.jpg",
          "name": "Rafi Syahran Ramadhan",
          "role": "Koordinator Desa (Kordes)",
          "major": "Pendidikan Jasmani",
          "origin": "Garut, Tarogong Kidul",
          "message": "Kesan: KKN ini bukan cuma soal pengabdian, tapi soal belajar survive bareng temen-temen, susah air jadi cerita yang paling nggak akan terlupakan karena setiap hari kami harus hemat-hematan air sampe kita nyebar untuk sekedar mandi,nyuci dll di tetangga ataupun di mesjid. Kami belajar saling ngerti, saling bantu, dan saling menguatkan pas lagi sama-sama lelah, teman-teman yang awalnya cuma rekan satu kelompok, pelan-pelan berubah jadi keluarga. Ketawa bareng, masak bareng, begadang nyusun program bareng, sampai ngeluh bareng soal air, semua jadi kenangan yang berharga. Terima kasih untuk teman-teman seperjuangan dan masyarakat Luyubakti yang sudah menerima kami dengan hangat. Pesan: Semoga silaturahmi kita tetap terjaga meski KKN sudah selesai, dan kita semua sukses di jalan masing-masing."
        },
        {
          "number": "02",
          "photo": "foto-kkn-02.jpg",
          "name": "Syahal Hibatullah",
          "role": "Wakil Koordinator Desa (Wakordes)",
          "major": "Pendidikan Jasmani",
          "origin": "Garut",
          "message": "Kesan: jujur, nggak pernah kebayang KKN di desa ini, nggak pernah kebayang juga teman-teman KKN bisa seseru ini. Terus tinggal di posko yang jauh dari warga dan jauh ke mana-mana, terutama dengan kondisi posko yang berada di tengah hutan dan terkadang harus kesulitan air. Awalnya mungkin terasa berat dan banyak hal yang harus disesuaikan, tapi ternyata semua itu justru menjadi bagian dari cerita yang paling berkesan. Nggak pernah ada hari yang benar-benar sepi, selalu ada aja hal yang bisa ditertawakan, selalu ada cerita, dan selalu ada tingkah masing-masing yang bikin suasana posko jadi hidup. Kalau dipikir-pikir, mungkin yang membuat KKN ini menyenangkan bukan karena tempatnya, tapi karena orang-orang yang ada di dalamnya. Senang rasanya bisa dipertemukan dan menghabiskan waktu 30 hari bersama orang-orang sehebat dan seseru kalian. Maafkan juga jikalau ada perilaku dan kata-kata yang menyinggung kalian guysss Pesan: Semoga setelah KKN ini selesai, hubungan kita nggak ikut selesai. Jangan sampai yang dulunya setiap hari ketemu, bercanda, makan bareng, dan cerita apa saja, setelah pulang justru jadi saling asing. Kita mungkin akan kembali ke kesibukan masing-masing, tapi semoga tetap ada waktu untuk sekadar menyapa dan menanyakan kabar. Terima kasih sudah menjadi bagian dari cerita saya. Kalau suatu saat nanti kita mengingat Luyubakti, semoga yang teringat bukan Cuma sulitnya air, jauhnya posko, atau lelahnya menjalankan program kerja, tapi juga tawa, kebersamaan, dan betapa bahagianya kita pernah ada di tempat ini bersama-sama."
        }
      ]
    },

    {
      "id": "kkn-anggota-2",
      "type": "kkn-members",
      "chapterId": "dokumentasi",
      "category": "KKN 99 Luyubakti",
      "subLabel": "Bab 07 • Profil Anggota KKN 99 (Bagian 2 dari 5 • 03-06)",
      "left": {
        "theme": "forest",
        "eyebrow": "Anggota 03-06 • Desember 2026",
        "title": "Tim KKN 99 Luyubakti",
        "summary": "Profil anggota KKN 99 Universitas Siliwangi (03-06) meliputi foto, nama, jabatan, jurusan, asal daerah, serta pesan dan kesan selama mengabdi di Desa Luyubakti.",
        "bigStat": {
          "label": "Halaman Anggota",
          "value": "03-06",
          "caption": "Dari total 18 anggota KKN 99 Desa Luyubakti (Desember 2026)."
        }
      },
      "members": [
        {
          "number": "03",
          "photo": "foto-kkn-03.jpg",
          "name": "Wina Nuralvia",
          "role": "Sekretaris I",
          "major": "Pendidikan Biologi",
          "origin": "Puspahiang, Tasikmalaya",
          "message": "Kesan: Sangat berkesan, udah gabisa berword-word, kalian semua temen terbaikku best bgt lop u syg cinta sehat” semuanya, lancar segala halnya. Pesan: Jangan lupa kita pernah bareng” selama 1 bulan demi luyubakti jaya."
        },
        {
          "number": "04",
          "photo": "foto-kkn-04.jpg",
          "name": "Cantika Anggita Putri",
          "role": "Sekretaris II",
          "major": "Kesehatan Masyarakat",
          "origin": "Jakarta Timur",
          "message": "Kesan: awalnya ngerasa takut gaakan nyambung sama kalian, takut gaakan sreg satu atap sama org yang gapernah kita ngobrol atau kenal lama sebelumnya, taunya selama ini karma belum kenal aja, ternyata seseru ini bareng kalian, banyak ketawanya, banyak tingkahnya, banyak banget coree nyaa, seneng selamaa sebulan inii kerja bareng kkn luyubakti, walaupun memang dari segi air kita harus rebutan, tapi untuk segalaa pikiran tetep nyatu, ga banyak berantem, banyaak bangeet kenangan yg walaupun cumaa sebentar ini yang bisaa kita kenangg terus. Pesan: abis KKN beres harus tetep adaaa ngumpul dikitt yaww jangan karna KKN udah kitaa juga udaah, selamaat abis inii mam rampus dan geprek dede lagiwww gaa menikmati masakaan ibuu 🥹🫶"
        },
        {
          "number": "05",
          "photo": "foto-kkn-05.jpg",
          "name": "Isha Alfitriani",
          "role": "Bendahara I",
          "major": "Sistem Informasi",
          "origin": "Indihiang, Kota Tasikmalaya",
          "message": "Pesan kesan dari aku, pertama-tama jujur awalnya deg-degan banget, takut nggak bisa nyambung sama kalian. Eh, makin ke sini malah ngerasa kita tuh saling melengkapi. Pokoknya seru banget bareng kalian! Buat Ibu Konsum, makasih udah masakin makanan yang enak-enak sampai timbangan aku ikutan naik. Lopyu, Bu! 🤍. Buat Ratna, tolong ya itu alarm \"pukupu pawpaw\"-nya dikondisikan, hmmm😌. Dan Luyubakti... sejuk dan seru. Terima kasih Desa Luyubakti udah menerima kami KKN di sini, terima kasih juga untuk alamnya yang indah banget dan menenangkan. Semoga Luyubakti makin maju, warganya sehat selalu, dan alamnya tetap asri. Untuk selebihnya, ytta, hehe👀. Makasih semuanya, sukses selalu, all!"
        },
        {
          "number": "06",
          "photo": "foto-kkn-06.jpg",
          "name": "Asti Hamidah",
          "role": "Bendahara II",
          "major": "Pendidikan Masyarakat",
          "origin": "Garut, Garut Kota",
          "message": "Kesan: Sebagai anak kos yang selalu sendirian seneng banget ketemu sama kalian tiap hari ada aja yang diketawain, after kkn selamat menikmati wc yang ga berebut itu lopyuu all, sayang kalian banyak banyak Pesan: tetep bangun pagii yaa😋"
        }
      ]
    },

    {
      "id": "kkn-anggota-3",
      "type": "kkn-members",
      "chapterId": "dokumentasi",
      "category": "KKN 99 Luyubakti",
      "subLabel": "Bab 07 • Profil Anggota KKN 99 (Bagian 3 dari 5 • 07-10)",
      "left": {
        "theme": "forest",
        "eyebrow": "Anggota 07-10 • Desember 2026",
        "title": "Tim KKN 99 Luyubakti",
        "summary": "Profil anggota KKN 99 Universitas Siliwangi (07-10) meliputi foto, nama, jabatan, jurusan, asal daerah, serta pesan dan kesan selama mengabdi di Desa Luyubakti.",
        "bigStat": {
          "label": "Halaman Anggota",
          "value": "07-10",
          "caption": "Dari total 18 anggota KKN 99 Desa Luyubakti (Desember 2026)."
        }
      },
      "members": [
        {
          "number": "07",
          "photo": "foto-kkn-07.jpg",
          "name": "Nida Rahma Aulia",
          "role": "Divisi Acara",
          "major": "Ekonomi Syariah",
          "origin": "Tasikmalaya",
          "message": "Kesan: banyak suka, cerita, dan kenangan yang pastinya akan selalu diingat. Pesan: Semoga apa yang udah kita lakuin selama KKN, bisa memberikan manfaat."
        },
        {
          "number": "08",
          "photo": "foto-kkn-08.jpg",
          "name": "Ratna Pitriani Indah",
          "role": "Divisi Acara",
          "major": "Gizi",
          "origin": "Sukabumi",
          "message": "Kesan: KKN bukan sekadar program kerja, tetapi tentang bertemu orang baru, belajar saling memahami, dan bertumbuh bersama. Di satu rumah yang sama, setiap tawa, lelah, dan cerita akan selalu punya tempat tersendiri. Kita datang dengan latar belakang dan kebiasaan yang berbeda, lalu perlahan belajar menjadi satu keluarga. Terima kasih banyak atas semua kebersamaan yang telah terjalin selama masa KKN ini. Pesan: Terima kasih kepada perangkat desa dan masyarakat Desa Luyubakti yang telah menerima kami dengan baik. Semoga kebersamaan dan program kerja yang telah dijalankan bermanfaat bagi kami maupun Desa Luyubakti. Jarak boleh memisahkan, tetapi kenangan jangan sampai terlupakan."
        },
        {
          "number": "09",
          "photo": "foto-kkn-09.jpg",
          "name": "Syahran Ramdhani",
          "role": "Divisi Acara",
          "major": "Gizi",
          "origin": "Ciamis",
          "message": "Kesan: Selama mengikuti KKN banyak sekali pengalaman dan pelajaran yang sangat berharga, mulai dari belajar beradaptasi di lingkungan baru, mengenal masyarakat dengan berbagai karakter, bekerja sama dengan teman teman 99 yang sebelumnya belum kenal, hingga belajar menghadapi berbagai tantangan selama menjalankan proker. Banyak cerita, tawa, lelah serta yang pastinya akan menjadi pengalaman berharga yang sulit dilupakan. Pesan: Untuk teman teman seperjuangan 99, Rafi, Syahal, Wina, Cancan, Asti, Isha, Ratna, Nida, Elisa, Suci, Ryan, Hilmi, Ridwhan, Vito, Pirani, Nabila, Fani, trimaakasii atas kerjasama, kebersamaan dan segala cerita yang telah diberikan selama KKN, semoga silaturahmi kita tidak terhenti sampe kegiatan KKN ini selesai, tetap jaga komunikasi, kekompakan dan rasa kekeluargaan yang sudah terbangun. SEE U ON TOP GAESSSSS."
        },
        {
          "number": "10",
          "photo": "foto-kkn-10.jpg",
          "name": "Elisya Gustina",
          "role": "Divisi Humas",
          "major": "Pendidikan Fisika",
          "origin": "Tasikmalaya",
          "message": "Kesan: KKN kali ini benar-benar pengalaman yang seru karena sukses bikin aku terbiasa bangun subuh cuma demi mencari masjid untuk mandi. Selain itu, rutinitas di posko juga menyelamatkan pola makanku yang tadinya sering skip seharian karena malas, kini jadi disiplin makan dua kali sehari. Ternyata, hal-hal sederhana dan perjuangan kecil seperti ini yang justru paling bikin kangen. Pesan: Buat teman-teman kelompok, terima kasih sudah saling mengingatkan untuk makan dan selalu sabar antre mandi pagi. Semoga silaturahmi kita tetap awet dan kita bisa kumpul lagi dalam kondisi yang sudah sama-sama sukses. Jangan lupa tetap jaga pola hidup sehatnya ya, jangan balik mager lagi!"
        }
      ]
    },

    {
      "id": "kkn-anggota-4",
      "type": "kkn-members",
      "chapterId": "dokumentasi",
      "category": "KKN 99 Luyubakti",
      "subLabel": "Bab 07 • Profil Anggota KKN 99 (Bagian 4 dari 5 • 11-14)",
      "left": {
        "theme": "forest",
        "eyebrow": "Anggota 11-14 • Desember 2026",
        "title": "Tim KKN 99 Luyubakti",
        "summary": "Profil anggota KKN 99 Universitas Siliwangi (11-14) meliputi foto, nama, jabatan, jurusan, asal daerah, serta pesan dan kesan selama mengabdi di Desa Luyubakti.",
        "bigStat": {
          "label": "Halaman Anggota",
          "value": "11-14",
          "caption": "Dari total 18 anggota KKN 99 Desa Luyubakti (Desember 2026)."
        }
      },
      "members": [
        {
          "number": "11",
          "photo": "foto-kkn-11.jpg",
          "name": "Suci Lestary",
          "role": "Divisi Humas",
          "major": "Pendidikan Bahasa Indonesia",
          "origin": "Ciamis",
          "message": "Bersama kalian, hari-hari KKN terasa seindah langit senja, yang hangatnya membuat hati ingin tinggal lebih lama. Terima kasih banyak telah menjadi partner terbaik, teman berbagi tawa saat hari terasa cerah, sekaligus bahu untuk bersandar saat lelah melanda. Ketika langkah mulai ragu, selalu ada tangan yang setia menggenggam dan menguatkan. Kita datang sebagai orang asing dengan mimpi masing-masing, lalu perlahan menjelma menjadi keluarga. Obrolan hingga larut malam dan makan bersama yang sederhana kini terasa begitu berharga untuk dikenang. Meski nanti jalan kita berbeda, biarlah cerita ini tetap hidup di hati, seperti bunga tak pernah layu yang harumnya selalu membawa kita pulang pada kenangan terindah."
        },
        {
          "number": "12",
          "photo": "foto-kkn-12.jpg",
          "name": "Alvito Muhammad Nabil",
          "role": "Divisi PDD",
          "major": "Teknik Elektro",
          "origin": "Indihiang, Kota Tasikmalaya",
          "message": "Kesan: banyak hal selama kkn yang ternyata sesuai ekspektasi, mulai dari posko yang dikelilingi hutan, susah air, jalanan gelap, jalan jelek, sampai listrik yang sering mati. tapi soal makan justru di luar ekspektasi. tadinya takut bakal susah makan karna lumayan picky eater, ternyata ada Ibu(fani) yang masakannya bisa menyesuaikan ke setiap orang. jadi soal makan mah aman pican Pesan: senang bisa kenal dan ngelewatin semua cerita selama di luyubakti bersama kalian. semoga setelah kkn ini kita tetap bisa saling kenal, tetap komunikasi, dan nggak cuma jadi teman yang pernah tinggal bareng selama sebulan, good luck guys."
        },
        {
          "number": "13",
          "photo": "foto-kkn-13.jpg",
          "name": "Nabila Sakila Putri",
          "role": "Divisi PDD",
          "major": "Pendidikan Jasmani",
          "origin": "Ciamis",
          "message": "Kesan: terimakasih untuk setiap tawa diruang tengah posko, 25 hari tinggal satu atap bareng, kalian menjadi pengalaman paling berharga selama kuliah Kesan: tetap jaga kekompakan ini sampai kapanpun, semoga semua urusan perkuliahan dan masa depan kita dimudahkan, sampai jumpa di puncak kesuksesan masing-masing"
        },
        {
          "number": "14",
          "photo": "foto-kkn-14.jpg",
          "name": "Pirani Radiana Nuraini",
          "role": "Divisi PDD",
          "major": "Pendidikan Sejarah",
          "origin": "Garut",
          "message": "Kesan: pertama-tama aku ucapin terimakasih buat kalian temen² kkn desa luyubakti yang selama 25 hari ini menjadi bagian dari senang dan sedihnya hidup aku. seneng bisa kenal kalian, bisa ketawa setiap harinya kalo sama kalian, meskipun perkenalan kita terbatas dengan waktu yang singkat ini tapi banyak momen² yang emang gabisa dilupain. makasih juga buat ibu udah selalu bangun subuh buat masakin kita makanan yang enak setiap harinya, makasih buat kalian yang udah kerja keras di program kerja yang kata orang lain terlalu banyak tapi semoga bermanfaat buat warga luyubakti dan kita semua. Pesan: kalo kkn kita udah beres jangan lupa luangin waktu biar kita bisa kumpul² lagi, bisa bikin konten lagi, kalo ketemu dijalan jangan lupa sapa yak, lopyuu oll."
        }
      ]
    },

    {
      "id": "kkn-anggota-5",
      "type": "kkn-members",
      "chapterId": "dokumentasi",
      "category": "KKN 99 Luyubakti",
      "subLabel": "Bab 07 • Profil Anggota KKN 99 (Bagian 5 dari 5 • 15-18)",
      "left": {
        "theme": "forest",
        "eyebrow": "Anggota 15-18 • Desember 2026",
        "title": "Tim KKN 99 Luyubakti",
        "summary": "Profil anggota KKN 99 Universitas Siliwangi (15-18) meliputi foto, nama, jabatan, jurusan, asal daerah, serta pesan dan kesan selama mengabdi di Desa Luyubakti.",
        "bigStat": {
          "label": "Halaman Anggota",
          "value": "15-18",
          "caption": "Dari total 18 anggota KKN 99 Desa Luyubakti (Desember 2026)."
        }
      },
      "members": [
        {
          "number": "15",
          "photo": "foto-kkn-15.jpg",
          "name": "Reisa Aura Fanissa",
          "role": "Divisi Konsumsi",
          "major": "Ilmu Politik",
          "origin": "Puspahiang, Kab. Tasikmalaya",
          "message": "Kesan: Senang bertemu kalian yang selalu kompak terutama di pembagian wc, love you dari ibu Pesan: jangan lupa makan, no no geprek mulu yaa"
        },
        {
          "number": "16",
          "photo": "foto-kkn-16.jpg",
          "name": "Muhammad Hilmi Fauzi Solihin",
          "role": "Divisi Deklog",
          "major": "Pendidikan Sejarah",
          "origin": "Purbaratu, Kota Tasikmalaya",
          "message": "Kesan: KKN di Desa Luyubakti ini memberikan banyak pelajaran tentang pentingnya air, jalan, hingga cahaya. disini kami belajar untuk bisa menghargai hal yang kita mudah dapatkan di rumah. keterbatasan - keterbatasan tersebut memberikan dampak positif salah satunya kita bisa lebih dekat satu sama lain. kita lebih banyak ngobrol satu sama lain, bercanda bersama dan banyak hal positif lainnya. jadi terimakasih banyak buat teman2 karena memberikan memori yang sangat berarti bagi saya yang tidak akan pernah saya lupakan. Pesan: Semoga kita bisa bertemu kembali setelah kkn ini selesai, bisa bercanda kembali seperti 25 hari kita bersama, serta bisa juga kembali ke Desa Luyubakti untuk merasakan buah manggis, durian, dan semua buah yang belum matang di Luyubakti"
        },
        {
          "number": "17",
          "photo": "foto-kkn-17.jpg",
          "name": "Ridhwan Fauzi Almalik",
          "role": "Divisi Deklog",
          "major": "Informatika",
          "origin": "Rajapolah, Kab. Tasikmalaya",
          "message": "Terimakasih telah menemani saya saat KKN"
        },
        {
          "number": "18",
          "photo": "foto-kkn-18.jpg",
          "name": "Ryan Alviansyah",
          "role": "Divisi Deklog",
          "major": "Pendidikan Geografi",
          "origin": "Ciamis, Kab. Ciamis",
          "message": "KKN di Luyubakti Rasanya terlalu banyak cerita untuk diungkapkan dengan kata-kata. Senang, susah, capek, semuanya kita lewati dan jadi kenangan tersendiri, dari medan jalanan yang sulit, susah air, sampai makanan yang madep pican. Semua jadi pengalaman seru yang akan terus dikenang. Semoga Luyubakti semakin maju dan silaturahmi kita tetap terjaga walaupun KKN telah selesai. Terima kasih untuk semua kenangannya dan semoga kita semua sukses dengan jalan masing-masing!"
        }
      ]
    },

    // 27d. DOKUMENTASI TAMBAHAN - KOLASE FULL FOTO (1 SPREAD, 22 FOTO)
    {
      id: "dokumentasi-kolase",
      type: "collage",
      chapterId: "dokumentasi",
      category: "Dokumentasi Tambahan",
      title: "Dokumentasi Tambahan",
      leftVariant: "e",
      rightVariant: "f",
      leftPhotos: [
        { src: "foto-tambahan-01.jpg", alt: "Dokumentasi tambahan 01" },
        { src: "foto-tambahan-02.jpg", alt: "Dokumentasi tambahan 02" },
        { src: "foto-tambahan-03.jpg", alt: "Dokumentasi tambahan 03" },
        { src: "foto-tambahan-04.jpg", alt: "Dokumentasi tambahan 04" },
        { src: "foto-tambahan-05.jpg", alt: "Dokumentasi tambahan 05" },
        { src: "foto-tambahan-06.jpg", alt: "Dokumentasi tambahan 06" },
        { src: "foto-tambahan-07.jpg", alt: "Dokumentasi tambahan 07" },
        { src: "foto-tambahan-08.jpg", alt: "Dokumentasi tambahan 08" },
        { src: "foto-tambahan-09.jpg", alt: "Dokumentasi tambahan 09" },
        { src: "foto-tambahan-10.jpg", alt: "Dokumentasi tambahan 10", pos: "center 75%" },
        { src: "foto-tambahan-11.jpg", alt: "Dokumentasi tambahan 11" }
      ],
      rightPhotos: [
        { src: "foto-tambahan-12.jpg", alt: "Dokumentasi tambahan 12" },
        { src: "foto-tambahan-13.jpg", alt: "Dokumentasi tambahan 13" },
        { src: "foto-tambahan-14.jpg", alt: "Dokumentasi tambahan 14", pos: "center 38%" },
        { src: "foto-tambahan-15.jpg", alt: "Dokumentasi tambahan 15", pos: "center 72%" },
        { src: "foto-tambahan-16.jpg", alt: "Dokumentasi tambahan 16", pos: "center 72%" },
        { src: "foto-tambahan-17.jpg", alt: "Dokumentasi tambahan 17" },
        { src: "foto-tambahan-18.jpg", alt: "Dokumentasi tambahan 18", pos: "center 68%" },
        { src: "foto-tambahan-19.jpg", alt: "Dokumentasi tambahan 19", pos: "center 68%" },
        { src: "foto-tambahan-20.jpg", alt: "Dokumentasi tambahan 20" },
        { src: "foto-tambahan-21.jpg", alt: "Dokumentasi tambahan 21", pos: "center 68%" },
        { src: "foto-tambahan-22.jpg", alt: "Dokumentasi tambahan 22", pos: "center 70%" }
      ]
    },

    // 28. PENUTUP
    {
      id: "penutup",
      type: "closing",
      chapterId: "penutup",
      category: "Penutup",
      subLabel: "Bab 08 • Ucapan Terima Kasih & Tim Penyusun",
      left: {
        eyebrow: "Bab 08 • Penutup",
        title: "Terima Kasih & Harapan",
        summary:
          "Buku Profil Desa Luyubakti 2026 disusun sebagai media informasi sekaligus dasar pengembangan potensi pendidikan, fasilitas umum, dan pemberdayaan UMKM desa.",
        highlightsTitle: "Informasi Dokumen",
        highlights: [
          { label: "Edisi Dokumen", value: "Profil Desa Luyubakti 2026" },
          { label: "Wilayah", value: "Kec. Puspahiang, Kab. Tasikmalaya" },
          { label: "Status Dokumen", value: "Final 25 Desember 2026" },
          { label: "Instagram KKN 99", value: "@kkn99_luyubakti" },
          { label: "TikTok KKN 99", value: "@kkn99_desaluyubakti2026" },
          { label: "Email KKN 99", value: "kkn99.luyubakti@gmail.com" }
        ]
      },
      thanks: {
        title: "Ucapan Terima Kasih",
        body:
          "Kami menyampaikan terima kasih sebesar-besarnya kepada Kepala Desa beserta seluruh Perangkat Desa Luyubakti, pimpinan dan operator sekolah (SDN Cilangkap, SDN Mulyasari, SDN Bunisari, SMP As-Shiddiqiyah, MTsS Al Hidayah Sindanglengo, dan SMAS Al Hidayah Puspahiang), para pelaku UMKM yang telah bersedia diwawancarai, tokoh masyarakat, serta seluruh warga Desa Luyubakti.",
        kordesLabel: "Pesan Koordinator Desa (Kordes) KKN 99 Luyubakti",
        kordesBody:
          "Profil Desa ini bukan sekadar kumpulan data, melainkan wujud terima kasih dan penghargaan kami atas kesempatan belajar dan mengabdi di Desa Luyubakti. Kami berharap buku ini bermanfaat sebagai rujukan pembangunan dan pengenalan potensi desa ke depan. Mohon maaf atas segala kekurangan dalam penyusunannya. Terima kasih atas sambutan hangat dan pelajaran berharga yang tidak akan kami lupakan."
      },
      team: [
        { role: "Penanggung Jawab / Pembimbing", name: "Mufti Ali", unit: "Dosen Pembimbing Lapangan KKN 99 Luyubakti" },
        { role: "Koordinator Penyusun", name: "Tim KKN 99 Luyubakti 2026", unit: "Universitas Siliwangi" },
        { role: "Tim Pendataan Pendidikan & Fasilitas", name: "Wina Nuralvia, Syahal Hibatullah, Pirani Radiana Nuraini, Muhammad Hilmi Fauzi Solihin, Ryan Alviansyah, Reisa Aura Fanissa", unit: "KKN 99 Luyubakti" },
        { role: "Tim Pendataan Lembaga Kesehatan", name: "Ratna Pitriani Indah, Cantika Anggita Putri, Asti Hamidah, Nabila Sakila Putri, Ridwan Fauzi Almalik, Syahran Ramdhani", unit: "KKN 99 Luyubakti" },
        { role: "Tim Pendataan & Wawancara UMKM", name: "Isha Alfitriani, Suci Lestary, Elisya Gustina, Nida Rahma Aulia, Alvito Muhammad Nabil, Rafi Syahran Ramadhan", unit: "KKN 99 Luyubakti" },
        { role: "Desain Flipbook", name: "Isha Alfitriani", unit: "KKN 99 Luyubakti" }
      ]
    },

    // 31. SAMPUL BELAKANG
    {
      id: "back-cover",
      type: "back-cover",
      chapterId: "penutup",
      title: "Sampul Belakang",
      category: "Sampul Belakang",
      backCover: {
        title: "Profil Desa Luyubakti",
        year: "2026",
        blurb:
          "Buku Profil Desa Luyubakti Tahun 2026 menyajikan gambaran umum wilayah, jejak sejarah, data lembaga pendidikan, fasilitas kesehatan, profil UMKM warga, sarana desa, serta dokumentasi kegiatan masyarakat di Kecamatan Puspahiang, Kabupaten Tasikmalaya.",
        address: "Kantor Desa Luyubakti • Kp. Legokkapol RT 006/002, Kec. Puspahiang, Kab. Tasikmalaya 46472",
        contact: "Email: luyubakti@gmail.com • Website: www.luyubakti.desa.id",
        kknContact: "Instagram: @kkn99_luyubakti\nTikTok: @kkn99_desaluyubakti2026\nEmail: kkn99.luyubakti@gmail.com",
        note: "Edisi Tahun 2026 • Dokumen Informasi Potensi Desa"
      }
    }
  ]
};
