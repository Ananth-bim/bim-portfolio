import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { profileConfig } from '../data/profile';
import { resolveAssetPath } from '../utils/assets';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Contact() {
  useDocumentMeta({
    title: 'Contact',
    description:
      'Direct recruiter contact details, LinkedIn, GitHub, and downloadable BIM Modeller resume.',
    path: '/contact',
  });

  const [copied, setCopied] = useState(false);

  const resumeHref = profileConfig.resume.driveUrl
    ? profileConfig.resume.driveUrl
    : resolveAssetPath(profileConfig.resume.localPath);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Sheet 05 / Direct Contact</p>
            <h1 className="section-title">Contact &amp; Resume</h1>
            <p className="section-subtitle">{profileConfig.contact.availabilityNote}</p>
          </div>
        </div>

        <div className="grid-2">
          <article className="panel" style={{ display: 'grid', gap: '18px' }}>
            <div>
              <p className="eyebrow">Direct Email</p>
              <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>
                {profileConfig.contact.email}
              </h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                {profileConfig.contact.locationLabel}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href={`mailto:${profileConfig.contact.email}?subject=BIM%20Modeller%20Portfolio%20Inquiry`}
                className="btn btn-primary"
              >
                <Mail size={16} aria-hidden="true" />
                Send Email
              </a>
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copied ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    Copy Address
                  </>
                )}
              </button>
            </div>
          </article>

          <article className="panel" style={{ display: 'grid', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: 0 }}>
              Professional Links &amp; Resume
            </p>

            <a
              href={resumeHref}
              download={!profileConfig.resume.driveUrl ? profileConfig.resume.fileName : undefined}
              target={profileConfig.resume.driveUrl ? '_blank' : undefined}
              rel={profileConfig.resume.driveUrl ? 'noopener noreferrer' : undefined}
              className="btn btn-primary"
              style={{ justifyContent: 'space-between' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                <Download size={16} aria-hidden="true" />
                Download Resume (PDF)
              </span>
              <span className="badge" style={{ background: 'rgba(0,0,0,0.2)', color: '#fff' }}>
                PDF
              </span>
            </a>

            <a
              href={profileConfig.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ justifyContent: 'space-between' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn Profile
              </span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>

            <a
              href={profileConfig.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ justifyContent: 'space-between' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                <Github size={16} aria-hidden="true" />
                GitHub Profile
              </span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
