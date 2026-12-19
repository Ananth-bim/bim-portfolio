import { Download, ExternalLink, FileText, FolderOpen, Lock } from 'lucide-react';
import type { DriveResource } from '../types/portfolio';
import { parseGoogleDriveLink } from '../utils/googleDrive';

interface DriveResourceListProps {
  resources: DriveResource[];
}

export function DriveResourceList({ resources }: DriveResourceListProps) {
  const publicResources = resources.filter((item) => item.isPublicApproved);

  if (publicResources.length === 0) {
    return (
      <div className="panel">
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          No public downloadable files are attached to this entry. Documentation is presented through
          the technical gallery above.
        </p>
      </div>
    );
  }

  return (
    <div className="resource-list">
      {publicResources.map((resource) => {
        const parsed = parseGoogleDriveLink(resource.url);
        const Icon = resource.fileType === 'Folder' ? FolderOpen : FileText;

        return (
          <div key={resource.label} className="resource-row">
            <div className="resource-row__info">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <Icon size={18} color="var(--accent-bright)" aria-hidden="true" />
                <h4>{resource.label}</h4>
                <span className="badge">{resource.fileType}</span>
              </div>
              {resource.description && <p>{resource.description}</p>}
            </div>

            <div className="resource-row__actions">
              {parsed.isConfigured && parsed.viewUrl ? (
                <>
                  <a
                    href={parsed.previewUrl ?? parsed.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    {parsed.isFolder ? 'Open Drive Folder' : 'Preview on Drive'}
                  </a>
                  {!parsed.isFolder && parsed.directDownloadUrl && (
                    <a
                      href={parsed.directDownloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Download size={15} aria-hidden="true" />
                      Download ({resource.fileType})
                    </a>
                  )}
                </>
              ) : (
                <span className="badge badge--sample">
                  <Lock size={13} aria-hidden="true" />
                  Sample Link — Add Public Google Drive URL
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
