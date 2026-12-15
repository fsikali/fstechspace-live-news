import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-brand">
        <Link href="/" className="brand-name">
          FSTechSpace TV
        </Link>

        <p className="edition-date">
          Thursday, December 10, 2026 · Daily Edition
        </p>
      </div>

      <nav className="main-nav">
        <a href="#featured">Featured</a>
        <a href="#latest">Latest</a>
        <a href="#briefing">Briefing</a>
      </nav>

      <a href="#subscribe" className="subscribe-button">
        Subscribe
      </a>
    </header>
  );
}
