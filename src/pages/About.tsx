import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { profileConfig } from '../data/profile';
import { resolveAssetPath } from '../utils/assets';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function About() {
  useDocumentMeta({
    title: 'About',
    description:
      'Professional background, BIM modelling interests, technical software knowledge, and career objectives.',
    path: '/about',
  });

  const resumeHref = profileConfig.resume.driveUrl
    ? profileConfig.resume.driveUrl
    : resolveAssetPath(profileConfig.resume.localPath);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Sheet 01 / Profile</p>
            <h1 className="section-title">About — {profileConfig.professionalTitle}</h1>
            <p className="section-subtitle">{profileConfig.introduction}</p>
          </div>
          <a
            href={resumeHref}
            download={!profileConfig.resume.driveUrl ? profileConfig.resume.fileName : undefined}
            target={profileConfig.resume.driveUrl ? '_blank' : undefined}
            rel={profileConfig.resume.driveUrl ? 'noopener noreferrer' : undefined}
            className="btn btn-primary"
          >
            <Download size={16} aria-hidden="true" />
            Download Resume
          </a>
        </div>

        <div className="grid-2" style={{ marginBottom: '24px' }}>
          <article className="panel">
            <p className="eyebrow">Technical Background</p>
            <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)' }}>
              {profileConfig.about.technicalBackground}
            </p>
            <p className="eyebrow">Core Software Stack</p>
            <ul className="tag-list">
              {profileConfig.technicalSkills.map((skill) => (
                <li key={skill} className="badge badge--accent">
                  {skill}
                </li>
              ))}
            </ul>
          </article>

          <article className="panel">
            <p className="eyebrow">Areas of Specialization</p>
            <ul className="tech-list">
              {profileConfig.about.areasOfSpecialization.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className="grid-2">
          <article className="panel">
            <p className="eyebrow">BIM Interests</p>
            <ul className="tech-list">
              {profileConfig.about.bimInterests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </article>

          <article className="panel">
            <p className="eyebrow">Professional Objectives</p>
            <ul className="tech-list" style={{ marginBottom: '24px' }}>
              {profileConfig.about.professionalObjectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
            <Link to="/projects" className="btn btn-secondary">
              Review Project Documentation
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
