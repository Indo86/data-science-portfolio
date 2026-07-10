# Data Science Portfolio

Website portofolio data science dengan tema **modern minimalis**, dibangun menggunakan **React + Vite**. Fully responsive (mobile-first), kompatibel dengan Safari / perangkat Apple (safe-area, `100dvh`, prefiks `-webkit-`), dan siap deploy ke **Vercel** tanpa backend.

## Tech Stack

- [React 18](https://react.dev/) — UI library
- [React Router 6](https://reactrouter.com/) — routing halaman (Home & Projects)
- [Vite 5](https://vitejs.dev/) — build tool & dev server
- CSS murni dengan custom properties (tanpa framework CSS, ringan & cepat)

## Halaman & Rute

| Rute                    | Isi                                                        |
| ----------------------- | ---------------------------------------------------------- |
| `/`                     | Landing: Hero, About, Proyek Unggulan, Skills, Contact     |
| `/projects`             | Redirect ke domain default (`/projects/data-science`)      |
| `/projects/:domainId`   | Daftar proyek per bidang, dengan dropdown pemilih jenis proyek (Data Science, Web Development, AI Engineer, Project Manager) + filter kategori |

## Struktur Folder

```
data-science-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/            # Satu folder per komponen (JSX + CSS berdampingan)
│   │   ├── Navbar/            # Navbar sticky + dropdown Projects + hamburger mobile
│   │   ├── Hero/              # Section pembuka + statistik
│   │   ├── About/             # Tentang saya + highlight keahlian
│   │   ├── FeaturedProjects/  # Proyek unggulan di Home + CTA ke halaman Projects
│   │   ├── ProjectCard/       # Kartu proyek (dipakai Home & halaman Projects)
│   │   ├── DomainSelect/      # Dropdown kustom pemilih jenis proyek
│   │   ├── Skills/            # Kelompok skill & tools
│   │   ├── Contact/           # Email + tautan sosial
│   │   └── Footer/
│   ├── pages/
│   │   ├── Home.jsx           # Susunan section halaman utama
│   │   └── ProjectsPage/      # Halaman daftar proyek per bidang
│   ├── data/                  # Konten dipisah dari UI — edit di sini saja
│   │   ├── navigation.js      # Menu navbar
│   │   ├── domains.js         # Jenis proyek (data science, web dev, AI, PM)
│   │   ├── projects.js        # Daftar semua proyek + helper per domain
│   │   └── skills.js          # Kelompok skill
│   ├── hooks/
│   │   └── useScrollSpy.js    # Deteksi section aktif (IntersectionObserver)
│   ├── styles/
│   │   └── index.css          # Design tokens & style global
│   ├── App.jsx                # Router + ScrollManager
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json                # Termasuk rewrite SPA untuk client-side routing
└── vite.config.js
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev       # buka http://localhost:3000
```

## Build Produksi

```bash
npm run build     # hasil di folder dist/
npm run preview   # pratinjau hasil build
```

## Deploy ke Vercel

1. Push repository ini ke GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import repository.
3. Vercel otomatis mendeteksi Vite (`vercel.json` sudah disiapkan) — klik **Deploy**.

Atau lewat CLI:

```bash
npm i -g vercel
vercel
```

## Kustomisasi Konten

Semua konten dipisahkan dari komponen UI:

| Yang ingin diubah          | File                                          |
| -------------------------- | --------------------------------------------- |
| Daftar proyek              | `src/data/projects.js` (field `domain` menentukan bidangnya, `featured: true` untuk tampil di Home) |
| Jenis/bidang proyek        | `src/data/domains.js`                         |
| Skill & tools              | `src/data/skills.js`                          |
| Menu navbar                | `src/data/navigation.js`                      |
| Warna & font               | `src/styles/index.css` (blok `:root`)         |
| Teks hero / about          | `src/components/Hero/`, `src/components/About/` |
| Email & sosial             | `src/components/Contact/Contact.jsx`          |
