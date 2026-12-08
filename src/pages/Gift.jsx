import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { sb, configured } from '../lib/supabase.js';
import GiftView from '../components/GiftView.jsx';
import useImmersive from '../hooks/useImmersive.js';

export default function Gift() {
  const { id } = useParams();
  const [s, set] = useState({ loading: true });
  // Full-screen gift: hide the site nav and footer once the gift has loaded.
  useImmersive(!!s.gift);

  useEffect(() => {
    let live = true;
    set({ loading: true });
    (async () => {
      if (!configured) return live && set({ err: 'Supabase is not configured.' });
      try {
        const { data, error } = await sb.rpc('get_gift', { p_id: id });
        if (!live) return;
        if (error || !data) return set({ err: 'This gift could not be found.' });
        set({ gift: data });
      } catch {
        if (live) set({ err: 'This gift could not be found.' });
      }
    })();
    return () => {
      live = false;
    };
  }, [id]);

  if (s.loading) {
    return (
      <main id="main" className="page state" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Loading your surprise…</p>
      </main>
    );
  }
  if (s.err) {
    return (
      <main id="main" className="page state">
        <div className="container narrow">
          <p className="state-emoji" aria-hidden="true">😕</p>
          <h1>{s.err}</h1>
          <Link className="btn" to="/">Home</Link>
        </div>
      </main>
    );
  }
  return <GiftView id={id} theme={s.gift.theme_id} data={s.gift.data} />;
}
