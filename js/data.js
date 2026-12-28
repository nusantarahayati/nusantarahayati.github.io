const SERI = {

  /* ================= SERI 1: SUMATRA ================= */
  sumatra: {
    nama: "Sumatra",
    seri: "Seri 1",
    tagline: "Rumah harimau, gajah, orangutan, dan badak, serta tempat tumbuh bunga terbesar.",
    gambar: "img/sumatra.jpg",
    gradien: "linear-gradient(135deg,#be123c,#7f1d1d)",
    warna: "#e11d48",
    pdf: "majalah/sumatra.pdf",
    ciriPeta: [["flora",0],["fauna",0],["fauna",2]],   /* 3 jenis yang ditampilkan di peta beranda: [jenis, nomor urut] */
    ringkasan: "Sumatra berada di zona Asiatis (Paparan Sunda) dan dilalui Pegunungan Bukit Barisan di sisi baratnya. Hutan hujan tropis yang lebat, gunung api, danau, dan rawa gambut menjadikannya salah satu pulau paling kaya hayati. Sumatra dikenal sebagai tempat tumbuh Rafflesia, bunga tunggal terbesar di dunia, dan bunga bangkai, serta menjadi habitat satwa besar seperti harimau, gajah, dan badak.",
    ekosistem: "Hutan hujan dataran rendah sampai pegunungan di sepanjang Bukit Barisan, hutan rawa gambut di pesisir timur, hutan bakau, serta danau vulkanik seperti Danau Toba. Pegunungan membentuk banyak habitat dan menyimpan air bagi sungai-sungai besar.",
    kawasan: ["Taman Nasional Gunung Leuser (Warisan Dunia UNESCO)","Taman Nasional Kerinci Seblat (Warisan Dunia UNESCO)","Taman Nasional Bukit Barisan Selatan (Warisan Dunia UNESCO)","Taman Nasional Way Kambas","Taman Nasional Tesso Nilo"],
    ancaman: "Hutan banyak ditebang untuk membuka kebun dan tambang, kebakaran hutan, perburuan hewan liar, serta hewan yang masuk ke desa dan berkonflik dengan warga.",
    upaya: "Patroli dan pengamanan kawasan, restorasi lahan gambut, pembuatan koridor satwa, serta penangkaran badak sumatra di Way Kambas.",
    flora: [
      { foto:"img/flora/sumatra-rafflesia.jpg", nama:"Rafflesia arnoldii (Padma Raksasa)", latin:"Rafflesia arnoldii", status:"Puspa Langka", warna:"biru",
        ket:"Bunga tunggal terbesar di dunia, diameternya bisa mencapai sekitar 1 meter. Tumbuhan parasit tanpa daun, batang, dan akar sejati yang menumpang pada liana Tetrastigma. Ditetapkan sebagai puspa langka nasional." },
      { foto:"img/flora/sumatra-bunga-bangkai.jpg", nama:"Bunga Bangkai", latin:"Amorphophallus titanum", status:"Dilindungi", warna:"biru",
        ket:"Bunga majemuk tertinggi di dunia yang bisa mencapai sekitar 3 meter. Mekar hanya beberapa hari dan mengeluarkan bau busuk untuk menarik serangga penyerbuk." },
      { foto:"img/flora/sumatra-kantong-semar.jpg", nama:"Kantong Semar", latin:"Nepenthes", status:"Dilindungi", warna:"kuning",
        ket:"Tumbuhan karnivora yang memanfaatkan ujung daunnya yang membentuk corong perangkap untuk menangkap serangga." },
      { foto:"img/flora/sumatra-kemenyan.jpg", nama:"Kemenyan", latin:"Styrax benzoin", status:"Penghasil getah", warna:"hijau",
        ket:"Pohon yang getahnya disadap menjadi kemenyan, bahan dupa dan wewangian. Menjadi sumber penghasilan masyarakat di sekitar hutan Sumatra bagian utara." },
      { foto:"img/flora/sumatra-kapur-barus.jpg", nama:"Kapur Barus", latin:"Dryobalanops aromatica", status:"Penghasil kapur barus", warna:"hijau",
        ket:"Pohon besar dari suku Dipterocarpaceae yang kayu dan getahnya menghasilkan kristal kapur barus. Kapur dari daerah Barus di Sumatra Utara sudah diperdagangkan sejak berabad-abad lalu untuk obat, pengawet, dan wewangian." }
    ],
    fauna: [
      { foto:"img/fauna/sumatra-harimau.jpg", nama:"Harimau Sumatra", latin:"Panthera tigris sumatrae", status:"Kritis (CR)", warna:"merah",
        ket:"Satu-satunya harimau yang masih tersisa di Indonesia setelah harimau Jawa dan Bali punah. Tubuhnya paling kecil di antara subspesies harimau yang masih hidup, dengan loreng yang rapat." },
      { foto:"img/fauna/sumatra-gajah.jpg", nama:"Gajah Sumatra", latin:"Elephas maximus sumatranus", status:"Kritis (CR)", warna:"merah",
        ket:"Mamalia darat terbesar di Indonesia. Pemakan tumbuhan yang berperan menyebarkan biji dan membuka jalur di hutan lebat." },
      { foto:"img/fauna/sumatra-orangutan.jpg", nama:"Orangutan Sumatra", latin:"Pongo abelii", status:"Kritis (CR)", warna:"merah",
        ket:"Hanya ditemukan di bagian utara Sumatra, terutama di ekosistem Leuser. Kerabat orangutan Kalimantan ini berambut lebih terang dan lebih panjang." },
      { foto:"img/fauna/sumatra-badak.jpg", nama:"Badak Sumatra", latin:"Dicerorhinus sumatrensis", status:"Kritis (CR)", warna:"merah",
        ket:"Badak bercula dua yang paling kecil dan berambut. Populasinya sangat sedikit dan hidup tersebar di hutan yang terpisah-pisah." },
      { foto:"img/fauna/sumatra-tapir-asia.jpg", nama:"Tapir Asia", latin:"Tapirus indicus", status:"Terancam (EN)", warna:"oranye",
        ket:"Mamalia berbadan hitam dengan bagian tengah hingga belakang berwarna putih. Pola dua warna ini menyamarkan bentuk tubuhnya di bawah naungan hutan. Moncongnya memanjang seperti belalai pendek untuk meraih daun dan buah." }
    ]
  },

  /* ================= SERI 2: JAWA ================= */
  jawa: {
    nama: "Jawa",
    seri: "Seri 2",
    tagline: "Pulau dengan penduduk terpadat yang masih menyimpan hutan hujan, gunung api, dan satwa langka endemik.",
    gambar: "img/jawa.jpg",
    gradien: "linear-gradient(135deg,#b45309,#78350f)",
    warna: "#d97706",
    pdf: "majalah/jawa.pdf",
    ciriPeta: [["flora",0],["fauna",1],["fauna",3]],   /* 3 jenis yang ditampilkan di peta beranda: [jenis, nomor urut] */
    ringkasan: "Pulau Jawa berada di zona Asiatis (Paparan Sunda). Tanah vulkanik yang subur, curah hujan yang beragam, dan rentang ketinggian dari pantai hingga puncak gunung membentuk banyak ekosistem, mulai dari hutan hujan pegunungan, hutan jati musiman, sampai hutan bakau. Di dalamnya hidup beberapa satwa endemik yang tidak ditemukan di pulau lain.",
    ekosistem: "Hutan hujan tropis pegunungan, hutan jati yang menggugurkan daun saat kemarau, hutan bakau di pesisir, serta savana di kawasan Baluran. Gunung api yang abu vulkaniknya dapat menyuburkan tanah, sehingga tumbuhan dapat tumbuh dengan baik.",
    kawasan: ["Taman Nasional Ujung Kulon","Taman Nasional Gunung Gede Pangrango","Taman Nasional Bromo Tengger Semeru","Taman Nasional Baluran","Taman Nasional Meru Betiri"],
    ancaman: "Alih fungsi lahan, perburuan dan perdagangan satwa liar, serta tekanan kepadatan penduduk.",
    upaya: "Perlindungan habitat di taman nasional, penangkaran satwa, serta pendidikan konservasi.",
    flora: [
      { foto:"img/flora/jawa-edelweis.jpg", nama:"Edelweis Jawa", latin:"Anaphalis javanica", status:"Dilindungi", warna:"biru",
        ket:"Tumbuh di tanah vulkanik pegunungan pada ketinggian di atas sekitar 2.000 mdpl. Bunganya awet dan tidak mudah layu sehingga dijuluki bunga abadi." },
      { foto:"img/flora/jawa-sedap.jpg", nama:"Bunga Sedap Malam", latin:"Polianthes tuberosa", status:"Dilindungi", warna:"biru",
        ket:"Tanaman hias hijau abadi dari suku Asparagaceae (dahulu Agavaceae) yang terkenal karena aromanya yang sangat wangi dan mekar di malam hari." },
      { foto:"img/flora/jawa-jati.jpg", nama:"Jati", latin:"Tectona grandis", status:"Kayu bernilai tinggi", warna:"hijau",
        ket:"Pohon yang menggugurkan daun saat musim kemarau. Kayunya kuat dan awet sehingga luas dibudidayakan di hutan Jawa." },
      { foto:"img/flora/jawa-melati.jpg", nama:"Melati Putih", latin:"Jasminum sambac", status:"Puspa Bangsa", warna:"kuning",
        ket:"Ditetapkan sebagai puspa bangsa Indonesia. Bunganya harum dan dipakai untuk rangkaian adat, teh melati, dan minyak wangi." }
    ],
    fauna: [
      { foto:"img/fauna/jawa-macan-tutul.jpg", nama:"Macan Tutul Jawa", latin:"Panthera pardus melas", status:"Kritis (CR)", warna:"merah",
        ket:"Predator puncak endemik Jawa. Bulunya kuning berbintik hitam, ada pula varian hitam yang disebut macan kumbang. Habitatnya terus menyempit." },
      { foto:"img/fauna/jawa-badak.jpg", nama:"Badak Jawa", latin:"Rhinoceros sondaicus", status:"Kritis (CR)", warna:"merah",
        ket:"Badak bercula satu yang kini hanya tersisa di Taman Nasional Ujung Kulon. Termasuk salah satu mamalia paling langka di dunia." },
      { foto:"img/fauna/jawa-owa.jpg", nama:"Owa Jawa", latin:"Hylobates moloch", status:"Terancam (EN)", warna:"oranye",
        ket:"Primata endemik yang bergerak dengan berayun di antara dahan (brakiasi). Terkenal dengan suara panggilannya yang nyaring di pagi hari." },
      { foto:"img/fauna/jawa-elang.jpg", nama:"Elang Jawa", latin:"Nisaetus bartelsi", status:"Terancam (EN)", warna:"oranye",
        ket:"Burung pemangsa endemik Jawa dengan jambul menonjol di kepala. Sering dikaitkan dengan lambang Garuda dan ditetapkan sebagai satwa langka nasional." },
      { foto:"img/fauna/jawa-banteng.jpg", nama:"Banteng", latin:"Bos javanicus", status:"Terancam (EN)", warna:"oranye",
        ket:"Sapi liar bertanduk, dengan kaki bawah dan pantatnya yang berwarna putih. Hidup berkelompok di padang rumput dan hutan terbuka, misalnya di Baluran, Alas Purwo, dan Ujung Kulon." },
      { foto:"img/fauna/jawa-merak-hijau.jpg", nama:"Merak Hijau", latin:"Pavo muticus", status:"Terancam (EN)", warna:"oranye",
        ket:"Burung berjambul tegak dengan bulu hijau mengilap. Memiliki bulu penutup ekor yang panjang dan dikembangkan seperti kipas saat menarik betina. Di Jawa masih ditemukan antara lain di Baluran dan Alas Purwo." }
    ]
  },

  /* ================= SERI 3: BALI ================= */
  bali: {
    nama: "Bali",
    seri: "Seri 3",
    tagline: "Pulau kecil di tepi zona Asiatis yang menyimpan jalak bali, hutan monsun, dan terumbu karang, dengan budaya yang hidup berdampingan dengan alam.",
    gambar: "img/bali.jpg",
    gradien: "linear-gradient(135deg,#2563eb,#1e3a8a)",
    warna: "#2563eb",
    pdf: "majalah/bali.pdf",
    ciriPeta: [["flora",0],["fauna",0],["fauna",3]],   /* 3 jenis yang ditampilkan di peta beranda: [jenis, nomor urut] */
    ringkasan: "Bali berada di zona Asiatis, tepat di sebelah timur Pulau Jawa. Garis Wallace melintasi Selat Lombok yang memisahkan Bali dari Lombok. Meski luasnya kecil, Bali memiliki gunung api, danau kawah, hutan monsun, savana, hutan bakau, dan terumbu karang. Masyarakatnya menjaga alam lewat budaya, misalnya konsep Tri Hita Karana (keharmonisan manusia, alam, dan Tuhan), sistem subak, dan hutan suci di sekitar pura.",
    ekosistem: "Hutan monsun dan savana di Bali Barat, hutan hujan pegunungan di sekitar Gunung Batur, Gunung Agung, dan Gunung Batukaru, danau kawah seperti Danau Bratan, hutan bakau di Teluk Benoa, serta terumbu karang di Pulau Menjangan, Amed, dan Nusa Penida.",
    kawasan: ["Taman Nasional Bali Barat","Taman Hutan Raya Ngurah Rai (hutan bakau)","Cagar Alam Batukaru","Kawasan Konservasi Perairan Nusa Penida","Kebun Raya Bali di Bedugul"],
    ancaman: "Alih fungsi lahan akibat pariwisata dan permukiman, sampah plastik, penurunan kualitas air dan terumbu karang, serta perburuan dan perdagangan satwa.",
    upaya: "Penangkaran dan pelepasliaran jalak bali, pelestarian penyu, pengelolaan sampah, serta menjaga hutan dan sumber air lewat budaya dan aturan adat (awig-awig).",
    flora: [
      { foto:"img/flora/bali-majegau.jpg", nama:"Majegau", latin:"Dysoxylum densiflorum", status:"Flora identitas Bali", warna:"kuning",
        ket:"Pohon yang ditetapkan sebagai flora identitas Provinsi Bali. Kayunya padat dan harum, dipakai untuk bangunan adat dan benda-benda sakral." },
      { foto:"img/flora/bali-beringin.jpg", nama:"Beringin", latin:"Ficus benjamina", status:"Pohon suci", warna:"hijau",
        ket:"Pohon besar dengan akar gantung yang menopang batangnya. Sering tumbuh di halaman pura dan dihormati sebagai pohon suci. Buah aranya menjadi makanan burung dan kelelawar." },
      { foto:"img/flora/bali-bambu.jpg", nama:"Bambu", latin:"Bambusa spp.", status:"Tumbuhan serbaguna", warna:"hijau",
        ket:"Rumput raksasa (suku Poaceae) yang tumbuh sangat cepat. Dimanfaatkan untuk bahan bangunan, penjor, alat musik, dan kerajinan, serta membantu menahan erosi." },
      { foto:"img/flora/bali-padi.jpg", nama:"Padi", latin:"Oryza sativa", status:"Warisan Dunia (Subak)", warna:"hijau",
        ket:"Ditanam di sawah terasering yang diairi sistem subak, irigasi tradisional yang ditetapkan sebagai Warisan Dunia UNESCO. Subak membagi air secara adil dan selaras dengan alam." }
    ],
    fauna: [
      { foto:"img/fauna/bali-jalak.jpg", nama:"Jalak Bali", latin:"Leucopsar rothschildi", status:"Kritis (CR)", warna:"merah",
        ket:"Burung endemik Bali berbulu putih dengan ujung sayap dan ekor hitam serta kulit biru di sekitar mata. Menjadi fauna identitas Provinsi Bali dan dilestarikan di Taman Nasional Bali Barat." },
      { foto:"img/fauna/bali-harimau.jpg", nama:"Harimau Bali", latin:"Panthera tigris balica", status:"Punah (EX)", warna:"merah",
        ket:"Subspesies harimau terkecil yang dulu hidup di Bali. Individu terakhir yang diketahui mati sekitar tahun 1937 akibat perburuan dan hilangnya habitat. Menjadi pengingat pentingnya konservasi." },
      { foto:"img/fauna/bali-monyet.jpg", nama:"Monyet Ekor Panjang", latin:"Macaca fascicularis", status:"Terancam (EN)", warna:"oranye",
        ket:"Primata pemakan segala (omnivora) yang hidup berkelompok. Mudah ditemui di sekitar pura dan hutan wisata di Bali, seperti Ubud dan Sangeh." },
      { foto:"img/fauna/bali-penyu.jpg", nama:"Penyu Hijau", latin:"Chelonia mydas", status:"Dilindungi", warna:"biru",
        ket:"Reptil laut yang bertelur di pantai berpasir. Tukik menetas lalu bergerak ke laut, tetapi hanya sebagian kecil yang mencapai dewasa. Di Bali dilestarikan lewat penangkaran dan pelepasan tukik." }
    ]
  },

  /* ================= SERI 4: KALIMANTAN ================= */
  kalimantan: {
    nama: "Kalimantan",
    seri: "Seri 4",
    tagline: "Hutan hujan tropis yang menjadi rumah orangutan, bekantan, dan tumbuhan-tumbuhan unik.",
    gambar: "img/kalimantan.jpg",
    gradien: "linear-gradient(135deg,#166534,#14532d)",
    warna: "#15803d",
    pdf: "majalah/kalimantan.pdf",
    ciriPeta: [["flora",0],["fauna",0],["fauna",1]],   /* 3 jenis yang ditampilkan di peta beranda: [jenis, nomor urut] */
    ringkasan: "Kalimantan adalah bagian dari Pulau Borneo yang menyimpan salah satu hutan hujan tertua di dunia, di zona Asiatis (Paparan Sunda). Iklim hangat dan lembap sepanjang tahun membentuk hutan dengan lapisan tajuk bertingkat. Di sini hidup banyak jenis endemik, dari primata sampai tumbuhan pemakan serangga.",
    ekosistem: "Hutan hujan dataran rendah yang didominasi suku Dipterocarpaceae, hutan rawa gambut, hutan kerangas di tanah berpasir yang miskin hara, serta hutan bakau di pesisir. Hutan bertingkat menyediakan banyak relung bagi satwa.",
    kawasan: ["Taman Nasional Tanjung Puting","Taman Nasional Kutai","Taman Nasional Betung Kerihun dan Danau Sentarum","Taman Nasional Sebangau"],
    ancaman: "Deforestasi, kebakaran hutan dan lahan gambut, serta pembukaan lahan untuk perkebunan dan pertambangan.",
    upaya: "Rehabilitasi dan pelepasliaran orangutan, restorasi lahan gambut, perlindungan koridor satwa, dan pengelolaan hutan berkelanjutan.",
    flora: [
      { foto:"img/flora/kalimantan-anggrek-hitam.jpg", nama:"Anggrek Hitam", latin:"Coelogyne pandurata", status:"Dilindungi", warna:"biru",
        ket:"Terkenal karena bibir bunganya (labellum) berwarna hitam dengan kelopak hijau. Ditetapkan sebagai flora identitas Kalimantan Timur." },
      { foto:"img/flora/kalimantan-kantong-semar.jpg", nama:"Kantong Semar", latin:"Nepenthes spp.", status:"Tumbuhan karnivora", warna:"hijau",
        ket:"Menjebak serangga dengan daun yang berubah menjadi kantong berisi cairan pencerna. Cara ini membantu memperoleh nitrogen di tanah yang miskin hara." },
      { foto:"img/flora/kalimantan-ulin.jpg", nama:"Ulin (Kayu Besi)", latin:"Eusideroxylon zwageri", status:"Rentan (VU)", warna:"kuning",
        ket:"Kayunya sangat keras, tahan air, dan awet sehingga dipakai untuk tiang rumah dan jembatan. Pertumbuhannya sangat lambat." },
      { foto:"img/flora/kalimantan-meranti.jpg", nama:"Meranti", latin:"Shorea spp.", status:"Pohon kanopi", warna:"hijau",
        ket:"Anggota suku Dipterocarpaceae yang menjadi penyusun utama hutan hujan Kalimantan. Buahnya bersayap sehingga berputar seperti baling-baling saat jatuh." },
      { foto:"img/flora/kalimantan-tengkawang.jpg", nama:"Tengkawang", latin:"Shorea spp.", status:"Penghasil lemak nabati", warna:"hijau",
        ket:"Pohon dari suku Dipterocarpaceae yang bijinya diolah menjadi lemak tengkawang untuk bahan kosmetik dan makanan. Masyarakat Dayak menanamnya di kebun hutan tradisional yang disebut tembawang." }
    ],
    fauna: [
      { foto:"img/fauna/kalimantan-orangutan.jpg", nama:"Orangutan Kalimantan", latin:"Pongo pygmaeus", status:"Kritis (CR)", warna:"merah",
        ket:"Primata arboreal terbesar di dunia yang memiliki tubuh kekar dan besar tanpa ekor. Seluruh tubuh satwa ini diselimuti oleh rambut panjang kasar berwarna merah bata hingga cokelat tua, kecuali pada bagian wajah, telinga, telapak tangan dan kakinya." },
      { foto:"img/fauna/kalimantan-bekantan.jpg", nama:"Bekantan", latin:"Nasalis larvatus", status:"Terancam (EN)", warna:"oranye",
        ket:"Monyet berhidung panjang yang hanya ditemukan di Pulau Borneo. Pandai berenang, hidup di hutan bakau dan tepi sungai, dan memakan daun." },
      { foto:"img/fauna/kalimantan-enggang.jpg", nama:"Enggang Gading", latin:"Rhinoplax vigil", status:"Kritis (CR)", warna:"merah",
        ket:"Burung dengan balung padat di paruhnya. Terancam akibat perburuan dan hilangnya pohon sarang. Dalam budaya Dayak dianggap burung suci." },
      { foto:"img/fauna/kalimantan-pesut.jpg", nama:"Pesut Mahakam", latin:"Orcaella brevirostris", status:"Kritis (CR)", warna:"merah",
        ket:"Mamalia air yang hidup di Sungai Mahakam, berkepala bulat tanpa paruh. Populasinya sangat sedikit sehingga perlu perlindungan segera." },
      { foto:"img/fauna/kalimantan-macan-dahan.jpg", nama:"Macan Dahan", latin:"Neofelis diardi", status:"Rentan (VU)", warna:"kuning",
        ket:"Kucing besar pemanjat pohon dengan corak bulu seperti awan dan taring yang panjang. Ekornya yang panjang membantunya menjaga keseimbangan di dahan. Hanya ditemukan di Kalimantan dan Sumatra." },
      { foto:"img/fauna/kalimantan-beruang-madu.jpg", nama:"Beruang Madu", latin:"Helarctos malayanus", status:"Rentan (VU)", warna:"kuning",
        ket:"Beruang terkecil di dunia dengan tanda kuning berbentuk setengah lingkaran di dadanya. Pandai memanjat, memakan buah, serangga, dan madu dengan lidahnya yang panjang." }
    ]
  },

  /* ================= SERI 5: SULAWESI ================= */
  sulawesi: {
    nama: "Sulawesi",
    seri: "Seri 5",
    tagline: "Pulau berbentuk huruf K di zona peralihan (kawasan Wallacea) dengan banyak satwa endemik yang tidak ada di tempat lain.",
    gambar: "img/sulawesi.jpg",
    gradien: "linear-gradient(135deg,#0e7490,#164e63)",
    warna: "#0891b2",
    pdf: "majalah/sulawesi.pdf",
    ciriPeta: [["flora",0],["fauna",0],["fauna",3]],   /* 3 jenis yang ditampilkan di peta beranda: [jenis, nomor urut] */
    ringkasan: "Pulau ini tidak pernah menyatu dengan daratan Asia maupun Australia. Karena terpisah sejak dulu, hewan dan tumbuhannya berkembang sendiri sehingga banyak yang unik dan hanya ada di sini (endemik). Gabungan ciri khas hewan Asia dan Australia membuat Sulawesi menjadi tempat belajar alam yang sangat menarik bagi para ilmuwan.",
    ekosistem: "Hutan hujan dataran rendah sampai pegunungan, hutan bakau, padang savana, dan terumbu karang yang kaya di perairan Bunaken dan Wakatobi. Pulau yang bergunung-gunung menciptakan banyak habitat yang terpisah.",
    kawasan: ["Taman Nasional Lore Lindu","Taman Nasional Bogani Nani Wartabone","Cagar Alam Tangkoko","Taman Nasional Bunaken","Taman Nasional Wakatobi"],
    ancaman: "Perburuan satwa, penebangan liar, pembukaan lahan, dan perdagangan satwa liar.",
    upaya: "Perlindungan lokasi bertelur maleo, penangkaran anoa, patroli kawasan, dan pelibatan masyarakat sekitar hutan.",
    flora: [
      { foto:"img/flora/sulawesi-eboni.jpg", nama:"Eboni (Kayu Hitam)", latin:"Diospyros celebica", status:"Rentan (VU)", warna:"kuning",
        ket:"Pohon endemik Sulawesi dengan kayu hitam bergaris yang sangat bernilai. Penebangan berlebihan membuat jumlahnya menurun." },
      { foto:"img/flora/sulawesi-damar.jpg", nama:"Damar", latin:"Agathis dammara", status:"Penghasil resin", warna:"hijau",
        ket:"Tumbuhan berbiji terbuka (gymnospermae). Penghasil resin utama untuk bahan baku industri cat, vernis, dan perekat." },
      { foto:"img/flora/sulawesi-rotan.jpg", nama:"Rotan", latin:"Calamus spp.", status:"Hasil hutan bukan kayu", warna:"hijau",
        ket:"Memiliki batang kuat dan lentur untuk bahan baku furnitur serta kerajinan anyaman. Indonesia merupakan salah satu penghasil rotan terbesar di dunia, dengan habitat alami yang tersebar luas di hutan hujan tropis Kalimantan, Sumatra, dan Sulawesi." },
      { foto:"img/flora/sulawesi-sagu.jpg", nama:"Sagu", latin:"Metroxylon sagu", status:"Pangan lokal", warna:"hijau",
        ket:"Palem penghasil pati di batangnya. Menjadi sumber karbohidrat bagi sebagian masyarakat, misalnya untuk makanan kapurung." }
    ],
    fauna: [
      { foto:"img/fauna/sulawesi-anoa.jpg", nama:"Anoa", latin:"Bubalus spp.", status:"Terancam (EN)", warna:"oranye",
        ket:"Kerbau kerdil endemik Sulawesi. Ada dua jenis: anoa dataran rendah dan anoa pegunungan. Pemalu dan hidup di hutan yang lebat." },
      { foto:"img/fauna/sulawesi-babirusa.jpg", nama:"Babirusa", latin:"Babyrousa spp.", status:"Rentan (VU)", warna:"kuning",
        ket:"Mamalia mirip babi dengan taring atas yang tumbuh melengkung ke belakang menembus moncongnya." },
      { foto:"img/fauna/sulawesi-tarsius.jpg", nama:"Tarsius", latin:"Tarsius spp.", status:"Dilindungi", warna:"biru",
        ket:"Primata kecil bermata sangat besar yang aktif di malam hari (nokturnal). Mampu melompat jauh dan memakan serangga." },
      { foto:"img/fauna/sulawesi-maleo.jpg", nama:"Maleo", latin:"Macrocephalon maleo", status:"Terancam (EN)", warna:"oranye",
        ket:"Burung endemik yang mengubur telurnya di tanah hangat dan membiarkan panas bumi menetaskannya, tanpa dierami induk." },
      { foto:"img/fauna/sulawesi-yaki.jpg", nama:"Yaki (Monyet Hitam Sulawesi)", latin:"Macaca nigra", status:"Kritis (CR)", warna:"merah",
        ket:"Monyet berbulu hitam dengan jambul yang mencuat dan pantat berwarna merah muda. Hanya ditemukan di ujung utara Sulawesi, antara lain di Cagar Alam Tangkoko. Hidup berkelompok dan memakan buah." }
    ]
  },

  /* ================= SERI 6: PAPUA ================= */
  papua: {
    nama: "Papua",
    seri: "Seri 6",
    tagline: "Hutan hujan terluas di Indonesia dengan burung cenderawasih, satwa berkantung, dan pegunungan berselimut es di wilayah tropis.",
    gambar: "img/papua.jpg",
    gradien: "linear-gradient(135deg,#7e22ce,#581c87)",
    warna: "#9333ea",
    pdf: "majalah/papua.pdf",
    ciriPeta: [["flora",2],["fauna",0],["fauna",2]],   /* 3 jenis yang ditampilkan di peta beranda: [jenis, nomor urut] */
    ringkasan: "Papua berada di zona Australis (Paparan Sahul), sehingga fauna dan florannya berbeda dari Indonesia bagian barat. Pulau ini memiliki hutan hujan yang sangat luas, pegunungan tinggi, rawa, hingga terumbu karang. Ciri khas faunanya antara lain hewan berkantung (marsupialia), mamalia bertelur (monotremata), dan burung cenderawasih.",
    ekosistem: "Hutan hujan tropis yang luas, rawa sagu, savana di wilayah selatan, pegunungan tinggi seperti Puncak Jaya dengan tutupan es yang kian menyusut, serta terumbu karang di perairan Raja Ampat.",
    kawasan: ["Taman Nasional Lorentz (Warisan Dunia UNESCO)","Taman Nasional Wasur","Taman Nasional Teluk Cenderawasih","Kawasan Konservasi Perairan Raja Ampat","Cagar Alam Pegunungan Cycloop"],
    ancaman: "Pembalakan liar, pembukaan lahan untuk tambang dan perkebunan, serta perburuan satwa.",
    upaya: "Perlindungan kawasan, pengelolaan berbasis masyarakat adat seperti sasi (larangan sementara memanen sumber daya agar sempat pulih), dan ekowisata.",
    flora: [
      { foto:"img/flora/papua-matoa.jpg", nama:"Matoa", latin:"Pometia pinnata", status:"Buah khas", warna:"hijau",
        ket:"Pohon penghasil buah khas Papua dengan rasa perpaduan lengkeng dan rambutan. Kayunya juga dimanfaatkan." },
      { foto:"img/flora/papua-buah-merah.jpg", nama:"Buah Merah", latin:"Pandanus conoideus", status:"Pangan & obat tradisional", warna:"hijau",
        ket:"Buahnya panjang berwarna merah dan diolah menjadi minyak yang mengandung karotenoid dan tokoferol. Dipakai sebagai bahan pangan dan pengobatan tradisional." },
      { foto:"img/flora/papua-sarang-semut.jpg", nama:"Sarang Semut", latin:"Myrmecodia pendans", status:"Epifit", warna:"hijau",
        ket:"Menempel di pohon dengan umbi berongga yang dihuni semut. Terjadi simbiosis mutualisme: semut mendapat rumah, tumbuhan mendapat zat hara. Dipakai sebagai obat tradisional." },
      { foto:"img/flora/papua-anggrek.jpg", nama:"Anggrek Papua", latin:"Orchidaceae", status:"Kaya spesies", warna:"hijau",
        ket:"Pulau Papua (Nugini) menjadi rumah bagi ribuan jenis anggrek, banyak di antaranya endemik dan hidup menempel di pohon." },
      { foto:"img/flora/papua-merbau.jpg", nama:"Merbau", latin:"Intsia bijuga", status:"Kayu bernilai tinggi", warna:"hijau",
        ket:"Pohon besar penghasil kayu keras berwarna cokelat kemerahan yang banyak diminati untuk lantai dan bangunan. Penebangan berlebihan dan perdagangan kayu ilegal membuat populasinya menurun di hutan Papua." },
      { foto:"img/flora/papua-rhododendron.jpg", nama:"Rhododendron Papua", latin:"Rhododendron spp. (Vireya)", status:"Flora pegunungan", warna:"hijau",
        ket:"Pulau Nugini menjadi pusat keragaman rhododendron kelompok Vireya. Bunganya berwarna cerah, mulai dari merah, jingga, sampai putih, dan banyak jenisnya tumbuh di hutan pegunungan yang sejuk." }
    ],
    fauna: [
      { foto:"img/fauna/papua-cenderawasih.jpg", nama:"Cenderawasih", latin:"Paradisaeidae", status:"Dilindungi", warna:"biru",
        ket:"Burung surga dengan bulu hias yang indah. Pejantan menari untuk menarik betina. Banyak jenisnya hanya hidup di Papua dan pulau sekitarnya." },
      { foto:"img/fauna/papua-kasuari.jpg", nama:"Kasuari", latin:"Casuarius spp.", status:"Dilindungi", warna:"biru",
        ket:"Burung besar yang tidak dapat terbang, berkaki kuat, dan berbalung di kepala. Berperan menyebarkan biji buah hutan." },
      { foto:"img/fauna/papua-kanguru-pohon.jpg", nama:"Kanguru Pohon", latin:"Dendrolagus spp.", status:"Dilindungi", warna:"biru",
        ket:"Kanguru yang beradaptasi hidup di pohon dengan lengan kuat dan ekor panjang untuk menjaga keseimbangan. Termasuk marsupialia: anak dibesarkan dalam kantong." },
      { foto:"img/fauna/papua-landak-irian.jpg", nama:"Landak Irian (Ekidna Moncong Panjang)", latin:"Zaglossus bruijni", status:"Kritis (CR)", warna:"merah",
        ket:"Mamalia bertelur (monotremata) bermoncong panjang dan berduri. Mencari cacing tanah dengan lidahnya yang panjang." },
      { foto:"img/fauna/papua-kuskus.jpg", nama:"Kuskus Tutul", latin:"Spilocuscus maculatus", status:"Dilindungi", warna:"biru",
        ket:"Hewan berkantung (marsupialia) pemanjat pohon yang aktif di malam hari. Ekornya dapat memegang dahan, dan makanannya daun serta buah. Jantan dan betina berbeda corak: jantan berbintik putih, betina lebih polos." },
      { foto:"img/fauna/papua-mambruk.jpg", nama:"Mambruk", latin:"Goura spp.", status:"Dilindungi", warna:"biru",
        ket:"Merpati terbesar di dunia dengan jambul bulu menyerupai kipas di kepala. Lebih sering berjalan di lantai hutan untuk mencari buah jatuh dan biji, lalu tidur di dahan pohon." }
    ]
  }
};

/* ===== SUMBER FOTO & KREDIT ILUSTRASI =====
   Tampil di bagian "Tentang Majalah Ini" pada setiap halaman seri.
   1) Ganti tulisan di dalam tanda [ ... ] dengan sumber yang sebenarnya. Baris yang tidak dipakai boleh dihapus.
   2) Sumber foto tiap jenis (opsional): tambahkan  sumber:"Nama fotografer / Wikimedia Commons / lisensi"
      di dalam data jenis itu, misalnya setelah  status:"..." . Akan tampil sebagai daftar di bawahnya.
   3) Mau tulisan kecil langsung di atas foto? Tambahkan  kredit:"Foto: ..."  di data jenis itu. */
const KREDIT = {
  foto: "Dihimpun dari Pinterest (pinterest.com) dan hasil pencarian Google Images. Hak cipta setiap foto tetap milik pemilik aslinya. Digunakan hanya untuk keperluan pendidikan, tidak untuk tujuan komersial.",
  ilustrasi: "Dihimpun dari Pinterest (pinterest.com) dan hasil pencarian Google Images. Hak cipta setiap ilustrasi tetap milik pembuat aslinya. Digunakan hanya untuk keperluan pendidikan, tidak untuk tujuan komersial."
};