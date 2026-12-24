# Buat Kamu yang Malam Ini Kangen Rumah

Video animasi 2D horizontal (1920x1080, 30 fps) untuk channel YouTube **Peluk Pelan**.
Satu malam di kamar kos kecil, dari jam tujuh malam sampai fajar, buat siapa pun yang tinggal jauh dari rumah.

Seluruh gambar dibuat dengan kode JavaScript (`@napi-rs/canvas`), tanpa aset gambar dari luar.

## Status

| Bagian | Waktu | Status |
|---|---|---|
| Pembuka + Bab 1 | 0.0-180.0 s | Selesai |
| Bab 2 (21.00) + Bab 3 (23.00) | 180.0-423.33 s | Selesai |
| Bab 4 (01.00) + Bab 5 (03.00) | 423.33-670.0 s | Selesai |
| Bab 6 (05.00) + Penutup | 670.0-843.33 s | Selesai |
| Teks, tanda air, penyatuan semua bagian | 0-843.33 s | Selesai |

## Isi

| Berkas | Isi |
|---|---|
| `Buat Kamu yang Malam Ini Kangen Rumah - YouTube.mp4` | **Video akhir** 1080p, 14 menit 3 detik, dengan teks dan tanda air |
| `Buat Kamu yang Malam Ini Kangen Rumah - 720p.mp4` | Versi ringan video akhir |
| `Teks Naskah.srt` | Teks seluruh narasi dengan waktunya |
| `Bahan Thumbnail/` | Lima gambar bersih 1920x1080 tanpa teks dan tanda air |
| `Cek Teks.jpg` | Satu gambar untuk setiap teks di video akhir |
| `Bagian 1 - Pembuka dan Bab 1.mp4` | Hasil akhir 1080p, detik 0-180 |
| `Bagian 2 - Bab 2 dan 3.mp4` | Hasil akhir 1080p, detik 180-423,33 |
| `Bagian 3 - Bab 4 dan 5.mp4` | Hasil akhir 1080p, detik 423,33-670 |
| `Bagian 4 - Bab 6 dan Penutup.mp4` | Hasil akhir 1080p, detik 670-843,33 |
| `Bagian 1` sampai `Bagian 4 - Pratinjau 720p.mp4` | Pratinjau ringan |
| `Cek Perbaikan.jpg` | Empat gambar cek perbaikan Bagian 2: laba-laba, semut, dapur, wajan |
| `Cek Tangan dan Kaki.jpg` | Semua pose tangan, 8 langkah jalan biasa, dan 8 langkah berjinjit |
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
| `tiga.js` | Dasar Bagian 3: daftar shot dengan transisi bentuk, warna gelap yang bersih |
| `baju.js` | Lengan baju yang menyatu, dengan siku membulat dan lipatan kain |
| `peluk.js` | Memeluk diri sendiri: kedua lengan melingkar, jari melengkung di lengan seberang |
| `video12.js`, `wajah.js`, `foto32.js` | Video dua belas detik di meja makan, rambut yang memutih helai demi helai, foto lama dan foto baru |
| `lentera.js`, `lima.js` | Badai kalender dan 50 lentera (10 x 5), bangku panjang untuk lima menit |
| `jauh.js` | Penerbangan kota, sungai, sawah, sampai rumah, dan cahaya yang menyusuri jalan |
| `jamtua.js`, `kamarkecil.js`, `korsel.js` | Jam tua, kamar masa kecil, komidi putar usia |
| `mejaatas.js`, `jalandepan.js` | Meja makan dari atas seperti jam, jalan depan rumah pada malam hari |
| `anatomi.js`, `cek-anatomi.js` | Kerangka tangan dan kaki untuk semua orang: ruas jari, jempol, tumit, langkah yang terkunci di lantai; dan lembar ceknya |
| `pagi.js` | Langit fajar dan warna pagi untuk ruang yang biasanya malam |
| `seribu.js` | Ribuan jendela kota, dilihat dari luar |
| `surat.js`, `cincin.js` | Surat yang jadi perahu, burung, dan lentera; gelang emas dari sebuah suara |
| `adegan1.js` sampai `adegan58.js` | Satu berkas untuk tiap adegan |
| `urutan.js` | Urutan adegan dan detik selesainya |
| `render.js` | Gambar contoh dan keluaran frame mentah |
| `potong.js` | Render paralel per 90 frame (dengan batas di awal tiap bagian), bisa dilanjutkan, melewati segmen yang tidak berubah |
| `gabung.sh <1\|2\|3\|4>` | Menyatukan segmen satu bagian dengan potongan audionya, lalu membuat pratinjau |
| `teks.txt`, `teks.js` | Semua teks (pemenggalan baris dan kata yang disorot), penggambar teks dan tanda air, pembuat `.srt` |
| `akhir.js` | Video akhir: semua bagian, teks, dan tanda air dalam satu kali encode, dengan `Audio Final.wav` sebagai satu trek utuh |
| `thumbnail.js` | Lima gambar bersih untuk thumbnail |
| `pisah.sh <1\|2\|3\|4>` | Memotong video jadi kembali ke segmen tanpa rugi, supaya revisi hanya merender yang berubah |

## Menjalankan

Perlu Node.js, FFmpeg, dan font Quicksand di `C:/Windows/Fonts`.

```bash
cd animasi/source
npm install
node render.js sheet contoh.jpg 4 560 10.4 24.5 81 172   # lembar gambar contoh
node potong.js 0 5400 7 && bash gabung.sh 1               # Bagian 1, 7 proses
node potong.js 5400 12700 7 && bash gabung.sh 2           # Bagian 2
node potong.js 12700 20100 7 && bash gabung.sh 3          # Bagian 3
node potong.js 20100 25300 7 && bash gabung.sh 4          # Bagian 4
node akhir.js 2                                           # video akhir 1080p dan 720p, dan Teks Naskah.srt
node thumbnail.js                                         # Bahan Thumbnail
```

`Audio Final.wav` tidak ikut di repo ini karena ukurannya besar.
