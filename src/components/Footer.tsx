import { Link } from 'react-router-dom';
import { navItems } from '../data/navigation';
import { profileConfig } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="eyebrow">{profileConfig.professionalTitle}</p>
            <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', maxWidth: '420px' }}>
              {profileConfig.heroStatement}
            </p>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              {profileConfig.contact.locationLabel}
            </p>
          </div>

          <div>
            <h2 className="footer__heading">Navigation</h2>
            <ul className="footer__links">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Disciplines</h2>
            <ul className="footer__links">
              {profileConfig.disciplines.map((discipline) => (
                <li key={discipline}>
                  <Link to={`/projects?category=${encodeURIComponent(discipline)}`}>
                    {discipline}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {currentYear} {profileConfig.fullName} — {profileConfig.professionalTitle}
          </span>
          <span>Static BIM Portfolio &middot; Hosted on GitHub Pages</span>
        </div>
      </div>
    </footer>
  );
}
