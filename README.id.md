# reel-skills (Bahasa Indonesia)

**65 gaya video untuk agen AI. Satu cerita pendek, diceritakan 65 kali, supaya kelihatan apa yang sebenarnya dilakukan tiap gaya.**

Tiap pack gaya berisi contoh video 24 detik bersuara yang sudah jadi, kode yang menggambarnya, arahan visual, storyboard enam adegan, dan `SKILL.md` yang dibaca agenmu. Gratis, lisensi MIT, tanpa paket npm.

<p align="center"><img src="docs/wall.webp" alt="Dua belas gaya memutar detik yang sama dari cerita roket" width="100%"></p>

Ceritanya selalu sama: *bagaimana roket sampai ke orbit?* Landasan, tangki, lepas landas, berbelok miring, lepas tingkat, orbit. Enam kalimat, waktu, dan roketnya sama. Sisanya milik gaya masing-masing.

## Mulai

```bash
git clone --depth 1 https://github.com/oktavian3/reel-skills.git && cd reel-skills
npm run play          # lalu buka http://localhost:4173/
```

Halaman itu memutar gaya mana pun berdampingan, di detik yang sama. Cukup Node 22 ke atas, tidak ada yang perlu dipasang.

**Pasang tiga gaya ke agenmu:**

```bash
node scripts/install.mjs --target ~/.claude/skills --only cut-paper,line-graph,kinetic-black
```

Lalu minta: "Buatkan video vertikal 35 detik tentang kenapa kapal bisa mengapung, gaya cut paper." Kalau kamu tidak menyebut gaya, skill pemilih gaya akan bertanya sedikit lalu menampilkan tiga kandidat.

**Bikin video sendiri:** salin folder [template/](template/), tulis kalimatmu di `brief.js`, gambar adegannya di `story.js`, lalu render. Panduannya di [docs/make-a-video.md](docs/make-a-video.md).

## Isi

- **65 pack gaya** dalam 7 keluarga: data dan grafik, kertas dan cetak, flat dan stiker, game dan retro, 3D, antarmuka dan abstrak, pixel dan ASCII. Lihat [galeri](docs/gallery.md) atau [semua storyboard](docs/storyboards.md).
- **65 video jadi** di [showcase/rocket/](showcase/rocket/), plus halaman pembanding dan pemutar langsung.
- **Naskah induk** di [story/rocket.js](story/rocket.js): kalimat, waktu, dan sumber fakta. Semua gaya mengikutinya.
- **Template** yang langsung jalan untuk ceritamu sendiri.
- **Skill inti**: aturan dasar, pemeriksaan akhir, catatan kegagalan, caption per kata, karakter di pojok, pemilih gaya.

## Seberapa jujur?

- Semua gambar dan video di sini keluar dari kode di repo ini. Satu studi (kolase kertas) memakai potongan gambar buatan AI dan itu disebutkan.
- **showcase** = cerita roketnya dirender di repo ini, tidak lebih. **shipped** = penulis juga sudah merilis video asli dengan gaya itu (tiga pack). **inferred** = cara membuatnya disimpulkan dari video referensi (empat pack).
- Suara dibuat lewat kode dan diperiksa dengan alat ukur, belum dengan telinga. Tidak ada narasi suara.
- Apa yang salah sebelumnya dan apa yang diubah, per gaya: [docs/audit.md](docs/audit.md).

Dokumentasi lengkap dalam bahasa Inggris: [README.md](README.md).

Lisensi [MIT](LICENSE).
