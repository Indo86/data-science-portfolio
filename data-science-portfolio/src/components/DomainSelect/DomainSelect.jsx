import { useEffect, useRef, useState } from 'react';
import { domains } from '../../data/domains.js';
import './DomainSelect.css';

/**
 * Dropdown kustom untuk memilih jenis proyek.
 * Aksesibel (listbox + keyboard) dan menutup otomatis saat
 * klik di luar atau menekan Escape.
 */
export default function DomainSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const selected = domains.find((d) => d.id === value) ?? domains[0];

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSelect = (id) => {
    setOpen(false);
    if (id !== value) onChange(id);
  };

  return (
    <div className="domain-select" ref={rootRef}>
      <button
        type="button"
        className="domain-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Pilih jenis proyek"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="domain-select__value">{selected.label}</span>
        <svg
          className={`domain-select__caret ${
            open ? 'domain-select__caret--open' : ''
          }`}
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <ul className="domain-select__list" role="listbox">
          {domains.map((domain) => (
            <li key={domain.id}>
              <button
                type="button"
                role="option"
                aria-selected={domain.id === value}
                className={`domain-select__option ${
                  domain.id === value ? 'domain-select__option--selected' : ''
                }`}
                onClick={() => handleSelect(domain.id)}
              >
                <span className="domain-select__option-label">
                  {domain.label}
                </span>
                <span className="domain-select__option-tagline">
                  {domain.tagline}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
