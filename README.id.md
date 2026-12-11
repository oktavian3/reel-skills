# reel-skills (ringkasan Bahasa Indonesia)

**65 gaya video untuk agen AI, masing-masing dengan frame bukti. Gratis, open source, pasang yang kamu mau.**

## Showcase

Sepuluh video pendek dari gaya-gaya ini, semuanya dengan suara. Klik gambar untuk memutar MP4. Semua dirender oleh kode di [showcase/](showcase/), jadi kamu bisa membaca cara tiap gaya dibangun.

<table>
<tr><td align="center" valign="top" width="25%"><a href="showcase/videos/pixel-engine.mp4"><img src="showcase/gifs/pixel-engine.gif" width="170" alt="Pixel cutaway"></a><br><sub><b>Pixel cutaway</b><br>pixel-16bit</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/stick-launch.mp4"><img src="showcase/gifs/stick-launch.gif" width="170" alt="2.5D stickman"></a><br><sub><b>2.5D stickman</b><br>stickman</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/brick-rocket.mp4"><img src="showcase/gifs/brick-rocket.gif" width="170" alt="Toy bricks"></a><br><sub><b>Toy bricks</b><br>lego-brick</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/voxel-hens.mp4"><img src="showcase/gifs/voxel-hens.gif" width="170" alt="Voxel game"></a><br><sub><b>Voxel game</b><br>game-story-shorts</sub></td></tr>
<tr><td align="center" valign="top" width="25%"><a href="showcase/videos/tool-reel-host.mp4"><img src="showcase/gifs/tool-reel-host.gif" width="170" alt="Tool reel + rigged host"></a><br><sub><b>Tool reel + rigged host</b><br>docs/RIGGING.md</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/ps1-lab.mp4"><img src="showcase/gifs/ps1-lab.gif" width="170" alt="PS1 low-poly"></a><br><sub><b>PS1 low-poly</b><br>ps1-lowpoly</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/roblox-bunker.mp4"><img src="showcase/gifs/roblox-bunker.gif" width="170" alt="Roblox-style 3D"></a><br><sub><b>Roblox-style 3D</b><br>look study</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/pro-3d-engine.mp4"><img src="showcase/gifs/pro-3d-engine.gif" width="170" alt="Pro 3D cutaway"></a><br><sub><b>Pro 3D cutaway</b><br>cutaway-xray</sub></td></tr>
<tr><td align="center" valign="top" width="25%"><a href="showcase/videos/vox-collage.mp4"><img src="showcase/gifs/vox-collage.gif" width="170" alt="Vox paper collage"></a><br><sub><b>Vox paper collage</b><br>vox-editorial</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/glass-marble.mp4"><img src="showcase/gifs/glass-marble.gif" width="170" alt="Blender glass marble explainer"></a><br><sub><b>Blender macro explainer</b><br>look study</sub></td></tr>
</table>

Suara dibuat lewat kode dan karakternya dummy; detail dan catatan ada di [showcase/README.md](showcase/README.md).

Setiap gambar di repo ini adalah **roket yang sama dalam gaya yang berbeda**, dirender oleh kode di repo ini, jadi kamu bisa membandingkan gaya berdampingan, bukan menebak dari namanya.

## Isi
- **65 pack gaya** untuk video vertikal 9:16: grafik data, kertas dan cetak, flat dan stiker, era game, 3D, UI dan abstrak, pixel dan ASCII. Tiap pack punya frame, resep yang bisa dibaca (`frame.js`), aturan tampilan, catatan gerak, jebakan, dan `SKILL.md` untuk agenmu.
- **Skill pemilih gaya**: bertanya empat hal, lalu menampilkan tiga kandidat beserta frame-nya.
- **Skill inti**: aturan dasar (format, safe area, audio), QA gate, catatan kegagalan, host di pojok, caption sorot per kata.
- **Alat yang jalan:** cek QA otomatis, helper caption, installer satu perintah, validator repo, dan **panduan rigging dengan karakter dummy yang bisa dijalankan** (`kits/mascot-puppet`).

## Coba
```bash
node scripts/install.mjs --target ~/.claude/skills --only cut-paper,line-graph,kinetic-black
```
Lalu minta agenmu: "Buatkan video vertikal 35 detik tentang cara kerja roket gaya cut paper."

## Seberapa jujur?
- Semua 65 frame dirender kode repo ini. Frame membuktikan **tampilan**, bukan gerak.
- **tested** = penulis sudah merilis video asli dengan gaya itu (sedikit). **recipe** = catatan gerak masih rencana. **inferred** = cara membuatnya ditebak dari video referensi.
- Angka di frame grafik hanya contoh.

Dokumentasi lengkap (bahasa Inggris): [README.md](README.md) dan folder [docs/](docs/).

Lisensi MIT.
