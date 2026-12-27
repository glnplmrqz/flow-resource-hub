import { useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef(null);
  const spacerRef = useRef(null);

  useLayoutEffect(() => {
    const navbar = navbarRef.current;
    const spacer = spacerRef.current;
    if (!navbar || !spacer) return;

    const updateHeight = () => {
      spacer.style.setProperty(
        '--fh-navbar-height',
        `${navbar.getBoundingClientRect().height}px`
      );
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(navbar);
    return () => observer.disconnect();
  }, []);

  const navItems = [
    { to: '/', label: 'Directory', end: true },
    { to: '/categories', label: 'Categories' },
    { to: '/about', label: 'About' },
  ];

  return (
    <>
    <header className="fh-navbar" ref={navbarRef}>
      <div className="container py-2">
        <div className="d-flex align-items-center justify-content-between gap-3 px-2">
          <Link
            to="/"
            className="fh-wordmark"
          >
            Flow Resource Hub
          </Link>

          <nav className="d-none d-md-flex align-items-center gap-1 ms-auto" aria-label="Main navigation">
            {navItems.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `fh-nav-link ${isActive ? 'active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="fh-icon-btn d-md-none"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            className="fh-mobile-nav d-md-none d-flex flex-column gap-1 pt-3 pb-2 mt-2 border-top"
            aria-label="Mobile navigation"
          >
            {navItems.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `fh-nav-link w-100 justify-content-center ${isActive ? 'active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
    <div className="fh-navbar-spacer" ref={spacerRef} aria-hidden="true" />
    </>
  );
}