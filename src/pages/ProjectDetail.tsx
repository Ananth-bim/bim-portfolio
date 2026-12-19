import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { projects } from '../data/projects';
import { SmartImage } from '../components/SmartImage';
import { ProjectGallery } from '../components/ProjectGallery';
import { DriveResourceList } from '../components/DriveResourceList';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);

  useDocumentMeta({
    title: project ? project.title : 'Project Not Found',
    description: project?.description,
    path: slug ? `/projects/${slug}` : '/projects',
  });

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <div className="panel">
            <p className="eyebrow">404 / Project Record Missing</p>
            <h1 className="section-title">Project not found</h1>
            <p className="section-subtitle" style={{ marginBottom: '24px' }}>
              The requested project slug does not exist in the current portfolio configuration.
            </p>
            <Link to="/projects" className="btn btn-secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              Return to Projects
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="section">
      <div className="container">
        <div style={{ marginBottom: '24px' }}>
          <Link to="/projects" className="btn btn-ghost">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to All Projects
          </Link>
        </div>

        {project.isSample && (
          <div className="sample-notice" role="note">
            <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>
              <strong>Sample Template Entry:</strong> This page illustrates the BIM documentation
              layout. Replace its metadata, images, and Google Drive links in{' '}
              <code>src/data/projects.ts</code> with your genuine project deliverables.
            </span>
          </div>
        )}

        <header className="section-header">
          <div>
            <p className="eyebrow">
              Sheet {project.sheetCode} &middot; {project.category}
            </p>
            <h1 className="section-title">{project.title}</h1>
            <p className="section-subtitle">{project.description}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <span className="badge badge--accent">{project.status}</span>
            {project.software.map((tool) => (
              <span key={tool} className="badge">
                {tool}
              </span>
            ))}
          </div>
        </header>

        <div style={{ marginBottom: '40px', border: '1px solid var(--border-subtle)' }}>
          <SmartImage
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            aspectRatio="16-9"
            loading="eager"
            fallbackLabel={`${project.sheetCode} · Cover View`}
          />
        </div>

        <section aria-labelledby="spec-heading" style={{ marginBottom: '48px' }}>
          <h2 id="spec-heading" className="eyebrow">
            Technical Specifications &amp; Scope
          </h2>
          <p style={{ margin: '0 0 24px', color: 'var(--text-secondary)', maxWidth: '820px' }}>
            {project.technicalDetails.scopeNote}
          </p>

          <div className="grid-3">
            <div className="panel">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Modelled Elements</h3>
              <ul className="tech-list">
                {project.technicalDetails.modelledElements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="panel">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Documentation Outputs</h3>
              <ul className="tech-list">
                {project.technicalDetails.documentationOutputs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="panel">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Workflows Applied</h3>
              <ul className="tech-list">
                {project.technicalDetails.workflowsApplied.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="gallery-heading" style={{ marginBottom: '48px' }}>
          <h2 id="gallery-heading" className="eyebrow" style={{ marginBottom: '18px' }}>
            Drawings, Views &amp; Model Gallery
          </h2>
          <ProjectGallery images={project.gallery} />
        </section>

        <section aria-labelledby="resources-heading">
          <h2 id="resources-heading" className="eyebrow" style={{ marginBottom: '18px' }}>
            Project Documentation &amp; Downloadable Resources
          </h2>
          <DriveResourceList resources={project.driveLinks} />
        </section>
      </div>
    </article>
  );
}
