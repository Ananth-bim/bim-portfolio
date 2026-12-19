import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Info, RotateCcw } from 'lucide-react';
import { allDisciplines, allSoftwareTools, projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { Discipline, SoftwareTool } from '../types/portfolio';

export function Projects() {
  useDocumentMeta({
    title: 'Projects',
    description:
      'Filterable BIM portfolio covering Architectural, Structural, MEP, Coordination, Quantity Takeoff, Revit Families, and 3D Visualization.',
    path: '/projects',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = (searchParams.get('category') as Discipline | null) ?? 'All';
  const selectedSoftware = (searchParams.get('software') as SoftwareTool | null) ?? 'All';

  const updateFilter = (key: 'category' | 'software', value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSoftware =
        selectedSoftware === 'All' || project.software.includes(selectedSoftware);
      return matchesCategory && matchesSoftware;
    });
  }, [selectedCategory, selectedSoftware]);

  const hasSampleEntries = filteredProjects.some((item) => item.isSample);
  const hasActiveFilter = selectedCategory !== 'All' || selectedSoftware !== 'All';

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Sheet 02 / Project Index</p>
            <h1 className="section-title">BIM Projects &amp; Documentation</h1>
            <p className="section-subtitle">
              Filter by BIM discipline or software tool to inspect modelling scope, construction
              sheets, coordination views, and downloadable resources.
            </p>
          </div>
          <span className="badge badge--accent" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length}
          </span>
        </div>

        <div className="filter-bar" role="region" aria-label="Project filters">
          <div>
            <p className="filter-group__label">
              <Filter size={14} aria-hidden="true" />
              Filter by Discipline
            </p>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill${selectedCategory === 'All' ? ' filter-pill--active' : ''}`}
                aria-pressed={selectedCategory === 'All'}
                onClick={() => updateFilter('category', 'All')}
              >
                All Disciplines
              </button>
              {allDisciplines.map((discipline) => (
                <button
                  key={discipline}
                  type="button"
                  className={`filter-pill${
                    selectedCategory === discipline ? ' filter-pill--active' : ''
                  }`}
                  aria-pressed={selectedCategory === discipline}
                  onClick={() => updateFilter('category', discipline)}
                >
                  {discipline}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="filter-group__label">
              <Filter size={14} aria-hidden="true" />
              Filter by Software
            </p>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill${selectedSoftware === 'All' ? ' filter-pill--active' : ''}`}
                aria-pressed={selectedSoftware === 'All'}
                onClick={() => updateFilter('software', 'All')}
              >
                All Software
              </button>
              {allSoftwareTools.map((tool) => (
                <button
                  key={tool}
                  type="button"
                  className={`filter-pill${
                    selectedSoftware === tool ? ' filter-pill--active' : ''
                  }`}
                  aria-pressed={selectedSoftware === tool}
                  onClick={() => updateFilter('software', tool)}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          {hasActiveFilter && (
            <div>
              <button type="button" className="btn btn-ghost" onClick={resetFilters}>
                <RotateCcw size={15} aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {hasSampleEntries && (
          <div className="sample-notice" role="note">
            <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>
              Items badged <strong>Sample Content</strong> are placeholder templates configured in{' '}
              <code>src/data/projects.ts</code>. Replace them with your actual models, screenshots,
              and public Google Drive documentation links before sharing with recruiters.
            </span>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="panel" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.2rem' }}>
              No projects match the selected combination
            </h2>
            <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)' }}>
              Try clearing one of the discipline or software filters.
            </p>
            <button type="button" className="btn btn-secondary" onClick={resetFilters}>
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
