document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('kalkulator-form');
    const hasilContainer = document.getElementById('hasil');
    
    // Set tahun sekarang sebagai default
    document.getElementById('tahun').value = new Date().getFullYear();

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const tanggal = parseInt(document.getElementById('tanggal').value);
        const bulan = parseInt(document.getElementById('bulan').value);
        const tahun = parseInt(document.getElementById('tahun').value);

        if (isNaN(tanggal) || isNaN(bulan) || isNaN(tahun)) {
            alert("Harap isi semua kolom tanggal, bulan, dan tahun dengan benar.");
            return;
        }

        // Kalkulasi
        const hpht = new Date(tahun, bulan, tanggal);
        
        // 1. Hitung HPL (Hari Perkiraan Lahir) - Rumus Naegele: HPHT + 7 hari, - 3 bulan, + 1 tahun
        const hpl = new Date(hpht);
        hpl.setDate(hpht.getDate() + 7);
        hpl.setMonth(hpht.getMonth() - 3);
        hpl.setFullYear(hpht.getFullYear() + 1);

        // 2. Hitung Usia Kehamilan
        const hariIni = new Date();
        const selisihWaktu = hariIni.getTime() - hpht.getTime();
        const selisihHari = Math.floor(selisihWaktu / (1000 * 3600 * 24));
        
        if (selisihHari < 0) {
            alert("Tanggal HPHT tidak boleh di masa depan.");
            return;
        }

        const mingguKehamilan = Math.floor(selisihHari / 7);
        const sisaHari = selisihHari % 7;

        // 3. Tentukan Trimester
        let trimester;
        if (mingguKehamilan >= 0 && mingguKehamilan <= 13) {
            trimester = "Trimester 1";
        } else if (mingguKehamilan >= 14 && mingguKehamilan <= 27) {
            trimester = "Trimester 2";
        } else if (mingguKehamilan >= 28) {
            trimester = "Trimester 3";
        } else {
            trimester = "-";
        }

        // Tampilkan Hasil
        tampilkanHasil(hpl, mingguKehamilan, sisaHari, trimester);
    });

    function tampilkanHasil(hpl, minggu, hari, trimester) {
        const opsiFormatTanggal = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        
        document.getElementById('hpl').textContent = hpl.toLocaleDateString('id-ID', opsiFormatTanggal);
        document.getElementById('usia-kehamilan').textContent = `${minggu} minggu, ${hari} hari`;
        document.getElementById('trimester').textContent = trimester;

        tampilkanInfoPerkembangan(minggu + 1); // Tambah 1 karena array dimulai dari index 0 untuk minggu ke-1

        hasilContainer.classList.remove('sembunyi');
    }

    function tampilkanInfoPerkembangan(minggu) {
        const infoContainer = document.getElementById('info-perkembangan');
        const perkembanganContainer = document.getElementById('perkembangan-janin');
        
        const info = dataPerkembangan[minggu -1]; // Ambil data dari array

        if (info) {
            perkembanganContainer.innerHTML = `
                <h4>${info.judul}</h4>
                <p>${info.deskripsi}</p>
                <p><strong>Ukuran Janin:</strong> ${info.ukuran}</p>
            `;
            infoContainer.classList.remove('sembunyi');
        } else {
             perkembanganContainer.innerHTML = `<p>Informasi untuk minggu ke-${minggu} belum tersedia.</p>`;
             infoContainer.classList.add('sembunyi');
        }
    }

});

const dataPerkembangan = [
    { minggu: 1, judul: 'Minggu ke-1', deskripsi: 'Secara teknis, Anda belum hamil. Minggu pertama dihitung dari hari pertama haid terakhir Anda. Tubuh Anda sedang melepaskan sel telur dari siklus sebelumnya dan mempersiapkan lapisan rahim untuk kemungkinan kehamilan.', ukuran: 'Tidak ada' },
    { minggu: 2, judul: 'Minggu ke-2', deskripsi: 'Ovulasi (pelepasan sel telur) terjadi sekitar akhir minggu ini. Jika sel telur bertemu dengan sperma, pembuahan akan terjadi. Zigot (sel telur yang dibuahi) akan mulai membelah diri.', ukuran: 'Sekitar 0.1-0.2 mm' },
    { minggu: 3, judul: 'Minggu ke-3', deskripsi: 'Setelah dibuahi, sel telur (sekarang disebut blastokista) berjalan ke rahim dan mulai menanamkan diri di dinding rahim (implantasi). Proses ini sangat penting untuk kehamilan.', ukuran: 'Lebih kecil dari sebutir garam' },
    { minggu: 4, judul: 'Minggu ke-4', deskripsi: 'Implantasi selesai. Embrio sekarang terdiri dari dua lapisan (epiblast dan hypoblast) yang akan berkembang menjadi semua organ dan bagian tubuh. Kantung ketuban mulai terbentuk.', ukuran: 'Seperti biji poppy' },
    { minggu: 5, judul: 'Minggu ke-5', deskripsi: 'Sistem saraf pusat (otak dan sumsum tulang belakang), otot, dan tulang mulai terbentuk. Jantung primitif mulai terbentuk dan mungkin sudah mulai berdetak.', ukuran: 'Seperti biji jeruk' },
    { minggu: 6, judul: 'Minggu ke-6', deskripsi: 'Wajah mulai terbentuk dengan adanya lingkaran hitam tempat mata akan berada, dan bukaan untuk hidung dan mulut. Tunas kecil yang akan menjadi lengan dan kaki mulai muncul.', ukuran: 'Seperti kacang lentil' },
    { minggu: 7, judul: 'Minggu ke-7', deskripsi: 'Embrio berkembang pesat. Tangan dan kaki mulai terbentuk, mirip seperti dayung kecil. Otak berkembang menjadi lima area berbeda. Ginjal mulai bekerja.', ukuran: 'Seperti buah blueberry' },
    { minggu: 8, judul: 'Minggu ke-8', deskripsi: 'Lengan dan kaki menjadi lebih panjang, dan jari-jari mulai terbentuk. Kelopak mata dan telinga luar mulai terbentuk. Janin mulai bergerak, meskipun Anda belum bisa merasakannya.', ukuran: 'Seperti kacang merah' },
    { minggu: 9, judul: 'Minggu ke-9', deskripsi: 'Semua organ vital dasar telah mulai terbentuk. Ekor embrio telah menghilang sepenuhnya. Kelopak mata menyatu dan tidak akan terbuka lagi sampai sekitar minggu ke-26.', ukuran: 'Seperti buah anggur' },
    { minggu: 10, judul: 'Minggu ke-10', deskripsi: 'Embrio sekarang secara resmi disebut janin. Kuku jari tangan dan kaki mulai terbentuk. Janin bisa menelan cairan ketuban. Tulang dan tulang rawan terus berkembang.', ukuran: 'Seperti buah zaitun' },
    { minggu: 11, judul: 'Minggu ke-11', deskripsi: 'Janin hampir sepenuhnya terbentuk. Kepala masih mendominasi ukuran tubuh. Diafragma berkembang, memungkinkan janin berlatih gerakan pernapasan.', ukuran: 'Seperti buah ara' },
    { minggu: 12, judul: 'Minggu ke-12', deskripsi: 'Refleks mulai berkembang; jari-jari akan segera bisa membuka dan menutup, dan mulut bisa melakukan gerakan mengisap. Sidik jari yang unik mulai terbentuk.', ukuran: 'Seperti buah plum' },
    { minggu: 13, judul: 'Minggu ke-13', deskripsi: 'Akhir dari trimester pertama. Pita suara mulai berkembang. Usus, yang awalnya berkembang di dalam tali pusat, kini telah pindah ke dalam rongga perut janin.', ukuran: 'Seperti polong kacang' },
    { minggu: 14, judul: 'Minggu ke-14', deskripsi: 'Awal trimester kedua. Leher menjadi lebih jelas, dan kepala lebih tegak. Ginjal memproduksi urin, yang dikeluarkan ke dalam kantung ketuban. Rambut halus (lanugo) mulai tumbuh di tubuhnya.', ukuran: 'Seperti buah lemon' },
    { minggu: 15, judul: 'Minggu ke-15', deskripsi: 'Tulang kerangka mengeras dan dapat terlihat pada gambar ultrasound. Janin dapat merasakan cahaya dan kelopak matanya masih tertutup rapat untuk melindungi mata yang sedang berkembang.', ukuran: 'Seperti buah apel' },
    { minggu: 16, judul: 'Minggu ke-16', deskripsi: 'Pola rambut di kulit kepala mulai terbentuk. Gerakan mata di bawah kelopak mata mulai terjadi. Janin dapat memegang tangannya dan membuat kepalan.', ukuran: 'Seperti buah alpukat' },
    { minggu: 17, judul: 'Minggu ke-17', deskripsi: 'Jaringan lemak (adiposa) mulai terbentuk, yang penting untuk menjaga suhu tubuh setelah lahir. Tali pusat menjadi lebih kuat dan tebal.', ukuran: 'Seperti lobak' },
    { minggu: 18, judul: 'Minggu ke-18', deskripsi: 'Sistem saraf dilapisi mielin, proses yang penting untuk fungsi motorik setelah lahir. Anda mungkin mulai merasakan gerakan pertama janin (quickening).', ukuran: 'Seperti paprika' },
    { minggu: 19, judul: 'Minggu ke-19', deskripsi: 'Lapisan pelindung lilin yang disebut vernix caseosa mulai menutupi kulit janin untuk melindunginya dari cairan ketuban. Indera (penciuman, penglihatan, peraba, rasa, pendengaran) berkembang.', ukuran: 'Seperti buah mangga' },
    { minggu: 20, judul: 'Minggu ke-20', deskripsi: 'Setengah jalan kehamilan! Janin lebih teratur dalam siklus tidur dan bangun. Dia bisa menelan lebih banyak, yang baik untuk melatih sistem pencernaannya.', ukuran: 'Panjang seperti pisang' },
    { minggu: 21, judul: 'Minggu ke-21', deskripsi: 'Gerakan janin menjadi lebih kuat. Alis dan kelopak mata sudah terbentuk sepenuhnya. Janin dapat mendengar suara dari luar rahim dengan lebih baik.', ukuran: 'Seperti wortel besar' },
    { minggu: 22, judul: 'Minggu ke-22', deskripsi: 'Kulit masih tipis dan keriput, tetapi lemak terus menumpuk di bawahnya. Bibir, gigi (di dalam gusi), dan mata lebih berkembang.', ukuran: 'Seperti labu spaghetti kecil' },
    { minggu: 23, judul: 'Minggu ke-23', deskripsi: 'Pendengaran sudah terbentuk dengan baik. Janin bisa terkejut oleh suara keras. Paru-paru mulai memproduksi surfaktan, zat yang membantu kantung udara mengembang setelah lahir.', ukuran: 'Seperti jeruk bali besar' },
    { minggu: 24, judul: 'Minggu ke-24', deskripsi: 'Wajah janin sudah hampir sepenuhnya terbentuk. Paru-paru terus berkembang. Janin memiliki peluang untuk bertahan hidup jika lahir prematur pada minggu ini (dengan perawatan medis intensif).', ukuran: 'Seperti bonggol jagung' },
    { minggu: 25, judul: 'Minggu ke-25', deskripsi: 'Kulit menjadi lebih buram karena penambahan lemak. Janin dapat merespons suara dan sentuhan dari luar. Rambut asli mulai tumbuh.', ukuran: 'Seperti buah swede' },
    { minggu: 26, judul: 'Minggu ke-26', deskripsi: 'Kelopak mata mulai terbuka dan janin bisa berkedip. Jaringan otak terus berkembang pesat. Paru-paru terus mematangkan cabang-cabang pernapasan.', ukuran: 'Seperti kepala selada' },
    { minggu: 27, judul: 'Minggu ke-27', deskripsi: 'Akhir trimester kedua. Janin memiliki siklus tidur dan bangun yang teratur. Otaknya sangat aktif. Banyak bayi pada tahap ini mulai mengenali suara orang tuanya.', ukuran: 'Seperti kepala kembang kol' },
    { minggu: 28, judul: 'Minggu ke-28', deskripsi: 'Awal trimester ketiga. Mata dapat melihat cahaya yang menyaring melalui rahim. Janin terus menambah berat badan dan lemak, yang membuat kulitnya lebih halus.', ukuran: 'Seperti terong besar' },
    { minggu: 29, judul: 'Minggu ke-29', deskripsi: 'Tulang janin sudah sepenuhnya berkembang tetapi masih lunak dan lentur. Otot dan paru-paru terus matang. Kepala tumbuh untuk mengakomodasi otak yang berkembang pesat.', ukuran: 'Seperti labu butternut' },
    { minggu: 30, judul: 'Minggu ke-30', deskripsi: 'Janin dikelilingi oleh sekitar satu setengah liter cairan ketuban, meskipun volume ini akan berkurang seiring janin membesar. Sumsum tulang mengambil alih produksi sel darah merah.', ukuran: 'Seperti kubis besar' },
    { minggu: 31, judul: 'Minggu ke-31', deskripsi: 'Semua panca indera berfungsi penuh. Janin dapat memproses informasi dan bahkan melacak cahaya. Penambahan berat badan akan melambat, tetapi dia akan terus tumbuh panjang.', ukuran: 'Seperti kelapa' },
    { minggu: 32, judul: 'Minggu ke-32', deskripsi: 'Lanugo (rambut halus) mulai rontok. Latihan pernapasan menjadi lebih sering. Kuku kaki sudah terlihat.', ukuran: 'Seperti kepala selada romaine' },
    { minggu: 33, judul: 'Minggu ke-33', deskripsi: 'Tulang tengkorak belum menyatu, yang memungkinkannya untuk bergerak dan sedikit tumpang tindih saat melewati jalan lahir. Antibodi ditransfer dari ibu ke janin.', ukuran: 'Seperti nanas' },
    { minggu: 34, judul: 'Minggu ke-34', deskripsi: 'Vernix caseosa (lapisan lilin) menjadi lebih tebal. Paru-paru hampir matang sepenuhnya. Jika Anda mengandung anak laki-laki, testisnya kemungkinan besar telah turun ke skrotum.', ukuran: 'Seperti blewah kecil' },
    { minggu: 35, judul: 'Minggu ke-35', deskripsi: 'Janin mengisi sebagian besar kantung ketuban. Gerakannya mungkin terasa kurang kuat karena ruang yang lebih sempit, tetapi frekuensinya harus tetap sama. Penambahan lemak terkonsentrasi di lengan dan kaki.', ukuran: 'Seperti sebungkus bayam' },
    { minggu: 36, judul: 'Minggu ke-36', deskripsi: 'Janin dianggap "cukup bulan awal". Dia mungkin sudah turun ke panggul (lightening), mempersiapkan kelahiran. Sebagian besar lanugo dan vernix sudah hilang.', ukuran: 'Panjang seperti seledri' },
    { minggu: 37, judul: 'Minggu ke-37', deskripsi: 'Perkembangan janin hampir selesai. Dia sekarang fokus pada penambahan berat badan, sekitar setengah ons per hari. Genggamannya kuat.', ukuran: 'Seperti lobak Swiss' },
    { minggu: 38, judul: 'Minggu ke-38', deskripsi: 'Otak janin memiliki berat sekitar 400 gram. Dia terus membangun lapisan lemak untuk membantunya mengatur suhu tubuh setelah lahir. Kuku jarinya mungkin sudah melewati ujung jari.', ukuran: 'Seperti labu leher' },
    { minggu: 39, judul: 'Minggu ke-39', deskripsi: 'Janin dianggap "cukup bulan". Paru-paru matang sepenuhnya. Posisi janin kemungkinan besar sudah kepala di bawah, siap untuk dilahirkan.', ukuran: 'Seperti semangka kecil' },
    { minggu: 40, judul: 'Minggu ke-40', deskripsi: 'Hari perkiraan lahir Anda telah tiba! Namun, hanya sekitar 5% bayi yang lahir tepat pada HPL mereka. Jangan khawatir jika Anda terlambat beberapa hari atau bahkan seminggu.', ukuran: 'Seperti labu' },
    { minggu: 41, judul: 'Minggu ke-41', deskripsi: 'Janin dianggap "lewat waktu". Dokter mungkin akan memantau Anda dan janin lebih dekat. Kuku dan rambutnya mungkin lebih panjang. Kulitnya mungkin sedikit kering.', ukuran: 'Seperti labu besar' },
    { minggu: 42, judul: 'Minggu ke-42', deskripsi: 'Jika Anda belum melahirkan, dokter kemungkinan akan merekomendasikan induksi persalinan untuk memastikan kesehatan Anda dan janin. Janin sudah sangat siap untuk kehidupan di luar rahim.', ukuran: 'Seperti labu yang sangat besar' }
];
