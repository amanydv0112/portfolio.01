import { useScrolledPast } from '../../hooks/useScrolledPast';
import { site } from '../../content/site';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Nav() {
  const compact = useScrolledPast(60);
  return (
    <header className={`nav${compact ? ' is-compact' : ''}`}>
      <div className="nav__pill">
        <nav className="nav__inner" aria-label="Primary">
          <a href="#top" className="nav__mark" aria-label={`${site.name}, back to top`}>
            AY<span aria-hidden="true" />
          </a>
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="nav__actions">
            <ThemeToggle />
            <a className="btn btn--primary btn--small" href={site.resumeUrl} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
