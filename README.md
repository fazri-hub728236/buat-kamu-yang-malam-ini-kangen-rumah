# Buat Kamu yang Malam Ini Kangen Rumah

Video animasi 2D horizontal (1920x1080, 30 fps) untuk channel YouTube **Peluk Pelan**.
Satu malam di kamar kos kecil, dari jam tujuh malam sampai fajar, buat siapa pun yang tinggal jauh dari rumah.

Seluruh gambar dibuat dengan kode JavaScript (`@napi-rs/canvas`), tanpa aset gambar dari luar.

## Status

| Bagian | Waktu | Status |
|---|---|---|
| Pembuka + Bab 1 | 0.0-180.0 s | Selesai |
| Bab 2 (21.00) + Bab 3 (23.00) | 180.0-423.33 s | Selesai |
| Bab 4 sampai Penutup | 423.33-843.33 s | Belum |

## Isi

| Berkas | Isi |
|---|---|
| `Bagian 1 - Pembuka dan Bab 1.mp4` | Hasil akhir 1080p, detik 0-180 |
| `Bagian 2 - Bab 2 dan 3.mp4` | Hasil akhir 1080p, detik 180-423,33 |
| `Bagian 1 - Pratinjau 720p.mp4`, `Bagian 2 - Pratinjau 720p.mp4` | Pratinjau ringan |
| `Cek Perbaikan.jpg` | Empat gambar cek perbaikan Bagian 2: laba-laba, semut, dapur, wajan |
| `Storyboard.md` | Lapisan, kamera, efek, dan transisi tiap adegan |
| `Waktu Kejadian.txt` | Detik setiap aksi Bagian 1 yang perlu efek suara |
| `Daftar Efek Suara.txt` | Efek suara yang sudah ada di audio, dan sumber rekamannya |
| `Naskah.txt`, `Transkrip.json`, `Waktu Kalimat.txt` | Naskah dan penanda waktu narasi |
| `animasi/source/` | Kode animasi |

## Kode

| Berkas | Fungsi |
|---|---|
| `pustaka.js`, `dunia.js`, `cahaya.js` | Mesin gambar: kamera semu 3D, tokoh, orang, rumah, cahaya |
| `inti.js` | Alat bersama: waktu, jalur kamera, pose, hujan, bokeh, cahaya mekar |
| `kota.js`, `desa.js`, `kos.js`, `makan.js`, `orang.js` | Dunia: kota, desa, kamar kos, ruang makan, orang |
| `alat2.js` | HP, gelembung pesan, tangan, dan alat lain untuk Bagian 2 |
| `dapur.js`, `wajan.js`, `telur.js`, `makanmalam.js` | Dapur kecil bersama, wajan dari dekat, satu telur dari pecah sampai matang, makan sendirian |
| `serangga.js` | Laba-laba, jaring, semut, ngengat, dan kunang-kunang dengan anatomi yang benar |
| `kenangan.js` | Meja makan lama, dari dua sisi |
| `ranjang.js`, `hurufrumah.js`, `tetangga.js` | Ranjang sakit dan kamar kecil, huruf yang jadi rumah, rumah kos terbuka dan tetangga |
| `adegan1.js` sampai `adegan28.js` | Satu berkas untuk tiap adegan |
| `urutan.js` | Urutan adegan dan detik selesainya |
| `render.js` | Gambar contoh dan keluaran frame mentah |
| `potong.js` | Render paralel per 90 frame, bisa dilanjutkan, melewati segmen yang tidak berubah |
| `gabung.sh <1\|2>` | Menyatukan segmen satu bagian dengan potongan audionya, lalu membuat pratinjau |
| `pisah.sh <1\|2>` | Memotong video jadi kembali ke segmen tanpa rugi, supaya revisi hanya merender yang berubah |

## Menjalankan

Perlu Node.js, FFmpeg, dan font Quicksand di `C:/Windows/Fonts`.

```bash
cd animasi/source
npm install
node render.js sheet contoh.jpg 4 560 10.4 24.5 81 172   # lembar gambar contoh
node potong.js 0 5400 7 && bash gabung.sh 1               # Bagian 1, 7 proses
node potong.js 5400 12700 7 && bash gabung.sh 2           # Bagian 2
```

`Audio Final.wav` tidak ikut di repo ini karena ukurannya besar.
