/**
 * Menu navigasi utama.
 * - `to` berisi rute (hash menunjuk section di halaman Home).
 * - `type: 'dropdown'` membuat item menjadi dropdown berisi daftar
 *   jenis proyek (lihat `domains.js`).
 */
export const navLinks = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'projects', label: 'Projects', type: 'dropdown' },
  { id: 'skills', label: 'Skills', to: '/#skills' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
];
