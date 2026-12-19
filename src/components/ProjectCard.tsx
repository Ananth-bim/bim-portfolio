import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { SmartImage } from './SmartImage';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <SmartImage
        src={project.thumbnail}
        alt={project.thumbnailAlt}
        aspectRatio="16-10"
        fallbackLabel={`${project.sheetCode} · ${project.category}`}
      />
      <div className="project-card__body">
        <div className="project-card__top">
          <span className="badge badge--accent">{project.category}</span>
          <span className="project-card__sheet">SHEET {project.sheetCode}</span>
        </div>

        <h3 className="project-card__title">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="project-card__desc">{project.description}</p>

        <ul className="tag-list" aria-label="Software used">
          {project.software.map((tool) => (
            <li key={tool} className="badge">
              {tool}
            </li>
          ))}
          {project.isSample && <li className="badge badge--sample">Sample Content</li>}
        </ul>

        <div className="project-card__footer">
          <span className="badge">{project.status}</span>
          <Link to={`/projects/${project.slug}`} className="project-card__link">
            Inspect Details
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
