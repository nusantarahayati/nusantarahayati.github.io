/* Kalau seri.html dibuka tanpa memilih pulau (misalnya lewat Go Live), langsung pindah ke beranda */
if (document.getElementById("seri-root") && !new URLSearchParams(location.search).get("pulau")) location.replace("index.html");

/* ===== Menu navigasi ===== */
const MENU = [
  { id: 'sumatra',    nama: 'Sumatra',    ikon: 'flower-2'  },
  { id: 'jawa',       nama: 'Jawa',       ikon: 'mountain'  },
  { id: 'bali',       nama: 'Bali',       ikon: 'tree-palm' },
  { id: 'kalimantan', nama: 'Kalimantan', ikon: 'trees'     },
  { id: 'sulawesi',   nama: 'Sulawesi',   ikon: 'waves'     },
  { id: 'papua',      nama: 'Papua',      ikon: 'bird'      }
];

/* Foto latar header dan footer: taruh di folder img.
   Kalau filenya belum ada, warna coklat tetap dipakai seperti semula. */
const FOTO_HEADER = 'img/header.jpg';
const FOTO_FOOTER = 'img/footer.jpg';

/* Memasang foto latar pada satu elemen, hanya jika filenya ada dan bisa dibuka */
function pasangFotoLatar(elemen, sumber) {
  const uji = new Image();
  uji.onload = () => {
    elemen.style.backgroundImage = `url('${sumber}')`;
    elemen.classList.add('ada-foto');
  };
  uji.src = sumber;
}

const params      = new URLSearchParams(window.location.search);
const pulauAktif  = params.get('pulau');
const halamanSeri = document.getElementById('seri-root') !== null;

/* ===== Header ===== */
function pasangHeader() {
  const links = MENU.map(m => `
    <a href="seri.html?pulau=${m.id}" class="${pulauAktif === m.id ? 'active' : ''}">
      <i data-lucide="${m.ikon}"></i> ${m.nama}
    </a>`).join('');

  document.getElementById('header').innerHTML = `
    <div class="container nav">
      <a href="index.html" class="${halamanSeri ? '' : 'active'}">
        <i data-lucide="sparkles"></i> Beranda
      </a>
      <button class="menu-btn" id="menuBtn" aria-label="Buka menu">☰</button>
      <nav class="nav-links" id="navLinks">${links}</nav>
    </div>`;

  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('buka');
  });

  pasangFotoLatar(document.getElementById('header'), FOTO_HEADER);
}

/* ===== Footer ===== */
function pasangFooter() {
  const daftar = MENU.map(m => `<li><a href="seri.html?pulau=${m.id}">Seri ${m.nama}</a></li>`).join('');

  document.getElementById('footer').innerHTML = `
    <div class="container footer-grid">
      <div>
        <h3>🌿 Nusantara Hayati</h3>
        <p>Majalah IPAS keberagaman flora dan fauna Indonesia untuk generasi muda.</p>
      </div>
      <div>
        <h4>Kontak</h4>
        <p><i data-lucide="mail"></i> nusantarahayati@gmail.com</p>
        <p><i data-lucide="map-pin"></i> Yogyakarta, Indonesia</p>
      </div>
      <div>
        <h4>Jelajahi Seri</h4>
        <ul>${daftar}</ul>
      </div>
    </div>
    <div class="footer-bawah">
      <p>© ${new Date().getFullYear()} Nusantara Hayati. Semua hak cipta dilindungi.</p>
      <small>Dikembangkan untuk pembelajaran IPAS dan pelestarian alam</small>
    </div>`;

  pasangFotoLatar(document.getElementById('footer'), FOTO_FOOTER);
}

/* ===== Kartu seri di Beranda ===== */
function tampilkanDaftarSeri() {
  const el = document.getElementById('daftar-seri');
  if (!el) return;

  el.innerHTML = Object.entries(SERI).map(([id, p]) => `
    <a href="seri.html?pulau=${id}" class="kartu-seri"
       style="background:linear-gradient(to top,rgba(0,0,0,.85),rgba(0,0,0,.1)),url('${p.gambar}') center/cover,${p.gradien}">
      <span class="label">${p.seri}</span>
      <h3>${p.nama}</h3>
      <p>${p.tagline}</p>
      <span class="baca">Baca seri <i data-lucide="arrow-right"></i></span>
    </a>`).join('');
}

/* ===== Kartu satu jenis flora / fauna (foto dalam bingkai) ===== */
function kartuSpesies(s) {
  return `
    <article class="spesies">
      <figure class="bingkai-foto">
        <img src="${s.foto}" alt="${s.nama}" loading="lazy"
             onerror="this.parentNode.classList.add('kosong');this.remove()">
        <span class="foto-kosong">Foto ${s.nama}<br>belum tersedia</span>
        ${s.kredit ? `<figcaption class="kredit">${s.kredit}</figcaption>` : ''}
      </figure>
      <div class="isi">
        <h3>${s.nama}</h3>
        <p class="latin">${s.latin}</p>
        <span class="chip chip-${s.warna}">${s.status}</span>
        <p class="ket">${s.ket}</p>
      </div>
    </article>`;
}

/* Susunan kartu: 4 jenis = 4 kolom, 5 atau 6 jenis = 3 kolom (baris terakhir rata tengah) */
function kisiSpesies(daftar) {
  const kelas = daftar.length > 4 ? 'grid-spesies kolom-3' : 'grid-spesies';
  return `<div class="${kelas}">${daftar.map(kartuSpesies).join('')}</div>`;
}

/* ===== Sumber foto & kredit ilustrasi (isi teksnya di data.js: KREDIT dan field "sumber" tiap jenis) ===== */
function blokKredit(p) {
  const k = (typeof KREDIT !== 'undefined') ? KREDIT : {};
  const umum = [
    k.foto      ? `<p><b>Foto flora dan fauna:</b> ${k.foto}</p>` : '',
    k.ilustrasi ? `<p><b>Ilustrasi:</b> ${k.ilustrasi}</p>` : ''
  ].join('');
  const perJenis = [...p.flora, ...p.fauna].filter(s => s.sumber).map(s => `<li><b>${s.nama}:</b> ${s.sumber}</li>`).join('');
  if (!umum && !perJenis) return '';
  return `
          <div class="kredit-majalah">
            <h4>Sumber Foto &amp; Kredit Ilustrasi</h4>
            ${umum}
            ${perJenis ? `<ul>${perJenis}</ul>` : ''}
          </div>`;
}

/* ===== Halaman seri ===== */
function tampilkanSeri() {
  const root = document.getElementById('seri-root');
  const p = SERI[pulauAktif];

  if (!p) {
    root.innerHTML = `
      <section><div class="container" style="text-align:center">
        <h2 class="judul">Seri tidak ditemukan</h2><div class="garis"></div>
        <p>Silakan pilih salah satu seri dari menu di atas.</p>
      </div></section>`;
    return;
  }

  document.title = `${p.seri}: ${p.nama} | Nusantara Hayati`;
  document.documentElement.style.setProperty('--aksen', p.warna);

  /* Foto latar bagian fauna: img/latar/fauna-NAMAPULAU.jpg (bisa diganti lewat latarFauna di data.js) */
  const latarFauna = p.latarFauna || `img/latar/fauna-${pulauAktif}.jpg`;

  const urutan  = Object.keys(SERI);
  const i       = urutan.indexOf(pulauAktif);
  const sebelum = i > 0 ? urutan[i - 1] : null;
  const sesudah = i < urutan.length - 1 ? urutan[i + 1] : null;

  root.innerHTML = `
    <!-- HERO -->
    <section class="hero hero-seri"
      style="background:linear-gradient(rgba(30,10,0,.68),rgba(30,10,0,.86)),url('${p.gambar}') center/cover,${p.gradien}">
      <div class="container">
        <span class="hero-label">${p.seri}</span>
        <h1>${p.nama}</h1>
        <div class="garis"></div>
        <p>${p.tagline}</p>
      </div>
    </section>

    <!-- RINGKASAN -->
    <section class="ringkasan-wrap">
      <div class="container"><div class="ringkasan">${p.ringkasan}</div></div>
    </section>

    <!-- FLORA -->
    <section>
      <div class="container">
        <h2 class="sub-judul"><i data-lucide="leaf"></i> Flora Khas ${p.nama}</h2>
        ${kisiSpesies(p.flora)}
      </div>
    </section>

    <!-- FAUNA -->
    <section class="latar latar-fauna">
      <div class="container">
        <h2 class="sub-judul"><i data-lucide="paw-print"></i> Fauna Khas ${p.nama}</h2>
        ${kisiSpesies(p.fauna)}
      </div>
    </section>

    <!-- FAKTA IPAS -->
    <section>
      <div class="container">
        <h2 class="sub-judul"><i data-lucide="microscope"></i> Fakta IPAS </h2>
        <div class="grid grid-3">
          <div class="kartu-info k-coklat">
            <h3><i data-lucide="trees"></i> Ekosistem</h3>
            <p>${p.ekosistem}</p>
          </div>
          <div class="kartu-info k-hijau">
            <h3><i data-lucide="map-pin"></i> Kawasan Konservasi</h3>
            <ul>${p.kawasan.map(k => `<li>${k}</li>`).join('')}</ul>
          </div>
          <div class="kartu-info k-ungu">
            <h3><i data-lucide="shield-alert"></i> Ancaman &amp; Upaya</h3>
            <p><b>Ancaman:</b> ${p.ancaman}</p>
            <p><b>Upaya:</b> ${p.upaya}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- BACA MAJALAH -->
    <section class="majalah">
      <div class="container">
        <h2 class="judul">Baca Majalah Seri ${p.nama}</h2>
        <div class="garis"></div>
        <!-- FLIPBOOK: halaman PDF bisa dibalik seperti majalah asli -->
        <div class="flipbook" id="flipbook">
          <div class="flip-status" id="flipStatus">Membuka majalah…</div>
          <div class="flip-stage" id="flipStage"></div>
          <div class="flip-bar">
            <button type="button" id="flipPrev" aria-label="Halaman sebelumnya"><i data-lucide="chevron-left"></i> Sebelumnya</button>
            <span id="flipInfo">Halaman 1</span>
            <button type="button" id="flipNext" aria-label="Halaman berikutnya">Berikutnya <i data-lucide="chevron-right"></i></button>
            <button type="button" id="flipFull" class="flip-penuh" aria-label="Layar penuh"><i data-lucide="maximize"></i> Layar penuh</button>
          </div>
          <small class="flip-muat" id="flipMuat"></small>
          <p class="flip-petunjuk">Klik atau geser tepi halaman untuk membalik. Di laptop bisa juga memakai tombol panah ← →.</p>
        </div>

        <aside class="info-majalah">
          <h3>Tentang Majalah Ini</h3>
          <p>Majalah ${p.seri} membahas flora, fauna, ekosistem, dan upaya konservasi di ${p.nama} dengan bahasa yang mudah dipahami pelajar.</p>
          <div class="info-detail">
            <div><b>Seri</b><span>${p.nama}</span></div>
            <div><b>Mata Pelajaran</b><span>IPAS</span></div>
            <div><b>Format</b><span>PDF</span></div>
            <div><b>Tahun</b><span>${new Date().getFullYear()}</span></div>
          </div>
          <a class="btn" href="${p.pdf}" target="_blank" rel="noopener">
            <i data-lucide="download"></i> Buka / Unduh PDF
          </a>
          <p class="catatan-luring">PDF yang sudah diunduh bisa dibaca tanpa internet.</p>${blokKredit(p)}
        </aside>

        <div class="navseri">
          ${sebelum ? `<a href="seri.html?pulau=${sebelum}">← Seri ${SERI[sebelum].nama}</a>` : '<span></span>'}
          ${sesudah ? `<a href="seri.html?pulau=${sesudah}">Seri ${SERI[sesudah].nama} →</a>` : '<span></span>'}
        </div>
      </div>
    </section>`;

  /* Foto latar fauna: kalau belum ada, bagian fauna tetap beige polos seperti semula */
  pasangFotoLatar(root.querySelector('.latar-fauna'), latarFauna);

  /* Flipbook majalah (PDF dibaca per halaman lalu bisa dibalik) */
  pasangFlipbook(p.pdf, p.nama);
}

/* ===== Flipbook majalah =====
   PDF.js membaca file PDF, StPageFlip membuat efek balik halaman.
   Keduanya dimuat dari internet (CDN) hanya di halaman seri. */
const PDFJS_URL    = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
const PAGEFLIP_URL = 'https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.js';
const PDFJS_LOKAL        = 'lib/pdf.min.js';            /* salinan di folder lib: dipakai kalau CDN tidak bisa dibuka */
const PDFJS_WORKER_LOKAL = 'lib/pdf.worker.min.js';
const PAGEFLIP_LOKAL     = 'lib/page-flip.browser.js';
const LEBAR_RENDER = 1100;   /* ketajaman halaman (piksel). Makin besar makin tajam, tapi makin berat */
const BATASI_TINGGI = false;  /* false = buku memenuhi lebar kotak (halaman besar, perlu scroll ke bawah).
                                true  = lebar dibatasi agar satu halaman penuh muat di tinggi layar (ada ruang coklat di kiri-kanan) */

function muatSkrip(url) {
  return new Promise((selesai, gagal) => {
    const s = document.createElement('script');
    s.src = url;
    s.onload = selesai;
    s.onerror = () => gagal(new Error('Gagal memuat ' + url));
    document.head.appendChild(s);
  });
}

/* Coba dari CDN dulu; kalau gagal, pakai salinan lokal. Hasilnya: 'cdn' atau 'lokal' */
async function muatDenganCadangan(urlCdn, urlLokal) {
  try { await muatSkrip(urlCdn); return 'cdn'; }
  catch (e) { await muatSkrip(urlLokal); return 'lokal'; }
}

async function pasangFlipbook(urlPdf, namaPulau) {
  const kotak  = document.getElementById('flipbook');
  if (!kotak) return;
  const stage  = document.getElementById('flipStage');
  const status = document.getElementById('flipStatus');
  const muat   = document.getElementById('flipMuat');
  const info   = document.getElementById('flipInfo');
  const bPrev  = document.getElementById('flipPrev');
  const bNext  = document.getElementById('flipNext');
  const bFull  = document.getElementById('flipFull');

  const gagal = (pesan) => {
    kotak.classList.add('gagal');
    status.innerHTML = `<p>${pesan}</p><a class="btn" href="${urlPdf}" target="_blank" rel="noopener">Buka PDF di tab baru</a>`;
  };

  /* 1. Muat library. Kalau tidak bisa (misalnya tanpa internet), pakai tampilan PDF biasa sebagai cadangan */
  let sumberPdfjs = 'cdn';
  try {
    [sumberPdfjs] = await Promise.all([muatDenganCadangan(PDFJS_URL, PDFJS_LOKAL), muatDenganCadangan(PAGEFLIP_URL, PAGEFLIP_LOKAL)]);
  } catch (e) {
    kotak.className = 'flipbook mode-iframe';
    kotak.innerHTML = `<div class="pdf-box"><iframe src="${urlPdf}" title="Majalah Seri ${namaPulau}"></iframe></div>`;
    return;
  }

  try {
    /* 2. Buka file PDF */
    pdfjsLib.GlobalWorkerOptions.workerSrc = sumberPdfjs === 'lokal' ? PDFJS_WORKER_LOKAL : PDFJS_WORKER;
    let pdf;
    try {
      /* disableRange/disableStream: PDF diunduh utuh dalam satu permintaan, jadi bisa disimpan sw.js untuk dibaca tanpa internet */
      pdf = await pdfjsLib.getDocument({ url: urlPdf, disableRange: true, disableStream: true }).promise;
    } catch (e) {
      gagal(`File majalah belum tersedia. Pastikan file <b>${urlPdf}</b> ada dan tidak kosong.`);
      return;
    }

    const total = pdf.numPages;
    const hal1  = await pdf.getPage(1);
    const v1    = hal1.getViewport({ scale: 1 });
    const rasio = v1.width / v1.height;          /* lebar : tinggi satu halaman (A4 tegak = 0,707) */

    /* 3. Siapkan kerangka semua halaman (gambarnya menyusul) */
    const daftar = [];
    const gambarHal = {};
    for (let n = 1; n <= total; n++) {
      const el = document.createElement('div');
      el.className = 'halaman-flip';
      if (n === 1 || n === total) el.dataset.density = 'hard';   /* sampul depan dan belakang dibuat kaku */
      el.innerHTML = `<span class="memuat">Memuat halaman ${n}…</span><img alt="Halaman ${n}" draggable="false">`;
      const img = el.querySelector('img');
      img.addEventListener('load', () => el.classList.add('siap'));
      gambarHal[n] = img;
      daftar.push(el);
    }

    /* 4. Batasi lebar buku supaya satu halaman penuh muat di layar */
    const aturLebar = () => {
      const penuh = !!document.fullscreenElement;
      if (!penuh && !BATASI_TINGGI) { stage.style.maxWidth = 'none'; return; }
      const tinggiMaks = Math.max(penuh ? 300 : 520, window.innerHeight - (penuh ? 130 : 240));
      stage.style.maxWidth = Math.round(tinggiMaks * rasio * 2) + 'px';
    };

    /* 5. Buat buku */
    const lebarDasar = 600;
    const flip = new St.PageFlip(stage, {
      width: lebarDasar,
      height: Math.round(lebarDasar / rasio),
      size: 'stretch',
      minWidth: 240, maxWidth: 1400, minHeight: 300, maxHeight: 2400,
      showCover: true,          /* halaman 1 berdiri sendiri sebagai sampul */
      usePortrait: true,        /* di layar sempit tampil satu halaman */
      maxShadowOpacity: 0.5,
      flippingTime: 800
    });
    flip.loadFromHTML(daftar);
    aturLebar();                /* dipasang setelah buku dimuat, karena pustaka ikut mengatur lebar saat memuat */
    flip.update();
    kotak.classList.add('siap');

    /* 6. Penunjuk halaman dan tombol */
    const perbarui = () => {
      const i = flip.getCurrentPageIndex();
      const dua = flip.getOrientation() === 'landscape' && i > 0 && i + 1 < total;
      info.textContent = dua ? `Halaman ${i + 1}–${i + 2} dari ${total}` : `Halaman ${i + 1} dari ${total}`;
      const akhir = i >= total - 1 || (flip.getOrientation() === 'landscape' && i > 0 && i + 1 >= total - 1);
      bPrev.disabled = i === 0;
      bNext.disabled = akhir;
    };
    flip.on('flip', perbarui);
    flip.on('changeOrientation', perbarui);
    perbarui();

    bPrev.addEventListener('click', () => flip.flipPrev());
    bNext.addEventListener('click', () => flip.flipNext());

    if (kotak.requestFullscreen) {
      bFull.addEventListener('click', () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else kotak.requestFullscreen();
      });
    } else {
      bFull.style.display = 'none';
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const aktif = kotak.matches(':hover') || document.fullscreenElement === kotak || kotak.contains(document.activeElement);
      if (!aktif) return;
      e.preventDefault();
      if (e.key === 'ArrowRight') flip.flipNext(); else flip.flipPrev();
    });

    const sesuaikan = () => { aturLebar(); flip.update(); };
    window.addEventListener('resize', sesuaikan);
    document.addEventListener('fullscreenchange', sesuaikan);

    /* 7. Gambar tiap halaman dibuat satu per satu, dimulai dari halaman yang sedang dibuka */
    const sisa = new Set(Object.keys(gambarHal).map(Number));
    let selesai = 0;
    const terdekat = () => {
      const i = flip.getCurrentPageIndex();
      let pilih = null, jarakMin = Infinity;
      sisa.forEach((n) => {
        const j = Math.min(Math.abs(n - (i + 1)), Math.abs(n - (i + 2)));
        if (j < jarakMin) { jarakMin = j; pilih = n; }
      });
      return pilih;
    };
    const gambarkan = async (n) => {
      const hal = n === 1 ? hal1 : await pdf.getPage(n);
      const v0  = hal.getViewport({ scale: 1 });
      const vp  = hal.getViewport({ scale: LEBAR_RENDER / v0.width });
      const kanvas = document.createElement('canvas');
      kanvas.width  = Math.floor(vp.width);
      kanvas.height = Math.floor(vp.height);
      await hal.render({ canvasContext: kanvas.getContext('2d'), viewport: vp }).promise;
      const blob = await new Promise((ok) => kanvas.toBlob(ok, 'image/jpeg', 0.88));
      gambarHal[n].src = URL.createObjectURL(blob);
      hal.cleanup();
    };

    while (sisa.size) {
      const n = terdekat();
      sisa.delete(n);
      try { await gambarkan(n); } catch (e) { /* satu halaman gagal: dibiarkan kosong, lanjut ke berikutnya */ }
      selesai++;
      muat.textContent = selesai < total ? `Menyiapkan halaman… ${selesai} dari ${total}` : '';
    }
  } catch (e) {
    gagal('Majalah tidak bisa ditampilkan sebagai flipbook.');
  }
}

/* ===== Jalankan ===== */
pasangHeader();
pasangFooter();
tampilkanDaftarSeri();
if (halamanSeri) tampilkanSeri();
if (window.lucide) lucide.createIcons();

/* Cadangan luring: sw.js menyimpan halaman yang pernah dibuka, supaya tetap bisa dibuka saat internet terputus.
   Hanya aktif di https (hosting) atau localhost (Live Server). */
const BISA_LURING = 'serviceWorker' in navigator && 'caches' in window &&
  (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');
if (BISA_LURING) {
  navigator.serviceWorker.register('sw.js').catch(() => {});

  /* Di halaman seri: simpan SEMUA foto dan PDF seri ini di latar belakang (setelah halaman selesai dimuat),
     supaya seri yang sudah dibuka sekali bisa dibaca lengkap tanpa internet, bukan hanya foto yang sempat terlihat di layar.
     Dilewati kalau pengunjung menghemat data. Nama simpanan harus sama dengan VERSI di sw.js. */
  if (halamanSeri && !(navigator.connection && navigator.connection.saveData)) {
    window.addEventListener('load', () => setTimeout(() => {
      const daftar = new Set();
      document.querySelectorAll('img[src]').forEach(i => daftar.add(i.getAttribute('src')));
      const dataPulau = typeof SERI !== 'undefined' ? SERI[new URLSearchParams(location.search).get('pulau')] : null;
      if (dataPulau && dataPulau.pdf) daftar.add(dataPulau.pdf);
      caches.open('nusantara-hayati-v1').then(c => Promise.allSettled([...daftar]
        .filter(u => u && !/^(https?:)?\/\//.test(u) && !/^data:/.test(u))
        .map(u => c.match(u).then(sudah => sudah || c.add(u))))).catch(() => {});
    }, 2500));
  }
}
/* =====================================================================
   TOMBOL SPEAKER: memutar file audio MP3 (suara rekamanmu sendiri)
   Tombol muncul di sebelah judul HANYA kalau file audio bagian itu ada.
   Klik = putar, klik lagi = jeda, klik lagi = lanjut.
   (Tempel seluruh blok ini di BARIS PALING BAWAH script.js)
   ===================================================================== */
(function () {
  /* ---- Pengaturan yang boleh kamu ubah ---- */
  const JUDUL_BERSUARA = '.hero h1, .judul, .sub-judul';  /* judul mana yang bisa diberi speaker */
  const LEWATI_DI      = '.majalah';                      /* judul di dalam bagian ini tidak diberi speaker */
  const FOLDER_AUDIO   = 'audio/';                        /* folder tempat file audio (sejajar dengan index.html) */
  const EKSTENSI       = '.mp3';                          /* ubah ke '.m4a' atau '.wav' kalau audiomu berformat itu */
  const TAMPILKAN_TANPA_AUDIO = false;                    /* false = tombol hanya muncul kalau file audionya ada.
                                                             true  = semua tombol tampil (untuk mengecek nama file) */
  const NAMA_BAGIAN_SERI = ['pengantar', 'flora', 'fauna', 'fakta'];   /* urutan judul di halaman seri */

  const IKON_PUTAR = '<svg class="ikon-speaker" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
  const IKON_JEDA  = '<svg class="ikon-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';

  /* ---- Pesan kecil di bawah layar ---- */
  let pesanTimer = null;
  function tampilPesan(teks) {
    let el = document.getElementById('suaraInfo');
    if (!el) {
      el = document.createElement('div');
      el.id = 'suaraInfo';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = teks;
    el.classList.add('tampil');
    clearTimeout(pesanTimer);
    pesanTimer = setTimeout(() => el.classList.remove('tampil'), 9000);
  }

  /* ---- Menentukan nama file audio tiap judul ----
     Halaman seri : audio/NAMAPULAU-pengantar.mp3, -flora, -fauna, -fakta
     Beranda      : audio/beranda-1.mp3, beranda-2.mp3, ... (urut dari atas)
     Judul tertentu bisa diberi nama sendiri: <h2 class="judul" data-audio="nama-file"> */
  const pulau       = (new URLSearchParams(window.location.search).get('pulau') || '').replace(/[^a-z0-9-]/gi, '');
  const halamanSeri = document.getElementById('seri-root') !== null;
  const awalan      = halamanSeri ? (pulau || 'seri') : 'beranda';

  function namaFile(judul, urutan) {
    const khusus = judul.getAttribute('data-audio');
    if (khusus) return FOLDER_AUDIO + khusus + EKSTENSI;
    const bagian = halamanSeri && NAMA_BAGIAN_SERI[urutan] ? NAMA_BAGIAN_SERI[urutan] : String(urutan + 1);
    return FOLDER_AUDIO + awalan + '-' + bagian + EKSTENSI;
  }

  /* ---- Pemutar ---- */
  let sedangBermain = null;   /* audio yang sedang diputar */

  /* Tulisan status di tombol, supaya jelas audio sedang diputar atau berhenti */
  const TEKS = { siap: 'Dengarkan', main: 'Sedang diputar', jeda: 'Dijeda', selesai: 'Dengarkan lagi' };

  function tampilan(tombol, status) {   /* status: siap | main | jeda | selesai */
    tombol.classList.toggle('bersuara', status === 'main');
    tombol.classList.toggle('dijeda', status === 'jeda');
    tombol.querySelector('.suara-teks').textContent = TEKS[status];
    tombol.setAttribute('aria-pressed', status === 'main' ? 'true' : 'false');
    tombol.setAttribute('aria-label', (status === 'main' ? 'Jeda audio. ' : 'Putar audio. ') + 'Status: ' + TEKS[status]);
  }

  function buatTombol(audio, src) {
    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'suara-btn';
    tombol.setAttribute('data-audio', src);
    tombol.title = TAMPILKAN_TANPA_AUDIO ? 'Audio: ' + src : 'Putar atau jeda audio bagian ini';
    tombol.innerHTML = IKON_PUTAR + IKON_JEDA + '<span class="suara-teks"></span>';
    tampilan(tombol, 'siap');

    tombol.addEventListener('click', () => {
      if (!audio.paused) { audio.pause(); return; }                         /* sedang bermain -> jeda */
      if (sedangBermain && sedangBermain !== audio) sedangBermain.pause();  /* audio lain dijeda */
      const gagalPutar = () => tampilPesan(navigator.onLine === false
        ? 'Tidak ada koneksi internet, audio belum bisa diputar.'
        : 'Audio belum tersedia. Simpan filenya di: ' + src);
      if (audio.error) { gagalPutar(); return; }
      const p = audio.play();
      if (p && p.catch) p.catch(gagalPutar);
    });

    audio.addEventListener('play',  () => { sedangBermain = audio; tampilan(tombol, 'main'); });
    audio.addEventListener('pause', () => {
      if (sedangBermain === audio) sedangBermain = null;
      if (audio.ended) return;                                              /* selesai sendiri: diurus 'ended' */
      tampilan(tombol, audio.currentTime > 0.05 ? 'jeda' : 'siap');
    });
    audio.addEventListener('ended', () => { audio.currentTime = 0; tampilan(tombol, 'selesai'); });
    return tombol;
  }

  /* ---- Memasang tombol di sebelah judul yang audionya ada ---- */
  const semuaAudio = [];
  const daftarCek  = [];
  let urutan = 0;

  document.querySelectorAll(JUDUL_BERSUARA).forEach(judul => {
    if (LEWATI_DI && judul.closest(LEWATI_DI)) return;
    const src   = namaFile(judul, urutan++);
    const audio = new Audio();
    audio.preload = 'metadata';
    semuaAudio.push(audio);

    let terpasang = false;
    const pasang = () => {
      if (terpasang) return;
      terpasang = true;
      judul.appendChild(buatTombol(audio, src));
    };
    const catatan = { judul: judul.textContent.trim().slice(0, 40), file: src, ada: false };
    daftarCek.push(catatan);

    audio.addEventListener('loadedmetadata', () => { catatan.ada = true; pasang(); });
    if (TAMPILKAN_TANPA_AUDIO) pasang();
    audio.src = src;
  });

  /* Mode cek nama file: daftar judul dan file yang dicari ditampilkan di Console (F12) */
  if (TAMPILKAN_TANPA_AUDIO && console.table) setTimeout(() => console.table(daftarCek), 1500);

  /* Pindah halaman atau tutup tab: audio ikut berhenti */
  window.addEventListener('pagehide', () => semuaAudio.forEach(a => a.pause()));
})();