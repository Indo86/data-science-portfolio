import { Link } from 'react-router-dom';
import { featuredProjects } from '../../data/projects.js';
import { domains } from '../../data/domains.js';
import ProjectCard from '../ProjectCard/ProjectCard.jsx';
import './FeaturedProjects.css';

/**
 * Section proyek unggulan di halaman Home — satu proyek terbaik
 * dari tiap bidang, dengan tautan ke halaman daftar proyek lengkap.
 */
export default function FeaturedProjects() {
  return (
    <section id="projects" className="section featured">
      <div className="container">
        <span className="section-label">Projects</span>
        <h2 className="section-title">Proyek Unggulan</h2>
        <p className="section-subtitle">
          Sorotan dari tiap bidang yang saya tekuni: data science, web
          development, AI engineering, dan project management.
        </p>

        <div className="featured__grid">
          {featuredProjects.map((project) => {
            const domain = domains.find((d) => d.id === project.domain);
            return (
              <div key={project.id} className="featured__item">
                <Link
                  to={`/projects/${project.domain}`}
                  className="featured__domain-badge"
                >
                  {domain?.label ?? project.domain}
                </Link>
                <ProjectCard project={project} />
              </div>
            );
          })}
        </div>

        <div className="featured__cta">
          <Link to="/projects" className="btn btn-outline">
            Lihat Semua Proyek →
          </Link>
        </div>
      </div>
    </section>
  );
}
