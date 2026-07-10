import './Hero.css';

const stats = [
  { value: '10+', label: 'Proyek Selesai' },
  { value: '3+', label: 'Tahun Pengalaman' },
  { value: '5', label: 'Model di Produksi' },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <p className="hero__greeting">Halo, saya Denin 👋</p>
        <h1 className="hero__title">
          Data Scientist yang mengubah{' '}
          <span className="hero__highlight">data</span> menjadi{' '}
          <span className="hero__highlight">keputusan</span>.
        </h1>
        <p className="hero__description">
          Saya membangun model machine learning, pipeline data, dan visualisasi
          interaktif untuk membantu bisnis mengambil keputusan berbasis data.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn-primary">
            Lihat Proyek
          </a>
          <a href="#contact" className="btn btn-outline">
            Kontak Saya
          </a>
        </div>
        <dl className="hero__stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <dt className="hero__stat-label">{stat.label}</dt>
              <dd className="hero__stat-value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
