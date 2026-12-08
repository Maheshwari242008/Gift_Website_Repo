import { useEffect } from 'react';

// Hides the site nav/footer (via CSS on [data-immersive]) so a gift can fill the screen.
export default function useImmersive(on = true) {
  useEffect(() => {
    if (!on) return undefined;
    const root = document.documentElement;
    root.setAttribute('data-immersive', '');
    return () => root.removeAttribute('data-immersive');
  }, [on]);
}
