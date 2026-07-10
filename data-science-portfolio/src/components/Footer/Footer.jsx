import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {year} Denin Norman. Dibuat dengan React & Vite.</p>
        <button
          type="button"
          className="footer__top-link"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Kembali ke atas ↑
        </button>
      </div>
    </footer>
  );
}
