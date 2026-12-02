# BUILD-REPORT — One Pound, One Perfect Banana Cake

- Bounty: `u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5` ("One Pound, One Perfect Banana Cake", $2, program/v1)
- Deadline: 3 Des 2026 21:00 WIB
- Folder: `~/workspace/makefun/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5-entry`
- Files: `main.ts`, `LICENSE` (MIT, zieelemental), `README.md`, `BUILD-REPORT.md`
- Node: v24.22.1 (menjalankan TypeScript secara native)

## Isi resep final (persis seperti yang ditulis ke entry.txt)

```
One-Pound Banana Cake

1 lb (454 g) each: flour, butter, sugar, eggs (8-9 large), very ripe bananas (3-4, 1.5 cups mashed). Plus 1 tsp each baking soda and salt, 2 tsp vanilla.

Heat oven to 350F/175C. Grease a 9x5-inch loaf pan. Beat butter and sugar pale and fluffy, 3 min. Beat in eggs one at a time, then banana and vanilla. Fold in flour, soda, salt until just combined; do not overmix. Bake 60-70 min, until a toothpick comes out clean. Cool 10 min in the pan.

Golden and fragrant, with a tender, moist crumb and warm banana aroma that fills the kitchen.

Variations: (1) Chocolate-chip walnut: fold in 1 cup chips and 1/2 cup toasted walnuts. (2) Cinnamon streusel: brown the butter first, top with a crumb of flour, brown sugar and cinnamon.

Tips: (1) Moist crumb: black-speckled bananas; stop mixing when the flour disappears. (2) Even rise: room-temperature butter and eggs; beat butter and sugar until pale. (3) Banana flavour: split one banana lengthwise on top before baking.
```

## Jumlah karakter

- Isi resep: **990 karakter** (tanpa newline akhir)
- File `entry.txt` yang ditulis: **991 karakter** (990 + 1 newline akhir)
- Gate: 1–1000 karakter → **LOLOS** (9 karakter di bawah batas)
- ASCII saja (karakter = byte, `wc -c` = 991), tanpa emoji, tanpa karakter non-ASCII
- Berakhir dengan tepat satu newline; bukan hanya whitespace

## Cakupan brief judge

1. Lima pon lengkap: tepung, mentega, gula, telur (8-9 butir besar), pisang sangat matang — semua dalam lb DAN gram (1 lb / 454 g), plus baking soda, garam, vanila.
2. Jelas untuk pemula: langkah berurutan, suhu oven 350F/175C, loyang loaf 9x5 inci, tes tusuk gigi, waktu 60-70 menit, dinginkan 10 menit di loyang.
3. Lezat dibayangkan: crumb lembut dan lembap, aroma pisang hangat yang memenuhi dapur, keemasan dan harum.
4. Dua variasi yang benar-benar berbeda: (1) chocolate-chip walnut (lipat ke adonan) vs (2) cinnamon streusel dengan brown butter (topping + teknik mentega berbeda).
5. Tiga tips fail-proof: (a) moist crumb — pisang berbintik hitam + berhenti saat tepung hilang; (b) even rise — mentega/telur suhu ruang + kocok sampai pucat; (c) banana flavour — pisang dibelah di atas adonan sebelum panggang.

## Verifikasi deterministik 2x

Perintah:

```sh
cd ~/workspace/makefun/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5-entry
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
diff /tmp/out1/entry.txt /tmp/out2/entry.txt
wc -c /tmp/out1/entry.txt
```

Hasil:

- Run 1 (`/tmp/out1/entry.txt`) dan run 2 (`/tmp/out2/entry.txt`): **IDENTIK** (`diff` kosong).
- `wc -c`: 991 byte = 991 karakter.
- Program memvalidasi sendiri sebelum menulis (panjang 1–1000, ASCII saja) dan membaca balik file hasil tulis untuk memastikan isinya sama.
- Tanpa dependensi, tanpa network (hanya `node:fs` dan `node:path`), tanpa random, tanpa jam; satu-satunya input lingkungan adalah `$MAKEFUN_OUTPUT_DIR` (default `/output`).

## Perintah run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Yang TIDAK dilakukan (tugas sesi utama)

Tidak ada git init/commit/push, tidak ada `gh repo create`, tidak ada bundle, check, submit, wallet, atau panggilan ke make.fun API. Folder entry lain tidak disentuh.
