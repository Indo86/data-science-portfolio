/**
 * Jenis/bidang proyek yang tersedia. Setiap proyek di `projects.js`
 * harus memiliki `domain` yang merujuk ke salah satu `id` di sini.
 * Domain pertama menjadi pilihan default di halaman Projects.
 */
export const domains = [
  {
    id: 'data-science',
    label: 'Data Science',
    tagline:
      'Machine learning, analisis statistik, dan visualisasi untuk keputusan berbasis data.',
  },
  {
    id: 'web-development',
    label: 'Web Development',
    tagline:
      'Aplikasi web modern yang cepat, responsif, dan mudah dirawat.',
  },
  {
    id: 'ai-engineer',
    label: 'AI Engineer',
    tagline:
      'Sistem berbasis LLM: RAG, agent, dan pipeline evaluasi yang siap produksi.',
  },
  {
    id: 'project-manager',
    label: 'Project Manager',
    tagline:
      'Memimpin tim lintas fungsi mengantarkan proyek tepat waktu dan tepat sasaran.',
  },
];

export const DEFAULT_DOMAIN_ID = domains[0].id;
