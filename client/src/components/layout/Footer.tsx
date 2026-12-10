import { site } from '../../content/site';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner mono">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Built with MongoDB · Express · React · Node</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
