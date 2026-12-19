import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Blocks,
  Building2,
  Calculator,
  Compass,
  Eye,
  GitMerge,
  Layers,
  Wrench,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProjectCard } from '../components/ProjectCard';
import { SkillSection } from '../components/SkillSection';
import { SmartImage } from '../components/SmartImage';
import { profileConfig } from '../data/profile';
import { projects } from '../data/projects';
import { revitFamilies } from '../data/families';
import { skillGroups } from '../data/skills';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { Discipline } from '../types/portfolio';

const disciplineCards: {
  discipline: Discipline;
  description: string;
  icon: typeof Building2;
}[] = [
  {
    discipline: 'Architectural BIM',
    description: 'Floor plans, elevations, sections, 3D assemblies, doors/windows, materials, and schedules.',
    icon: Building2,
  },
  {
    discipline: 'Structural BIM',
    description: 'Foundations, columns, beams, slabs, framing layouts, and structural documentation.',
    icon: Layers,
  },
  {
    discipline: 'MEP BIM',
    description: 'HVAC ducting, electrical layouts, plumbing routing, equipment placement, and coordination views.',
    icon: Wrench,
  },
  {
    discipline: 'BIM Coordination',
    description: 'Federated Navisworks models, rule-based clash detection, viewpoints, and clash reports.',
    icon: GitMerge,
  },
  {
    discipline: 'Quantity Takeoff',
    description: 'Model-based material extraction, Revit schedules, area calculations, and BOQ outputs.',
    icon: Calculator,
  },
  {
    discipline: 'Revit Families',
    description: 'Custom parametric loadable and annotation families built for clean flexing and reuse.',
    icon: Blocks,
  },
  {
    discipline: '3D Visualization',
    description: 'Architectural daylight and material studies produced with SketchUp and V-Ray.',
    icon: Eye,
  },
];

export function Home() {
  useDocumentMeta({
    title: 'Home',
    description: profileConfig.site.defaultDescription,
    path: '/',
  });

  const featuredProjects = projects.filter((project) => project.featured);
  const highlightedFamilies = revitFamilies.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="section section--compact">
        <div className="container">
          <div className="panel" style={{ display: 'grid', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Compass size={18} color="var(--accent-bright)" aria-hidden="true" />
              <span className="eyebrow" style={{ margin: 0 }}>
                Profile Overview
              </span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
                color: 'var(--text-primary)',
                maxWidth: '880px',
              }}
            >
              {profileConfig.introduction}
            </p>
            <div>
              <Link to="/about" className="project-card__link">
                Read Full Profile &amp; Objectives
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">01 / Selected Works</p>
              <h2 className="section-title">Featured BIM Projects</h2>
              <p className="section-subtitle">
                Inspect discipline-specific models, documentation sheets, and downloadable technical
                packages. Entries labeled Sample Content serve as ready-to-replace templates.
              </p>
            </div>
            <Link to="/projects" className="btn btn-secondary">
              View All Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">02 / Technical Expertise</p>
              <h2 className="section-title">Multidisciplinary BIM Scope</h2>
              <p className="section-subtitle">
                Select any discipline to filter relevant models, documentation sets, and coordination
                deliverables.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {disciplineCards.map(({ discipline, description, icon: Icon }) => (
              <Link
                key={discipline}
                to={`/projects?category=${encodeURIComponent(discipline)}`}
                className="discipline-card"
              >
                <Icon size={22} className="discipline-card__icon" aria-hidden="true" />
                <h3>{discipline}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">03 / Software &amp; Documentation</p>
              <h2 className="section-title">Technical Toolkit</h2>
            </div>
            <Link to="/skills" className="btn btn-secondary">
              Full Capability Matrix
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <SkillSection groups={skillGroups} compact />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">04 / Parametric Components</p>
              <h2 className="section-title">Revit Family Showcase</h2>
              <p className="section-subtitle">
                Custom loadable and annotation Revit families built with clean reference planes and
                structured parameters.
              </p>
            </div>
            <Link to="/families" className="btn btn-secondary">
              Browse Revit Families
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {highlightedFamilies.map((family) => (
              <article key={family.id} className="project-card">
                <SmartImage
                  src={family.thumbnail}
                  alt={family.thumbnailAlt}
                  aspectRatio="4-3"
                  fallbackLabel={`RFA · ${family.category}`}
                />
                <div className="project-card__body">
                  <div className="project-card__top">
                    <span className="badge badge--accent">{family.category}</span>
                    <span className="badge">{family.revitVersion}</span>
                  </div>
                  <h3 className="project-card__title">{family.name}</h3>
                  <p className="project-card__desc">{family.description}</p>
                  <div className="project-card__footer">
                    <span className="badge">{family.fileFormats.join(' / ')}</span>
                    <Link to="/families" className="project-card__link">
                      View Specs
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--compact arch-grid-bg">
        <div className="container">
          <div
            className="panel"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px',
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <p className="eyebrow">05 / Recruitment &amp; Inquiries</p>
              <h2 className="section-title">Looking for a BIM Modeller?</h2>
              <p className="section-subtitle" style={{ marginTop: '10px' }}>
                {profileConfig.contact.availabilityNote}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Link to="/contact" className="btn btn-primary">
                Contact Details
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/projects" className="btn btn-secondary">
                Inspect Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
