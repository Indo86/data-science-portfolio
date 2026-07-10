import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../../data/navigation.js';
import { domains } from '../../data/domains.js';
import useScrollSpy from '../../hooks/useScrollSpy.js';
import './Navbar.css';

const HOME_SECTION_IDS = ['home', 'about', 'projects', 'skills', 'contact'];
const NO_SECTIONS = [];

function CaretIcon({ open }) {
  return (
    <svg
      className={`navbar__caret ${open ? 'navbar__caret--open' : ''}`}
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const onProjectsPage = location.pathname.startsWith('/projects');
  const activeId = useScrollSpy(isHome ? HOME_SECTION_IDS : NO_SECTIONS);

  // Beri latar solid pada navbar setelah halaman di-scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Tutup menu & dropdown setiap pindah rute
  useEffect(() => {
    setMenuOpen(false);
    setProjectsOpen(false);
  }, [location]);

  // Kunci scroll body saat menu mobile terbuka
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Tutup dropdown saat klik di luar atau tekan Escape
  useEffect(() => {
    if (!projectsOpen) return;

    const onPointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProjectsOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setProjectsOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [projectsOpen]);

  const isLinkActive = (id) => isHome && activeId === id;
  const projectsActive = onProjectsPage || isLinkActive('projects');

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner container" aria-label="Navigasi utama">
        <Link to="/" className="navbar__brand">
          <span className="navbar__brand-mark">D</span>
          <span>denin<span className="navbar__brand-accent">.dev</span></span>
        </Link>

        <button
          type="button"
          className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul
          id="nav-menu"
          className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}
        >
          {navLinks.map((link) =>
            link.type === 'dropdown' ? (
              <li key={link.id} className="navbar__dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  className={`navbar__link navbar__dropdown-trigger ${
                    projectsActive ? 'navbar__link--active' : ''
                  }`}
                  aria-haspopup="true"
                  aria-expanded={projectsOpen}
                  onClick={() => setProjectsOpen((open) => !open)}
                >
                  {link.label}
                  <CaretIcon open={projectsOpen} />
                </button>

                <ul
                  className={`navbar__dropdown-menu ${
                    projectsOpen ? 'navbar__dropdown-menu--open' : ''
                  }`}
                >
                  {domains.map((domain) => (
                    <li key={domain.id}>
                      <Link
                        to={`/projects/${domain.id}`}
                        className={`navbar__dropdown-link ${
                          location.pathname === `/projects/${domain.id}`
                            ? 'navbar__dropdown-link--active'
                            : ''
                        }`}
                      >
                        {domain.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={link.id}>
                <Link
                  to={link.to}
                  className={`navbar__link ${
                    isLinkActive(link.id) ? 'navbar__link--active' : ''
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
          <li className="navbar__cta">
            <Link to="/#contact" className="btn btn-primary">
              Hire Me
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
