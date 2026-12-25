export default function Nav() {
  return (
    <nav className="nav" aria-label="Primary">
      <a className="nav-home" href="#top" aria-label="Back to top">
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="5" fill="currentColor" />
          <circle cx="16" cy="4" r="3" fill="var(--accent)" />
        </svg>
      </a>
      <a href="#work">Work</a>
      <a href="#stack">Stack</a>
      <a href="#experience">Experience</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}
