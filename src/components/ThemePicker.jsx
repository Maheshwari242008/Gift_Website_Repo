import { Check } from 'lucide-react';
import { siteThemes } from '../lib/siteThemes.js';
import { useSiteTheme } from './SiteThemeProvider.jsx';

// Grid of website appearance themes with live colour previews.
// Each swatch carries data-site-theme so it reads that theme's CSS variables.
export default function ThemePicker({ compact = false }) {
  const { theme, setTheme } = useSiteTheme();
  return (
    <div className={'tp' + (compact ? ' tp--compact' : '')} role="group" aria-label="Website appearance theme">
      {siteThemes.map((t) => {
        const on = t.id === theme;
        return (
          <button
            key={t.id}
            type="button"
            className={'tp-opt' + (on ? ' is-on' : '')}
            aria-pressed={on}
            onClick={() => setTheme(t.id)}
          >
            <span className="tp-swatch" data-site-theme={t.id} aria-hidden="true">
              <i className="s1" />
              <i className="s2" />
              <i className="s3" />
            </span>
            <span className="tp-meta">
              <b>{t.name}</b>
              {!compact && <small>{t.tagline}</small>}
            </span>
            {on && (
              <span className="tp-check" aria-hidden="true">
                <Check size={14} strokeWidth={3} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
