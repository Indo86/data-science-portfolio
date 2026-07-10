import './Contact.css';

const socials = [
  { label: 'GitHub', url: 'https://github.com/username' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/username' },
  { label: 'Kaggle', url: 'https://kaggle.com/username' },
];

const EMAIL = 'deninorman77@gmail.com';

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner">
        <span className="section-label">Contact</span>
        <h2 className="section-title">Mari Berkolaborasi</h2>
        <p className="contact__text">
          Tertarik bekerja sama atau sekadar berdiskusi tentang data? Kirim
          email — saya biasanya membalas dalam 1–2 hari kerja.
        </p>
        <a href={`mailto:${EMAIL}`} className="btn btn-primary contact__email">
          {EMAIL}
        </a>
        <ul className="contact__socials">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
