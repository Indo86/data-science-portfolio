/**
 * Seluruh proyek portofolio, dikelompokkan lewat field `domain`
 * (lihat `domains.js`). Tandai `featured: true` agar proyek tampil
 * di section unggulan halaman Home.
 */
export const projects = [
  /* ================= Data Science ================= */
  {
    id: 'churn-prediction',
    domain: 'data-science',
    title: 'Customer Churn Prediction',
    description:
      'Model klasifikasi untuk memprediksi pelanggan yang berpotensi berhenti berlangganan, dengan XGBoost dan penanganan data tidak seimbang menggunakan SMOTE. Mencapai ROC-AUC 0.91.',
    tags: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE'],
    category: 'Machine Learning',
    github: 'https://github.com/username/churn-prediction',
    demo: 'https://churn-demo.streamlit.app',
    featured: true,
  },
  {
    id: 'sales-dashboard',
    domain: 'data-science',
    title: 'Sales Analytics Dashboard',
    description:
      'Dashboard interaktif untuk memantau performa penjualan multi-cabang: tren revenue, segmentasi pelanggan RFM, dan analisis produk terlaris.',
    tags: ['Python', 'Streamlit', 'Plotly', 'Pandas'],
    category: 'Data Visualization',
    github: 'https://github.com/username/sales-dashboard',
    demo: 'https://sales-dashboard.streamlit.app',
    featured: false,
  },
  {
    id: 'sentiment-analysis',
    domain: 'data-science',
    title: 'Sentimen Ulasan E-Commerce',
    description:
      'Analisis sentimen ulasan produk berbahasa Indonesia menggunakan IndoBERT yang di-fine-tune, dengan akurasi 89% pada 50 ribu ulasan.',
    tags: ['Python', 'PyTorch', 'IndoBERT', 'NLP'],
    category: 'NLP',
    github: 'https://github.com/username/sentiment-analysis',
    demo: null,
    featured: false,
  },
  {
    id: 'demand-forecasting',
    domain: 'data-science',
    title: 'Demand Forecasting Retail',
    description:
      'Peramalan permintaan harian per SKU dengan model time series (Prophet & LightGBM), menurunkan overstock hingga 18% dalam simulasi.',
    tags: ['Python', 'Prophet', 'LightGBM', 'Time Series'],
    category: 'Machine Learning',
    github: 'https://github.com/username/demand-forecasting',
    demo: null,
    featured: false,
  },
  {
    id: 'image-classifier',
    domain: 'data-science',
    title: 'Klasifikasi Penyakit Daun',
    description:
      'CNN transfer learning (EfficientNet) untuk mendeteksi penyakit tanaman dari foto daun, dilatih pada 30 ribu gambar dengan augmentasi.',
    tags: ['Python', 'TensorFlow', 'EfficientNet', 'Computer Vision'],
    category: 'Computer Vision',
    github: 'https://github.com/username/leaf-disease',
    demo: 'https://leaf-disease.streamlit.app',
    featured: false,
  },
  {
    id: 'ab-testing',
    domain: 'data-science',
    title: 'A/B Testing Landing Page',
    description:
      'Desain dan analisis eksperimen A/B untuk konversi landing page: perhitungan sample size, uji hipotesis, dan analisis Bayesian sebagai pembanding.',
    tags: ['Python', 'SciPy', 'Statistics', 'Bayesian'],
    category: 'Statistics',
    github: 'https://github.com/username/ab-testing',
    demo: null,
    featured: false,
  },

  /* ================= Web Development ================= */
  {
    id: 'ecommerce-storefront',
    domain: 'web-development',
    title: 'E-Commerce Storefront',
    description:
      'Toko online dengan katalog produk, keranjang, dan checkout Stripe. Dioptimalkan hingga skor Lighthouse 95+ dengan SSR dan image optimization.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Stripe'],
    category: 'Frontend',
    github: 'https://github.com/username/ecommerce-storefront',
    demo: 'https://store-demo.vercel.app',
    featured: true,
  },
  {
    id: 'company-profile-cms',
    domain: 'web-development',
    title: 'Company Profile + CMS',
    description:
      'Website company profile multi-bahasa dengan konten yang dikelola tim marketing lewat headless CMS, tanpa perlu menyentuh kode.',
    tags: ['Next.js', 'Sanity', 'i18n', 'Vercel'],
    category: 'Frontend',
    github: 'https://github.com/username/company-profile',
    demo: 'https://company-demo.vercel.app',
    featured: false,
  },
  {
    id: 'inventory-api',
    domain: 'web-development',
    title: 'Inventory Management API',
    description:
      'REST API manajemen inventaris dengan autentikasi JWT, role-based access, dan dokumentasi OpenAPI. Diuji dengan coverage 90%+.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    category: 'Backend',
    github: 'https://github.com/username/inventory-api',
    demo: null,
    featured: false,
  },
  {
    id: 'realtime-kanban',
    domain: 'web-development',
    title: 'Realtime Kanban Board',
    description:
      'Papan kanban kolaboratif dengan sinkronisasi realtime antar pengguna, drag-and-drop, dan mode offline-first.',
    tags: ['React', 'TypeScript', 'Supabase', 'WebSocket'],
    category: 'Full Stack',
    github: 'https://github.com/username/realtime-kanban',
    demo: 'https://kanban-demo.vercel.app',
    featured: false,
  },

  /* ================= AI Engineer ================= */
  {
    id: 'rag-document-assistant',
    domain: 'ai-engineer',
    title: 'RAG Document Assistant',
    description:
      'Asisten tanya-jawab dokumen internal perusahaan berbasis RAG: chunking semantik, hybrid search (BM25 + vektor), dan sitasi sumber di setiap jawaban.',
    tags: ['Python', 'Claude API', 'pgvector', 'FastAPI'],
    category: 'RAG',
    github: 'https://github.com/username/rag-assistant',
    demo: null,
    featured: true,
  },
  {
    id: 'support-agent',
    domain: 'ai-engineer',
    title: 'Customer Support Agent',
    description:
      'Agent LLM dengan tool use untuk menangani tiket support: cek status pesanan, proses refund, dan eskalasi otomatis ke manusia bila diperlukan.',
    tags: ['Python', 'Claude API', 'MCP', 'Tool Use'],
    category: 'Agents',
    github: 'https://github.com/username/support-agent',
    demo: null,
    featured: false,
  },
  {
    id: 'llm-eval-pipeline',
    domain: 'ai-engineer',
    title: 'LLM Evaluation Pipeline',
    description:
      'Pipeline evaluasi otomatis untuk fitur berbasis LLM: golden dataset, LLM-as-judge, dan regression testing yang berjalan di CI setiap rilis prompt.',
    tags: ['Python', 'Pytest', 'LLM-as-Judge', 'GitHub Actions'],
    category: 'Evaluation',
    github: 'https://github.com/username/llm-eval',
    demo: null,
    featured: false,
  },

  /* ================= Project Manager ================= */
  {
    id: 'erp-rollout',
    domain: 'project-manager',
    title: 'ERP Implementation Rollout',
    description:
      'Memimpin implementasi ERP untuk 5 cabang dengan 40+ stakeholder: perencanaan fase, manajemen risiko, dan go-live tanpa downtime operasional.',
    tags: ['Stakeholder Mgmt', 'Risk Management', 'Change Mgmt'],
    category: 'Enterprise',
    github: null,
    demo: null,
    featured: true,
  },
  {
    id: 'agile-transformation',
    domain: 'project-manager',
    title: 'Agile Transformation',
    description:
      'Transisi 4 tim engineering dari waterfall ke Scrum: pelatihan, penataan ritual, dan metrik delivery — lead time turun 35% dalam 2 kuartal.',
    tags: ['Scrum', 'Kanban', 'Coaching', 'Jira'],
    category: 'Agile',
    github: null,
    demo: null,
    featured: false,
  },
  {
    id: 'mobile-app-launch',
    domain: 'project-manager',
    title: 'Mobile App Launch',
    description:
      'Orkestrasi peluncuran aplikasi mobile lintas tim produk, engineering, dan marketing: roadmap, beta program, hingga rilis dengan 50 ribu unduhan di bulan pertama.',
    tags: ['Roadmapping', 'OKR', 'Go-to-Market', 'Analytics'],
    category: 'Product',
    github: null,
    demo: null,
    featured: false,
  },
];

/** Ambil semua proyek untuk satu domain. */
export const getProjectsByDomain = (domainId) =>
  projects.filter((project) => project.domain === domainId);

/** Daftar kategori unik untuk satu domain (dipakai filter chips). */
export const getCategoriesByDomain = (domainId) => [
  'All',
  ...new Set(getProjectsByDomain(domainId).map((p) => p.category)),
];

/** Proyek unggulan untuk section Home. */
export const featuredProjects = projects.filter((p) => p.featured);
