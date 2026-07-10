import './About.css';

const highlights = [
  {
    title: 'Machine Learning',
    description:
      'Membangun model prediktif end-to-end: dari eksplorasi data, feature engineering, hingga evaluasi dan monitoring.',
  },
  {
    title: 'Analisis & Statistik',
    description:
      'Uji hipotesis, desain eksperimen A/B, dan analisis kausal untuk menjawab pertanyaan bisnis dengan tepat.',
  },
  {
    title: 'Data Storytelling',
    description:
      'Menyajikan temuan lewat dashboard dan visualisasi yang mudah dipahami pemangku kepentingan non-teknis.',
  },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <span className="section-label">About</span>
        <h2 className="section-title">Tentang Saya</h2>
        <div className="about__grid">
          <div className="about__text">
            <p>
              Saya seorang data scientist dengan latar belakang statistik dan
              pengalaman lebih dari tiga tahun mengerjakan proyek machine
              learning di industri retail dan fintech. Fokus saya adalah
              membangun solusi yang tidak berhenti di notebook — tetapi benar-benar
              dipakai dan memberi dampak.
            </p>
            <p>
              Di luar pekerjaan, saya aktif menulis tentang data science dan
              berkontribusi pada proyek open source. Saya percaya model terbaik
              adalah model yang dipahami oleh orang yang menggunakannya.
            </p>
          </div>
          <ul className="about__highlights">
            {highlights.map((item) => (
              <li key={item.title} className="about__card">
                <h3 className="about__card-title">{item.title}</h3>
                <p className="about__card-description">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
