/**
 * Data terstruktur Flipbook Profil Desa Luyubakti 2026.
 * Materi terisi penuh berasal dari data Pendidikan dan pendataan 10 UMKM.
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
      status: "Sebagian [isi]"
    },
    {
      id: "sejarah",
      number: "02",
      title: "Sejarah Desa",
      description: "Asal-usul pemekaran, perubahan nama desa, dan garis waktu daftar kepala desa.",
      status: "Data Tersedia"
    },
    {
      id: "pendidikan",
      number: "03",
      title: "Lembaga Pendidikan",
      description: "Profil PAUD, TK, SD, SMP, MTs, dan SMA di wilayah Desa Luyubakti.",
      status: "Data Tersedia"
    },
    {
      id: "kesehatan",
      number: "04",
      title: "Lembaga Kesehatan",
      description: "Layanan Puskesmas, Pustu, Posyandu, dan Polindes beserta jadwal layanan.",
      status: "Template [isi]"
    },
    {
      id: "umkm",
      number: "05",
      title: "UMKM Desa Luyubakti",
      description: "Ringkasan temuan serta profil 10 UMKM hasil pendataan lapangan.",
      status: "Data Tersedia"
    },
    {
      id: "fasilitas",
      number: "06",
      title: "Fasilitas Desa",
      description: "Kantor desa, masjid, lapangan, pasar, dan sarana umum milik desa.",
      status: "Template [isi]"
    },
    {
      id: "dokumentasi",
      number: "07",
      title: "Dokumentasi",
      description: "Galeri foto kegiatan masyarakat, lembaga pendidikan, dan UMKM desa.",
      status: "Template [isi]"
    },
    {
      id: "penutup",
      number: "08",
      title: "Penutup",
      description: "Ucapan terima kasih dan susunan tim penyusun profil desa.",
      status: "Template [isi]"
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
        publisher: "Disusun oleh Tim Penyusun Profil Desa [isi]"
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
          { label: "Penyusun", value: "Tim Penyusun [isi]" },
          { label: "Penerbit", value: "Pemerintah Desa Luyubakti" },
          { label: "Tahun Terbit", value: "2026" },
          { label: "Cetakan Ke-", value: "[isi]" },
          { label: "Kontak", value: "[isi]" }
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
        place: "Luyubakti, [isi] 2026",
        role: "Kepala Desa Luyubakti",
        name: "[isi]"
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
          "Pilih salah satu bab di halaman kanan untuk langsung membuka halaman terkait. Materi yang sudah terisi saat ini meliputi Profil Umum Desa, Sejarah Desa, Lembaga Pendidikan, dan 10 UMKM Desa Luyubakti, sementara bagian lainnya disiapkan sebagai template bertanda [isi].",
        highlightsTitle: "Status Kelengkapan Data",
        highlights: [
          { label: "Profil Umum & Sejarah", value: "Data Terisi (+ Jarak/mdpl [isi])" },
          { label: "Lembaga Pendidikan", value: "6 Sekolah Terdata (+ PAUD/TK [isi])" },
          { label: "Pendataan UMKM", value: "10 Usaha Terwawancara" },
          { label: "Bab Lainnya", value: "Siap Diisi ([isi])" }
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
          { label: "Provinsi & Kode Pos", value: "Jawa Barat • 46472" },
          { label: "Letak / Topografi", value: "[isi] km ke kecamatan • [isi] mdpl" },
          { label: "Luas Wilayah", value: "± 690,47 Ha" },
          { label: "Penggunaan Lahan", value: "Sawah, kebun, manggis, permukiman" }
        ],
        boundaries: [
          { label: "Sebelah Utara", value: "Desa Cimanggu" },
          { label: "Sebelah Timur", value: "Desa Sukanagara" },
          { label: "Sebelah Selatan", value: "Desa Muncang" },
          { label: "Sebelah Barat", value: "Desa Pusparahayu & Desa Puspajaya" }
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
          "Desa Luyubakti berdiri pada tahun 1980 dengan nama awal Desa Layabakti (Kecamatan Salawu) sebagai hasil pemekaran dari Desa Cimanggu, kemudian berganti nama menjadi Desa Luyubakti pada masa kepemimpinan Bapak Damiji (1999–2004).",
        highlightsTitle: "Ringkasan Historis",
        highlights: [
          { label: "Tahun Pemekaran", value: "1980 (dari Desa Cimanggu)" },
          { label: "Nama Awal Desa", value: "Desa Layabakti (Kec. Salawu)" },
          { label: "Perubahan Nama", value: "Desa Luyubakti (1999–2004)" },
          { label: "Kecamatan Baru", value: "Kec. Puspahiang (Tahun 2002)" },
          { label: "Kades Pertama", value: "Bpk. Muksin (Alm)" }
        ]
      },
      story: {
        originTitle: "Asal-Usul Pemekaran (1980)",
        originText:
          "Pada tahun 1980, Desa Luyubakti (saat itu bernama Desa Layabakti, Kec. Salawu, Kab. Tasikmalaya) berdiri atas pemekaran dari Desa Cimanggu.",
        foundersTitle: "Perubahan Nama & Kecamatan",
        foundersText:
          "Pada masa Bapak Damiji (1999–2004), Desa Layabakti berganti nama menjadi Desa Luyubakti. Pada 2002, Kamantren Puspahiang resmi menjadi Kecamatan Puspahiang."
      },
      timelineTitle: "Garis Waktu Kepala Desa (1980–2004)",
      timeline: [
        {
          period: "1980 – 1992 (2 Periode)",
          name: "Bpk. Muksin (Alm)",
          note:
            "Penjabat Sementara hasil pemekaran lalu Kepala Desa Definitif pertama. Merintis Kantor Kepala Desa, aparatur & lembaga desa, membangun Jl. Cikuyagirang menuju Puspajaya, SDN Mulyasari, dll."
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

    // 5a. LEMBAGA PENDIDIKAN — PAUD / KOBER [isi]
    {
      id: "pendidikan-paud",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Pendidikan Anak Usia Dini (Bagian 1 dari 2)",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "PAUD / Kober [isi]",
        summary:
          "Layanan pendidikan anak usia dini di Desa Luyubakti. Data PAUD/Kober belum terhimpun secara rinci sehingga disediakan templat profil bertanda [isi].",
        highlightsTitle: "Rekap Lembaga Terdata",
        highlights: [
          { label: "PAUD / Kober", value: "Menunggu pendataan [isi]" },
          { label: "SD Negeri", value: "3 Sekolah Terdata" },
          { label: "SMP / MTs / SMA", value: "3 Sekolah Terdata" }
        ]
      },
      profiles: [
        {
          number: "01",
          name: "PAUD / Kober [isi]",
          shortInfo: [
            { label: "Jenjang", value: "PAUD / Kober" },
            { label: "Status", value: "[isi]" },
            { label: "Peserta Didik", value: "[isi] anak" }
          ],
          description:
            "[isi] Deskripsi singkat lembaga PAUD/Kober di Desa Luyubakti, jumlah pendidik, jadwal belajar, serta fasilitas bermain dan belajar anak usia dini.",
          contactBox: [
            { label: "Alamat", value: "Kp. [isi], Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya", full: true },
            { label: "NPSN", value: "[isi]" },
            { label: "Nomor Telepon", value: "[isi]" },
            { label: "Email", value: "[isi]" }
          ],
          notes: "Lengkapi data PAUD/Kober yang beroperasi di setiap dusun Desa Luyubakti [isi]."
        }
      ]
    },

    // 5b. LEMBAGA PENDIDIKAN — TAMAN KANAK-KANAK (TK) [isi]
    {
      id: "pendidikan-tk",
      type: "profiles",
      chapterId: "pendidikan",
      category: "Pendidikan",
      subLabel: "Bab 03 • Taman Kanak-Kanak (Bagian 2 dari 2)",
      left: {
        eyebrow: "Bab 03 • Lembaga Pendidikan",
        title: "Taman Kanak-Kanak (TK) [isi]",
        summary:
          "Layanan pendidikan Taman Kanak-Kanak / Raudhatul Athfal (TK/RA) sebelum memasuki jenjang Sekolah Dasar. Data dapat diisi pada kolom bertanda [isi].",
        highlightsTitle: "Kelengkapan Data",
        highlights: [
          { label: "Jenjang", value: "TK / RA" },
          { label: "Jumlah Lembaga", value: "[isi]" },
          { label: "Status Data", value: "Menunggu pendataan [isi]" }
        ]
      },
      profiles: [
        {
          number: "02",
          name: "Taman Kanak-Kanak (TK) [isi]",
          shortInfo: [
            { label: "Jenjang", value: "TK / RA" },
            { label: "Status", value: "[isi]" },
            { label: "Peserta Didik", value: "[isi] anak" }
          ],
          description:
            "[isi] Deskripsi singkat TK/RA di wilayah Desa Luyubakti, tahun berdiri, pimpinan/kepala sekolah, serta jumlah guru dan rombongan belajar.",
          contactBox: [
            { label: "Alamat", value: "Kp. [isi], Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya", full: true },
            { label: "NPSN", value: "[isi]" },
            { label: "Nomor Telepon", value: "[isi]" },
            { label: "Email", value: "[isi]" }
          ],
          notes: "Tambahkan nama TK atau RA apabila terdapat lebih dari satu lembaga di desa [isi]."
        }
      ]
    },

    // 6. PENDIDIKAN — SDN CILANGKAP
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
            { label: "Nomor Telepon", value: "[isi]" },
            { label: "Email", value: "[isi]" }
          ],
          notes: "Nomor telepon resmi dan alamat email sekolah belum tercantum pada sumber data [isi]."
        }
      ]
    },

    // 7. PENDIDIKAN — SDN MULYASARI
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
          { label: "Jumlah Guru", value: "5 Guru (80% PNS)" },
          { label: "Jumlah Siswa", value: "55 Siswa (24 L, 31 P)" },
          { label: "Luas Lahan", value: "±1.122 m²" }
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
            "Berdiri dan beroperasi sejak 4 Januari 1982 melalui SK Pendirian 642.2/848.TTNT/86 (SK Operasional 26) di bawah naungan Kemendikdasmen. Tercatat memiliki akreditasi C (SK 763/BAN-SM/SK/2019 tertanggal 9 September 2019) dengan pasokan listrik PLN dan akses internet.",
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
          notes: "Nama Kepala Sekolah tidak tercantum secara publik di profil Sekolah Kita Kemendikdasmen [isi]."
        }
      ]
    },

    // 8. PENDIDIKAN — SDN BUNISARI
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
          { label: "Jumlah Guru", value: "6 Guru (100% Kualifikasi)" },
          { label: "Jumlah Siswa", value: "109 Siswa (59 L, 50 P)" },
          { label: "Luas Lahan", value: "1.734 m²" }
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
            "Mulai beroperasi sejak 3 Januari 1973 (TMT SK Operasional) dengan pembaruan SK Izin Operasional 800/3623/Disdik/2016. Didukung 6 ruang kelas, 1 perpustakaan, listrik PLN 900 VA, serta akses internet. Operator sekolah tercatat atas nama Anita Rahayu.",
          facts: [
            { label: "Tenaga Pendidik", value: "6 guru (100% berkualifikasi, 83,33% bersertifikasi, 66,67% PNS)" },
            { label: "Peserta Didik", value: "109 siswa (59 laki-laki, 50 perempuan) dalam 6 rombel" }
          ],
          contactBox: [
            { label: "Alamat", value: "Kp. Bunisari, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat", full: true },
            { label: "NPSN", value: "20210519" },
            { label: "Nomor Telepon", value: "[isi] (belum tercantum di profil publik)" },
            { label: "Email", value: "bunisari.021@gmail.com" }
          ],
          notes: "Nama Kepala Sekolah dan nomor telepon sekolah belum tercantum di profil publik [isi]."
        }
      ]
    },

    // 9. PENDIDIKAN — SMP AS-SHIDDIQIYAH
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
          { label: "Pimpinan Yayasan", value: "Ina Reksy Yulian" },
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
            "Bernaung di bawah Yayasan AS-SHIDDIQIYAH (SK C-374.HT.03.02-TH.2003; Pimpinan Ina Reksy Yulian; Operator Ade Hadiana, S.IP). Memiliki 5 ruang kelas, 1 perpustakaan, listrik PLN 2.200 VA, serta lahan seluas 2.250 m².",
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
          notes: "Konfirmasi nama Kepala Sekolah aktif untuk melengkapi profil pimpinan [isi]."
        }
      ]
    },

    // 10. PENDIDIKAN — MTS AL HIDAYAH SINDANGLENGO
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
            { label: "Kepala Madrasah & Statistik", value: "Kepala Madrasah [isi] • Guru [isi] • Siswa [isi]" }
          ],
          contactBox: [
            { label: "Alamat", value: "Jl. Cicanir, Kp. Sindanglengo RT 001/RW 001, Dusun Mulyasari, Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat", full: true },
            { label: "NPSN", value: "20278526" },
            { label: "Nomor Telepon", value: "0852-2313-4876 (kontak koordinasi satu yayasan)" },
            { label: "Email", value: "[isi]" }
          ],
          notes: "Lengkapi data nama Kepala Madrasah, jumlah guru, jumlah siswa, dan email resmi MTsS [isi]."
        }
      ]
    },

    // 11. PENDIDIKAN — SMAS AL HIDAYAH PUSPAHIANG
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
          { label: "Ketua Yayasan", value: "KH. Said Burhanudin" },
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
            "Didirikan 9 Juli 2001 (SK 008/YPAH/2001, nama awal SMU Islam Al-Hidayah Puspahiang), memperoleh izin operasional 9 Juni 2003, dan pengesahan Kemenkumham 8 Oktober 2015. Berdiri di lahan 2.400 m² dengan 3 ruang kelas, 1 lab, listrik 2.200 VA, serta internet dedicated.",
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
          notes: "Nama Kepala Sekolah belum ditemukan pada data sumber (Ketua Yayasan: KH. Said Burhanudin) [isi]."
        }
      ]
    },

    // 12a. LEMBAGA KESEHATAN — PUSKESMAS
    {
      id: "kesehatan-puskesmas",
      type: "profiles",
      chapterId: "kesehatan",
      category: "Kesehatan",
      subLabel: "Bab 04 • Fasilitas Kesehatan Rujukan (Placeholder)",
      left: {
        eyebrow: "Bab 04 • Lembaga Kesehatan",
        title: "Puskesmas",
        summary:
          "Pelayanan kesehatan tingkat pertama bagi warga Desa Luyubakti melalui Puskesmas induk kecamatan. Seluruh isian masih berupa templat bertanda [isi].",
        highlightsTitle: "Informasi Layanan",
        highlights: [
          { label: "Jenis Fasilitas", value: "Puskesmas" },
          { label: "Wilayah Kerja", value: "Kec. Puspahiang [isi]" },
          { label: "Status Data", value: "Menunggu pendataan [isi]" }
        ]
      },
      profiles: [
        {
          number: "01",
          name: "Puskesmas [isi]",
          shortInfo: [
            { label: "Jenis", value: "Puskesmas" },
            { label: "Layanan", value: "Poli Umum, KIA, Imunisasi, Gawat Darurat [isi]" }
          ],
          description:
            "[isi] Deskripsi singkat Puskesmas yang melayani warga Desa Luyubakti, cakupan layanan rawat jalan, persalinan, maupun program kesehatan masyarakat.",
          contactBox: [
            { label: "Alamat", value: "Jl. [isi], Kec. Puspahiang, Kab. Tasikmalaya", full: true },
            { label: "Nomor Telepon", value: "[isi]" },
            { label: "Jam Layanan", value: "Senin–Sabtu, pukul [isi] – [isi] WIB" }
          ],
          notes: "Lengkapi nama Puskesmas rujukan serta jadwal layanan UGD 24 jam jika tersedia [isi]."
        }
      ]
    },

    // 12b. LEMBAGA KESEHATAN — PUSTU
    {
      id: "kesehatan-pustu",
      type: "profiles",
      chapterId: "kesehatan",
      category: "Kesehatan",
      subLabel: "Bab 04 • Puskesmas Pembantu (Placeholder)",
      left: {
        eyebrow: "Bab 04 • Lembaga Kesehatan",
        title: "Puskesmas Pembantu (Pustu)",
        summary:
          "Unit pelayanan kesehatan pembantu di tingkat desa yang mendekatkan pemeriksaan dasar bagi masyarakat Desa Luyubakti.",
        highlightsTitle: "Informasi Layanan",
        highlights: [
          { label: "Jenis Fasilitas", value: "Pustu" },
          { label: "Lokasi", value: "Desa Luyubakti [isi]" },
          { label: "Status Data", value: "Menunggu pendataan [isi]" }
        ]
      },
      profiles: [
        {
          number: "02",
          name: "Puskesmas Pembantu (Pustu) [isi]",
          shortInfo: [
            { label: "Jenis", value: "Pustu" },
            { label: "Layanan", value: "Pemeriksaan Dasar, Konsultasi Ibu & Anak [isi]" }
          ],
          description:
            "[isi] Deskripsi singkat Pustu yang berada di Desa Luyubakti, tenaga kesehatan penanggung jawab (bidan/perawat), dan jenis pelayanan harian.",
          contactBox: [
            { label: "Alamat", value: "Kp. [isi], Desa Luyubakti, Kec. Puspahiang", full: true },
            { label: "Nomor Telepon", value: "[isi]" },
            { label: "Jam Layanan", value: "Senin–Jumat, pukul [isi] – [isi] WIB" }
          ],
          notes: "Konfirmasi apakah Pustu aktif setiap hari kerja atau pada jadwal tertentu [isi]."
        }
      ]
    },

    // 13a. LEMBAGA KESEHATAN — POSYANDU
    {
      id: "kesehatan-posyandu",
      type: "profiles",
      chapterId: "kesehatan",
      category: "Kesehatan",
      subLabel: "Bab 04 • Layanan Kesehatan Berbasis Masyarakat (Placeholder)",
      left: {
        eyebrow: "Bab 04 • Lembaga Kesehatan",
        title: "Posyandu Desa Luyubakti",
        summary:
          "Layanan pemantauan tumbuh kembang balita, imunisasi, dan kesehatan lansia yang digerakkan oleh kader di tiap dusun atau RW.",
        highlightsTitle: "Unit Layanan Desa",
        highlights: [
          { label: "Jumlah Posyandu", value: "[isi] Unit per Dusun/RW" },
          { label: "Kader Aktif", value: "[isi] Kader" },
          { label: "Jadwal Rutin", value: "Bulanan ([isi])" }
        ]
      },
      profiles: [
        {
          number: "03",
          name: "Posyandu [isi]",
          shortInfo: [
            { label: "Jenis", value: "Posyandu" },
            { label: "Layanan", value: "Penimbangan Balita, Imunisasi, PMT, Lansia [isi]" }
          ],
          description:
            "[isi] Daftar Posyandu di Desa Luyubakti (misalnya Posyandu Melati, Mawar, dll.), jumlah kader aktif, dan cakupan layanan per dusun/RW.",
          contactBox: [
            { label: "Alamat", value: "Kp./Dusun [isi], Desa Luyubakti, Kec. Puspahiang", full: true },
            { label: "Nomor Telepon", value: "[isi] (Ketua Kader)" },
            { label: "Jam Layanan", value: "Setiap tanggal [isi] / bulan, pukul [isi] – [isi] WIB" }
          ],
          notes: "Jika terdapat beberapa Posyandu, tambahkan halaman atau daftar masing-masing unit [isi]."
        }
      ]
    },

    // 13b. LEMBAGA KESEHATAN — POLINDES
    {
      id: "kesehatan-polindes",
      type: "profiles",
      chapterId: "kesehatan",
      category: "Kesehatan",
      subLabel: "Bab 04 • Pondok Bersalin Desa (Placeholder)",
      left: {
        eyebrow: "Bab 04 • Lembaga Kesehatan",
        title: "Polindes Desa Luyubakti",
        summary:
          "Pelayanan kebidanan desa, pemeriksaan kehamilan, serta konsultasi kesehatan ibu dan anak oleh bidan desa.",
        highlightsTitle: "Unit Layanan Desa",
        highlights: [
          { label: "Jenis Fasilitas", value: "Polindes" },
          { label: "Bidan Desa", value: "[isi]" },
          { label: "Status Data", value: "Menunggu pendataan [isi]" }
        ]
      },
      profiles: [
        {
          number: "04",
          name: "Polindes / Pondok Bersalin Desa [isi]",
          shortInfo: [
            { label: "Jenis", value: "Polindes" },
            { label: "Layanan", value: "Kebidanan, Pemeriksaan Kehamilan, KB [isi]" }
          ],
          description:
            "[isi] Deskripsi singkat Polindes Desa Luyubakti beserta nama bidan desa yang bertugas dan fasilitas pemeriksaan ibu dan anak.",
          contactBox: [
            { label: "Alamat", value: "Kp. [isi], Desa Luyubakti, Kec. Puspahiang", full: true },
            { label: "Nomor Telepon", value: "[isi] (Bidan Desa)" },
            { label: "Jam Layanan", value: "[isi] (jadwal buka & siaga)" }
          ],
          notes: "Cantumkan nomor kontak darurat bidan desa bila diperbolehkan untuk publikasi [isi]."
        }
      ]
    },

    // 14. UMKM — RINGKASAN PENDATAAN 10 UMKM
    {
      id: "umkm-ringkasan",
      type: "umkm-summary",
      chapterId: "umkm",
      category: "UMKM",
      subLabel: "Bab 05 • Gambaran Umum & 10 UMKM Terwawancara (Desember 2026)",
      left: {
        eyebrow: "Bab 05 • Ekonomi & UMKM",
        title: "Peta UMKM Desa Luyubakti",
        summary:
          "UMKM di Desa Luyubakti ada sekitar 125 UMKM yang terdata di desa. Dari jumlah tersebut, sepuluh UMKM telah diwawancarai dan terbagi ke dalam tiga kelompok skala usaha.",
        highlightsTitle: "Temuan Utama Lapangan",
        highlights: [
          { label: "UMKM Terdata di Desa", value: "Sekitar 125 UMKM" },
          { label: "UMKM Terwawancara", value: "10 UMKM" },
          { label: "Harga Camilan Lokal", value: "±Rp700 – Rp1.000/bks" }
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
          text: "2 usaha keripik (Warta Jaya & Bu Eti), 1 camilan aci & sale (Ibu Suryatin), dan 2 pembuat opak ketan tradisional."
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
        "UMKM di Desa Luyubakti ada sekitar 125 UMKM yang terdata di desa. Halaman-halaman berikutnya menampilkan profil lengkap 10 UMKM hasil wawancara lapangan."
    },

    // 15a. UMKM KELOMPOK 01/03 (BAGIAN 1/2) — PROFIL 01–02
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

    // 15b. UMKM KELOMPOK 01/03 (BAGIAN 2/2) — PROFIL 03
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
            { label: "Tenaga Kerja", value: "2 pekerja" }
          ],
          description:
            "UMKM Peternakan Ayam Pejantan merupakan usaha peternakan yang telah berjalan sekitar 2 tahun dan bermitra dengan PT Berkah Indonesia. Dikelola oleh 2 orang pekerja, hasil ternak dipasarkan melalui bandar lewat kantor mitra serta melayani pembelian langsung dalam jumlah kecil.",
          contactTitle: "Kontak & Lokasi",
          contactBox: [
            { label: "Alamat", value: "H38J+HH4 Luyubakti, Kabupaten Tasikmalaya, Jawa Barat" },
            { label: "Nomor HP", value: "—" }
          ],
          notes: "Kendala: penyakit (flu) saat hujan & pergantian cuaca. Verifikasi harga/kg & kapasitas kandang [isi]."
        }
      ]
    },

    // 16a. UMKM KELOMPOK 02/03 BAGIAN I (HAL. 1/2) — PROFIL 04–05
    {
      id: "umkm-kelompok-2a-1",
      type: "profiles",
      chapterId: "umkm",
      category: "Pangan Rumahan",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 02 / 03 • Bagian I (Hal. 1 dari 2)",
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
          name: "Keripik dan Sale Bu Eti — C3 (Cemal Cemil Cikuya)",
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

    // 16b. UMKM KELOMPOK 02/03 BAGIAN I (HAL. 2/2) — PROFIL 06
    {
      id: "umkm-kelompok-2a-2",
      type: "profiles",
      chapterId: "umkm",
      category: "Pangan Rumahan",
      subLabel: "Catatan Lapangan / Luyu Bakti • Kelompok 02 / 03 • Bagian I (Hal. 2 dari 2)",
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

    // 17a. UMKM KELOMPOK 02/03 BAGIAN II (HAL. 1/2) — PROFIL 07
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
      rightEyebrow: "Profil 07",
      rightHeading: "Opak asin & manis",
      profiles: [
        {
          number: "07",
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
            { label: "Nomor HP", value: "—" }
          ],
          notes: "Tenaga terbatas, volume kecil, produksi menunggu pesanan."
        }
      ]
    },

    // 17b. UMKM KELOMPOK 02/03 BAGIAN II (HAL. 2/2) — PROFIL 08 + REGENERASI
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
      rightEyebrow: "Profil 08",
      rightHeading: "Opak Ibu Suryani & regenerasi",
      profiles: [
        {
          number: "08",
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

    // 18. UMKM KELOMPOK 03/03 (HAL. 06/08) — PROFIL 09–10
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
      rightEyebrow: "Profil 09–10",
      rightHeading: "Warung & bengkel",
      compactCards: true,
      profiles: [
        {
          number: "09",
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
            { label: "Nomor HP", value: "—" }
          ],
          notes: "Kendala usaha belum ditanyakan pada wawancara awal; nama pemilik & rincian jasa [isi]."
        },
        {
          number: "10",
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
            { label: "Nomor HP", value: "[isi]" }
          ],
          notes: "Kendala: listrik sering padam dan jumlah pelanggan tidak menentu. Nama pemilik & jumlah pekerja [isi]."
        }
      ]
    },

    // 25a. FASILITAS DESA — KANTOR DESA
    {
      id: "fasilitas-kantor",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Pemerintahan Desa (Placeholder)",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Kantor Desa Luyubakti",
        summary:
          "Pusat pelayanan administrasi kependudukan, pemerintahan desa, dan ruang musyawarah warga Desa Luyubakti.",
        highlightsTitle: "Inventarisasi Sarana",
        highlights: [
          { label: "Jenis Sarana", value: "Kantor Pemerintahan" },
          { label: "Pengelola", value: "Pemerintah Desa Luyubakti" },
          { label: "Status Data", value: "Menunggu pendataan [isi]" }
        ]
      },
      profiles: [
        {
          number: "01",
          name: "Kantor Desa Luyubakti [isi]",
          shortInfo: [
            { label: "Fungsi", value: "Pusat Pemerintahan & Layanan Administrasi Warga" },
            { label: "Kondisi", value: "[isi] (Baik / Perlu Perbaikan)" }
          ],
          description:
            "[isi] Deskripsi singkat bangunan Kantor Desa Luyubakti, ruang pelayanan masyarakat, aula rapat desa, serta jam operasional pelayanan surat-menyurat warga.",
          contactBox: [
            { label: "Alamat", value: "Jl. [isi], Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya 46472" },
            { label: "Pengelola", value: "Pemerintah Desa Luyubakti ([isi] Sekdes / Kepala Desa)" }
          ],
          notes: "Tambahkan nomor kontak resmi pelayanan desa dan jadwal piket perangkat desa [isi]."
        }
      ]
    },

    // 25b. FASILITAS DESA — MASJID
    {
      id: "fasilitas-masjid",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Sarana Ibadah (Placeholder)",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Masjid & Sarana Ibadah",
        summary:
          "Inventarisasi masjid jami dan mushola di wilayah Desa Luyubakti yang menjadi pusat ibadah dan kegiatan keagamaan warga.",
        highlightsTitle: "Inventarisasi Sarana",
        highlights: [
          { label: "Sarana Ibadah", value: "Masjid Jami & Mushola [isi]" },
          { label: "Pengelola", value: "DKM Masjid [isi]" },
          { label: "Status Data", value: "Menunggu pendataan [isi]" }
        ]
      },
      profiles: [
        {
          number: "02",
          name: "Masjid Besar / Masjid Jami [isi]",
          shortInfo: [
            { label: "Fungsi", value: "Pusat Ibadah, Pengajian & Kegiatan Keagamaan" },
            { label: "Kondisi", value: "[isi] (Baik / Aktif)" }
          ],
          description:
            "[isi] Deskripsi masjid utama desa serta jumlah total masjid dan mushola yang tersebar di seluruh kampung/dusun Desa Luyubakti.",
          contactBox: [
            { label: "Alamat", value: "Kp. [isi], Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya" },
            { label: "Pengelola", value: "DKM Masjid [isi] (Ketua: [isi])" }
          ],
          notes: "Lengkapi daftar seluruh masjid jami di tiap dusun beserta kapasitas jamaahnya [isi]."
        }
      ]
    },

    // 26a. FASILITAS DESA — LAPANGAN DESA
    {
      id: "fasilitas-lapangan",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Sarana Olahraga & Ruang Terbuka (Placeholder)",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Lapangan Desa",
        summary:
          "Ruang terbuka publik untuk kegiatan olahraga, upacara peringatan hari besar, serta acara kemasyarakatan warga Desa Luyubakti.",
        highlightsTitle: "Fasilitas Pendukung",
        highlights: [
          { label: "Jenis Sarana", value: "Lapangan Olahraga / Serbaguna" },
          { label: "Pengelola", value: "Pemdes / Karang Taruna [isi]" },
          { label: "Status Data", value: "Menunggu pendataan [isi]" }
        ]
      },
      profiles: [
        {
          number: "03",
          name: "Lapangan Desa [isi]",
          shortInfo: [
            { label: "Fungsi", value: "Kegiatan Olahraga, Upacara & Acara Kemasyarakatan" },
            { label: "Kondisi", value: "[isi] (Rumput / Terawat / Perlu Perawatan)" }
          ],
          description:
            "[isi] Deskripsi lapangan olahraga desa (sepak bola/voli/serbaguna), ukuran area, serta pemanfaatannya oleh pemuda, karang taruna, dan sekolah.",
          contactBox: [
            { label: "Alamat", value: "Kp. [isi], Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya" },
            { label: "Pengelola", value: "Pemerintah Desa / Karang Taruna [isi]" }
          ],
          notes: "Cantumkan fasilitas penunjang seperti tribun, penerangan, atau lapangan voli dusun [isi]."
        }
      ]
    },

    // 26b. FASILITAS DESA — PASAR DESA
    {
      id: "fasilitas-pasar",
      type: "profiles",
      chapterId: "fasilitas",
      category: "Fasilitas Desa",
      subLabel: "Bab 06 • Ekonomi & Fasilitas Umum Lainnya (Placeholder)",
      left: {
        eyebrow: "Bab 06 • Fasilitas Desa",
        title: "Pasar & Fasilitas Umum",
        summary:
          "Sarana perdagangan warga, hasil kebun, serta prasarana umum penunjang aktivitas ekonomi masyarakat Desa Luyubakti.",
        highlightsTitle: "Fasilitas Pendukung",
        highlights: [
          { label: "Ekonomi", value: "Pasar / Kios Desa [isi]" },
          { label: "Pengelola", value: "BUMDes / Pengurus Pasar [isi]" },
          { label: "Lainnya", value: "Balai Desa / Poskamling [isi]" }
        ]
      },
      profiles: [
        {
          number: "04",
          name: "Pasar Desa / Sentra Dagang [isi]",
          shortInfo: [
            { label: "Fungsi", value: "Pusat Transaksi Pangan, Hasil Kebun & Kebutuhan Harian" },
            { label: "Kondisi", value: "[isi]" }
          ],
          description:
            "[isi] Deskripsi pasar desa atau titik transaksi ekonomi warga (termasuk jadwal hari pasaran jika ada, jumlah lapak/kios, serta akses jalan).",
          contactBox: [
            { label: "Alamat", value: "Kp. [isi], Desa Luyubakti, Kec. Puspahiang, Kab. Tasikmalaya" },
            { label: "Pengelola", value: "BUMDes / Pengurus Pasar Desa [isi]" }
          ],
          notes: "Tambahkan profil fasilitas lain seperti Balai Pertemuan, Pos Kamling, atau Sarana Air Bersih [isi]."
        }
      ]
    },

    // 27. DOKUMENTASI — GALERI 2x3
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
          { label: "Kelengkapan", value: "Judul, Keterangan & Tanggal [isi]" }
        ]
      },
      photos: [
        {
          number: "Foto 01",
          caption: "[isi] Tampak depan Kantor Desa Luyubakti dan suasana pelayanan warga.",
          date: "[isi] Desember 2026"
        },
        {
          number: "Foto 02",
          caption: "[isi] Kegiatan belajar mengajar di lembaga pendidikan Desa Luyubakti (SD/SMP/MTs/SMA).",
          date: "[isi] Desember 2026"
        },
        {
          number: "Foto 03",
          caption: "[isi] Aktivitas pengolahan picung atau pengolahan kayu oleh pelaku UMKM lokal.",
          date: "11 Desember 2026"
        },
        {
          number: "Foto 04",
          caption: "[isi] Proses produksi keripik, camilan aci (moring), dan opak ketan tradisional.",
          date: "11 Desember 2026"
        },
        {
          number: "Foto 05",
          caption: "[isi] Kegiatan pelayanan kesehatan warga atau gotong royong fasilitas desa.",
          date: "[isi] 2026"
        },
        {
          number: "Foto 06",
          caption: "[isi] Panorama alam, perkebunan, atau kegiatan masyarakat Desa Luyubakti.",
          date: "[isi] 2026"
        }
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
          { label: "Status Draf", value: "Terbuka untuk pembaruan data [isi]" }
        ]
      },
      thanks: {
        title: "Ucapan Terima Kasih",
        body:
          "Kami menyampaikan terima kasih sebesar-besarnya kepada Kepala Desa beserta seluruh Perangkat Desa Luyubakti, pimpinan dan operator sekolah (SDN Cilangkap, SDN Mulyasari, SDN Bunisari, SMP As-Shiddiqiyah, MTsS Al Hidayah Sindanglengo, dan SMAS Al Hidayah Puspahiang), para pelaku UMKM yang telah bersedia diwawancarai, tokoh masyarakat, serta seluruh warga Desa Luyubakti. [isi] Tambahkan ucapan khusus atau pesan penutup dari tim penyusun."
      },
      team: [
        { role: "Penanggung Jawab / Pembimbing", name: "[isi] Nama Lengkap", unit: "Pemerintah Desa / DPL [isi]" },
        { role: "Koordinator Penyusun", name: "[isi] Nama Lengkap", unit: "Tim Penyusun / KKN [isi]" },
        { role: "Tim Pendataan Pendidikan & Fasilitas", name: "[isi] Nama Anggota", unit: "Divisi Pendidikan & Sosial [isi]" },
        { role: "Tim Pendataan & Wawancara UMKM", name: "[isi] Nama Anggota", unit: "Divisi Ekonomi Kreatif [isi]" },
        { role: "Desain Flipbook & Dokumentasi", name: "[isi] Nama Anggota", unit: "Divisi Media & Publikasi [isi]" }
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
        address: "Kantor Desa Luyubakti • Kec. Puspahiang, Kab. Tasikmalaya, Jawa Barat 46472",
        contact: "Email: [isi] • Telepon: [isi] • Website/Medsos: [isi]",
        note: "Edisi Tahun 2026 • Dokumen Informasi Potensi Desa"
      }
    }
  ]
};
