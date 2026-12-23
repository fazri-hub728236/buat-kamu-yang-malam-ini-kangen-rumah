# Buat Kamu yang Malam Ini Kangen Rumah

Video animasi 2D horizontal (1920x1080, 30 fps) untuk channel YouTube **Peluk Pelan**.
Satu malam di kamar kos kecil, dari jam tujuh malam sampai fajar, buat siapa pun yang tinggal jauh dari rumah.

Seluruh gambar dibuat dengan kode JavaScript (`@napi-rs/canvas`), tanpa aset gambar dari luar.

## Status

| Bagian | Waktu | Status |
|---|---|---|
| Pembuka + Bab 1 | 0.0-180.0 s | Selesai |
| Bab 2 sampai Penutup | 180-843 s | Belum |

## Isi

| Berkas | Isi |
|---|---|
| `Bagian 1 - Pembuka dan Bab 1.mp4` | Hasil akhir 1080p |
| `Bagian 1 - Pratinjau 720p.mp4` | Pratinjau ringan |
| `Storyboard.md` | Lapisan, kamera, efek, dan transisi tiap adegan |
| `Waktu Kejadian.txt` | Detik setiap aksi yang perlu efek suara |
| `Daftar Efek Suara.txt` | Efek suara yang sudah ada di audio, dan sumber rekamannya |
| `Naskah.txt`, `Transkrip.json`, `Waktu Kalimat.txt` | Naskah dan penanda waktu narasi |
| `animasi/source/` | Kode animasi |

## Kode

| Berkas | Fungsi |
|---|---|
| `pustaka.js`, `dunia.js`, `cahaya.js` | Mesin gambar: kamera semu 3D, tokoh, orang, rumah, cahaya |
| `inti.js` | Alat bersama: waktu, jalur kamera, pose, hujan, bokeh, cahaya mekar |
| `kota.js`, `desa.js`, `kos.js`, `makan.js`, `orang.js` | Dunia: kota, desa, kamar kos, ruang makan, orang |
| `adegan1.js` sampai `adegan12.js` | Satu berkas untuk tiap adegan |
| `render.js` | Gambar contoh dan keluaran frame mentah |
| `potong.js` | Render paralel per 90 frame, bisa dilanjutkan, melewati segmen yang tidak berubah |
| `gabung.sh` | Menyatukan segmen dan audio, lalu membuat pratinjau |
| `pisah.sh` | Memotong video jadi kembali ke segmen tanpa rugi, supaya revisi hanya merender yang berubah |

## Menjalankan

Perlu Node.js, FFmpeg, dan font Quicksand di `C:/Windows/Fonts`.

```bash
cd animasi/source
npm install
node render.js sheet contoh.jpg 4 560 10.4 24.5 81 172   # lembar gambar contoh
node potong.js 0 5400 7                                   # render 180 detik, 7 proses
bash gabung.sh                                            # gabung dengan Audio Final.wav
```

`Audio Final.wav` tidak ikut di repo ini karena ukurannya besar.
