import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/navigation';
import { profileConfig } from '../data/profile';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="BIM Modeller Portfolio Home">
          <span className="navbar__mark" aria-hidden="true">
            BIM
          </span>
          <span className="navbar__title">
            <strong>{profileConfig.professionalTitle}</strong>
            <span>{profileConfig.disciplineLine}</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `navbar__link${isActive ? ' navbar__link--active' : ''}`
                  }
                >
                  <span className="navbar__sheet" aria-hidden="true">
                    {item.sheetNumber}
                  </span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="navbar__menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        className={`mobile-drawer${menuOpen ? ' mobile-drawer--open' : ''}`}
      >
        <ul className="mobile-drawer__list">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `mobile-drawer__link${isActive ? ' mobile-drawer__link--active' : ''}`
                }
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                <span className="navbar__sheet">{item.sheetNumber}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
