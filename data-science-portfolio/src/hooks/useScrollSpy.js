import { useEffect, useState } from 'react';

/**
 * Melacak section yang sedang terlihat di viewport agar link navbar
 * bisa diberi status aktif. Menggunakan IntersectionObserver
 * (didukung Safari 12.1+ / semua browser modern).
 *
 * @param {string[]} sectionIds - daftar id section yang diamati
 * @returns {string} id section yang sedang aktif
 */
export default function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      // Section dianggap aktif saat berada di sepertiga atas layar
      { rootMargin: '-30% 0px -60% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
