import { useEffect, useRef, useState } from 'react';
import { Palette } from 'lucide-react';
import ThemePicker from './ThemePicker.jsx';

// Palette button in the nav that opens the theme picker popover.
export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const btn = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onDown = (e) => {
      if (!wrap.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <div className="ts" ref={wrap}>
      <button
        ref={btn}
        type="button"
        className="icon-btn"
        aria-expanded={open}
        aria-controls="theme-panel"
        aria-label="Change website theme"
        onClick={() => setOpen((o) => !o)}
      >
        <Palette size={20} aria-hidden="true" />
        <span className="ts-dot" aria-hidden="true" />
      </button>
      {open && (
        <div id="theme-panel" className="ts-panel" role="dialog" aria-label="Website theme">
          <p className="ts-title">Website theme</p>
          <ThemePicker compact />
          <p className="ts-note">Only changes how this site looks. Your gifts keep their own design.</p>
        </div>
      )}
    </div>
  );
}
