import { skillGroups } from '../../data/skills.js';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <span className="section-label">Skills</span>
        <h2 className="section-title">Keahlian & Tools</h2>
        <p className="section-subtitle">
          Teknologi yang saya gunakan sehari-hari untuk mengolah data dan
          membangun model.
        </p>

        <div className="skills__grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="skills__group">
              <h3 className="skills__group-title">{group.title}</h3>
              <ul className="skills__list">
                {group.items.map((skill) => (
                  <li key={skill} className="skills__item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
