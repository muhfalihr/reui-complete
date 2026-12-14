# reui-complete

Agent skill berisi basis pengetahuan [ReUI](https://reui.io) yang bisa dipakai offline: aturan desain, API 28 komponen (Base UI dan Radix UI), 1.265 contoh gratis beserta kodenya, dan katalog blok Pro, Motion Icons serta template yang bisa dicari. Agent bisa mencari, membaca, dan memasang item ReUI tanpa koneksi MCP.

## Instalasi

Butuh Node.js 20 atau lebih baru.

```bash
npx skills add muhfalihr/reui-complete -g
```

Hapus `-g` untuk memasangnya di satu proyek saja. Cara manual untuk Claude Code:

```bash
git clone https://github.com/muhfalihr/reui-complete.git ~/.claude/skills/reui-complete
```

Agent memakai skill ini otomatis saat mengerjakan UI dengan ReUI atau shadcn/ui. Cara kerja dan daftar perintahnya ada di [SKILL.md](SKILL.md).

## Catatan

- Proyek tidak resmi, tidak berafiliasi dengan ReUI atau Keenthemes Inc.
- Tidak ada kode blok Pro, Motion Icons, atau template di sini, hanya nama, deskripsi, dan panduan dari halaman publiknya. Memasangnya tetap butuh [lisensi ReUI](https://reui.io/pricing).
- Data diambil pada 12 Desember 2026. Sumber tiap bagian dan cara memperbaruinya ada di [references/provenance.md](references/provenance.md).

## Lisensi

[MIT](LICENSE). Aturan desain, dokumentasi komponen, komponen, dan contoh berasal dari [keenthemes/reui](https://github.com/keenthemes/reui) (MIT, © Keenthemes Inc). Teks katalog item berbayar tetap milik Keenthemes Inc dan tidak tercakup lisensi MIT ini.
