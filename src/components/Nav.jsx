import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Gift, Menu, X } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher.jsx';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const links = useRef(null);
  const toggle = useRef(null);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onDown = (e) => {
      if (!links.current?.contains(e.target) && !toggle.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <Gift size={18} />
          </span>
          <span>Digital Gifts</span>
        </Link>

        <nav ref={links} id="primary-nav" className={'nav-links' + (open ? ' is-open' : '')} aria-label="Primary">
          <NavLink to="/how-it-works">How it works</NavLink>
          <Link className="btn btn--sm" to="/create">
            Create a gift
          </Link>
        </nav>

        <div className="nav-tools">
          <ThemeSwitcher />
          <button
            ref={toggle}
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
