import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { profileConfig } from '../data/profile';
import { resolveAssetPath } from '../utils/assets';

export function Hero() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const resumeHref = profileConfig.resume.driveUrl
    ? profileConfig.resume.driveUrl
    : resolveAssetPath(profileConfig.resume.localPath);

  return (
    <section className="hero arch-grid-bg" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        {!heroImgFailed && profileConfig.heroImage && (
          <img
            src={resolveAssetPath(profileConfig.heroImage)}
            alt=""
            loading="eager"
            onError={() => setHeroImgFailed(true)}
          />
        )}
        <svg
          className="hero__blueprint"
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M720 120L1060 220V560L720 620L520 510V210L720 120Z"
            stroke="#60a5fa"
            strokeWidth="1.2"
          />
          <path
            d="M720 120V620M520 310L720 240L1060 325M520 410L720 365L1060 440"
            stroke="#94a3b8"
            strokeWidth="0.9"
            strokeDasharray="6 6"
          />
          <line x1="0" y1="560" x2="1200" y2="560" stroke="#3b82f6" strokeOpacity="0.35" />
          <line x1="720" y1="0" x2="720" y2="700" stroke="#3b82f6" strokeOpacity="0.25" />
        </svg>
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow">BIM Portfolio &middot; Technical Documentation</p>
        <h1 id="hero-heading" className="hero__title">
          {profileConfig.professionalTitle}
        </h1>
        <p className="hero__disciplines">{profileConfig.disciplineLine}</p>
        <p className="hero__statement">{profileConfig.heroStatement}</p>

        <div className="hero__actions">
          <Link to="/projects" className="btn btn-primary">
            Explore Projects
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a
            href={resumeHref}
            download={!profileConfig.resume.driveUrl ? profileConfig.resume.fileName : undefined}
            target={profileConfig.resume.driveUrl ? '_blank' : undefined}
            rel={profileConfig.resume.driveUrl ? 'noopener noreferrer' : undefined}
            className="btn btn-secondary"
          >
            <Download size={17} aria-hidden="true" />
            Download Resume
          </a>
          <Link to="/contact" className="btn btn-ghost">
            <Mail size={17} aria-hidden="true" />
            Contact Me
          </Link>
        </div>

        <div className="hero__meta-bar">
          <div className="hero__meta-item">
            <span>Primary Authoring</span>
            <strong>Autodesk Revit &middot; AutoCAD</strong>
          </div>
          <div className="hero__meta-item">
            <span>Coordination &amp; Structure</span>
            <strong>Navisworks &middot; STAAD.Pro</strong>
          </div>
          <div className="hero__meta-item">
            <span>Visualization &amp; Outputs</span>
            <strong>SketchUp &middot; V-Ray &middot; QTO</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
