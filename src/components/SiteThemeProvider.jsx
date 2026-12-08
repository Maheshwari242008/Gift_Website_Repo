import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  SITE_THEME_KEY,
  applySiteTheme,
  isSiteTheme,
  readStoredSiteTheme,
  storeSiteTheme,
} from '../lib/siteThemes.js';

const SiteThemeContext = createContext(null);

export function SiteThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readStoredSiteTheme);

  // Apply instantly whenever the theme changes (index.html already applied the
  // saved theme before first paint, so there is no flash on refresh).
  useEffect(() => {
    applySiteTheme(theme);
  }, [theme]);

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === SITE_THEME_KEY && isSiteTheme(e.newValue)) setThemeState(e.newValue);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = useCallback((id) => {
    if (!isSiteTheme(id)) return;
    setThemeState(id);
    storeSiteTheme(id);
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <SiteThemeContext.Provider value={value}>{children}</SiteThemeContext.Provider>;
}

export function useSiteTheme() {
  const ctx = useContext(SiteThemeContext);
  if (!ctx) throw new Error('useSiteTheme must be used inside <SiteThemeProvider>');
  return ctx;
}
