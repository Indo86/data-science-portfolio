import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { domains, DEFAULT_DOMAIN_ID } from '../../data/domains.js';
import {
  getProjectsByDomain,
  getCategoriesByDomain,
} from '../../data/projects.js';
import DomainSelect from '../../components/DomainSelect/DomainSelect.jsx';
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const { domainId } = useParams();
  const navigate = useNavigate();
  const domain = domains.find((d) => d.id === domainId);
  const [activeCategory, setActiveCategory] = useState('All');

  // Domain tidak dikenal (mis. URL diketik manual) → kembali ke default
  useEffect(() => {
    if (!domain) {
      navigate(`/projects/${DEFAULT_DOMAIN_ID}`, { replace: true });
    }
  }, [domain, navigate]);

  // Reset filter kategori setiap kali ganti domain
  useEffect(() => {
    setActiveCategory('All');
  }, [domainId]);

  if (!domain) return null;

  const domainProjects = getProjectsByDomain(domain.id);
  const categories = getCategoriesByDomain(domain.id);
  const visibleProjects =
    activeCategory === 'All'
      ? domainProjects
      : domainProjects.filter((p) => p.category === activeCategory);

  return (
    <section className="section projects-page">
      <div className="container">
        <span className="section-label">Projects</span>
        <h1 className="section-title">Daftar Proyek</h1>
        <p className="section-subtitle">
          Pilih jenis proyek yang ingin Anda lihat — setiap bidang punya
          kumpulan proyeknya sendiri.
        </p>

        <div className="projects-page__controls">
          <DomainSelect
            value={domain.id}
            onChange={(id) => navigate(`/projects/${id}`)}
          />
          <p className="projects-page__tagline">{domain.tagline}</p>
        </div>

        {categories.length > 2 && (
          <div
            className="projects-page__filters"
            role="tablist"
            aria-label="Filter kategori proyek"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`projects-page__filter ${
                  activeCategory === category
                    ? 'projects-page__filter--active'
                    : ''
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {visibleProjects.length > 0 ? (
          <div className="projects-page__grid">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="projects-page__empty">
            Belum ada proyek pada kategori ini.
          </p>
        )}
      </div>
    </section>
  );
}
