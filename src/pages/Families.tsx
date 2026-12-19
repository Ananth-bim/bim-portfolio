import { useMemo, useState } from 'react';
import { Download, ExternalLink, Eye, Filter, Info, Lock } from 'lucide-react';
import { revitFamilies } from '../data/families';
import { SmartImage } from '../components/SmartImage';
import { Lightbox } from '../components/Lightbox';
import { parseGoogleDriveLink } from '../utils/googleDrive';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { FamilyFileFormat, ProjectImage } from '../types/portfolio';

const supportedFormats: FamilyFileFormat[] = ['RFA', 'RVT', 'PDF', 'JPG', 'PNG'];

export function Families() {
  useDocumentMeta({
    title: 'Revit Families',
    description:
      'Custom parametric Revit families with compatibility specifications, preview sheets, and selected public Google Drive downloads.',
    path: '/families',
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedFormat, setSelectedFormat] = useState<FamilyFileFormat | 'All'>('All');
  const [lightboxImages, setLightboxImages] = useState<ProjectImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = useMemo(
    () => Array.from(new Set(revitFamilies.map((item) => item.category))),
    []
  );

  const filteredFamilies = useMemo(() => {
    return revitFamilies.filter((family) => {
      const matchesCategory =
        selectedCategory === 'All' || family.category === selectedCategory;
      const matchesFormat =
        selectedFormat === 'All' || family.fileFormats.includes(selectedFormat);
      return matchesCategory && matchesFormat;
    });
  }, [selectedCategory, selectedFormat]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Sheet 03 / Component Library</p>
            <h1 className="section-title">Custom Revit Families</h1>
            <p className="section-subtitle">
              Parametric loadable, system, and annotation families supporting RFA, RVT, PDF, JPG,
              and PNG documentation packages. Only explicitly approved public files are linked for
              download.
            </p>
          </div>
          <span className="badge badge--accent">
            {filteredFamilies.length} Families Listed
          </span>
        </div>

        <div className="filter-bar" role="region" aria-label="Revit family filters">
          <div>
            <p className="filter-group__label">
              <Filter size={14} aria-hidden="true" />
              Family Category
            </p>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill${selectedCategory === 'All' ? ' filter-pill--active' : ''}`}
                onClick={() => setSelectedCategory('All')}
              >
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill${
                    selectedCategory === category ? ' filter-pill--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="filter-group__label">
              <Filter size={14} aria-hidden="true" />
              Supported File Format
            </p>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill${selectedFormat === 'All' ? ' filter-pill--active' : ''}`}
                onClick={() => setSelectedFormat('All')}
              >
                All Formats
              </button>
              {supportedFormats.map((format) => (
                <button
                  key={format}
                  type="button"
                  className={`filter-pill${
                    selectedFormat === format ? ' filter-pill--active' : ''
                  }`}
                  onClick={() => setSelectedFormat(format)}
                >
                  .{format}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredFamilies.some((item) => item.isSample) && (
          <div className="sample-notice" role="note">
            <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>
              Family entries marked <strong>Sample Content</strong> are configured in{' '}
              <code>src/data/families.ts</code>. Replace them with your custom families and approved
              public Google Drive share links.
            </span>
          </div>
        )}

        <div className="grid-2">
          {filteredFamilies.map((family) => {
            const parsedDrive =
              family.downloadAvailable && family.driveResource?.isPublicApproved
                ? parseGoogleDriveLink(family.driveResource.url)
                : null;

            return (
              <article key={family.id} className="project-card">
                <SmartImage
                  src={family.thumbnail}
                  alt={family.thumbnailAlt}
                  aspectRatio="16-10"
                  fallbackLabel={`${family.category} · ${family.revitVersion}`}
                />

                <div className="project-card__body">
                  <div className="project-card__top">
                    <span className="badge badge--accent">{family.category}</span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="badge">{family.revitVersion}</span>
                      <span className="badge">{family.familyType}</span>
                    </div>
                  </div>

                  <h2 className="project-card__title">{family.name}</h2>
                  <p className="project-card__desc">{family.description}</p>

                  <div>
                    <p className="eyebrow" style={{ marginBottom: '8px' }}>
                      Parametric Features
                    </p>
                    <ul className="tech-list">
                      {family.parametricFeatures.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <ul className="tag-list" aria-label="Supported formats">
                    {family.fileFormats.map((fmt) => (
                      <li key={fmt} className="badge">
                        {fmt}
                      </li>
                    ))}
                    {family.isSample && <li className="badge badge--sample">Sample Content</li>}
                  </ul>

                  <div className="project-card__footer" style={{ flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setLightboxImages(family.previewImages);
                        setLightboxIndex(0);
                      }}
                    >
                      <Eye size={15} aria-hidden="true" />
                      Preview Views ({family.previewImages.length})
                    </button>

                    {!family.downloadAvailable ? (
                      <span className="badge">
                        <Lock size={13} aria-hidden="true" />
                        Preview Only
                      </span>
                    ) : parsedDrive?.isConfigured && parsedDrive.viewUrl ? (
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <a
                          href={parsedDrive.viewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost"
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                          Drive
                        </a>
                        {parsedDrive.directDownloadUrl && (
                          <a
                            href={parsedDrive.directDownloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                          >
                            <Download size={15} aria-hidden="true" />
                            Download
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="badge badge--sample">
                        Configure Public Drive URL
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {lightboxImages && (
          <Lightbox
            images={lightboxImages}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxImages(null)}
            onNavigate={setLightboxIndex}
          />
        )}
      </div>
    </section>
  );
}
