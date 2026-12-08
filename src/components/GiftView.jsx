import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { themes } from '../lib/themes.js';

// NOTE: gifts are styled ONLY by their saved occasion theme (src/lib/themes.js),
// passed in through the --bg/--ink/--ac/--card variables below. The website
// appearance theme never reaches this component.

const reduce = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Picks white or dark text for the best contrast on a gift's accent colour.
function readableOn(hex) {
  const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex || '');
  if (!m) return '#fff';
  let h = m[1];
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? '#1f1720' : '#fff';
}

function Fx({ set, n = 24 }) {
  if (reduce()) return null;
  return (
    <div className="fx" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} style={{ left: ((i * 37) % 100) + '%', animationDelay: (i % 8) * 0.4 + 's', animationDuration: 6 + (i % 5) + 's' }}>
          {set[i % set.length]}
        </span>
      ))}
    </div>
  );
}

export default function GiftView({ id = 'preview', theme, data: d }) {
  const t = themes[theme] || themes.romantic;
  const key = 'opened-' + id;
  const [stage, setStage] = useState(() => (sessionStorage.getItem(key) ? 'open' : 'closed'));
  const [c, setC] = useState(3);

  const go = () => setStage(d.opening.countdown && !reduce() ? 'count' : 'popup');

  useEffect(() => {
    if (stage !== 'count') return undefined;
    if (c === 0) {
      setStage('popup');
      return undefined;
    }
    const x = setTimeout(() => setC(c - 1), 900);
    return () => clearTimeout(x);
  }, [stage, c]);

  const reveal = () => {
    sessionStorage.setItem(key, 1);
    setStage('open');
  };
  const replay = () => {
    sessionStorage.removeItem(key);
    setC(3);
    setStage('closed');
    scrollTo(0, 0);
  };

  const name = d.recipient || 'Friend';
  const msg = (d.opening.message || '').replace('{name}', name);
  const style = { '--bg': t.bg, '--ink': t.ink, '--ac': t.accent, '--on-ac': readableOn(t.accent), '--card': t.card, fontFamily: t.font };

  if (stage !== 'open') {
    return (
      <div className="gift open-screen" style={style}>
        <Fx set={t.fx} />
        {stage === 'closed' && (
          <div className="open-card">
            <div className="box" aria-hidden="true">🎁</div>
            <button type="button" className="btn btn--lg" onClick={go}>Tap to Open Your Surprise 💝</button>
            <br />
            <button type="button" className="link" onClick={reveal}>Skip animation</button>
          </div>
        )}
        {stage === 'count' && <div className="count" key={c} role="status">{c || ''}</div>}
        {stage === 'popup' && (
          <>
            {d.opening.celebration && <Fx set={['🎊', '🎈', '✨', '💖', '🎉']} n={40} />}
            <div className="popup" role="dialog" aria-label="Your surprise">
              <h2>{msg}</h2>
              <button type="button" className="btn" onClick={reveal}>Reveal My Gift</button>
            </div>
          </>
        )}
      </div>
    );
  }
  return (
    <div className="gift" style={style}>
      <Fx set={t.fx} n={14} />
      <Body d={d} t={t} name={name} replay={replay} />
    </div>
  );
}

function Body({ d, t, name, replay }) {
  const [lb, setLb] = useState(null);
  const [flip, setFlip] = useState({});
  const [res, setRes] = useState(null);
  const [play, setPlay] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const a = useRef();
  const closeBtn = useRef();
  const q = d.quiz || {};
  const choices = (q.choices || []).filter(Boolean);

  const toggle = async () => {
    try {
      if (play) {
        a.current.pause();
        setPlay(false);
      } else {
        await a.current.play();
        setPlay(true);
      }
    } catch {
      alert('Music is unavailable.');
    }
  };

  // A saved date is part of the gift JSON, so older gifts remain compatible.
  useEffect(() => {
    if (!d.specialDate) { setCountdown(null); return undefined; }
    const target = new Date(d.specialDate).getTime();
    if (!Number.isFinite(target)) { setCountdown(null); return undefined; }
    const update = () => setCountdown(Math.max(0, target - Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [d.specialDate]);

  // Lightbox: close on Escape and move focus to the close button.
  useEffect(() => {
    if (!lb) return undefined;
    closeBtn.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setLb(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lb]);

  return (
    <main className="gift-body">
      <header className="center gift-head">
        <h1>{d.title || `${t.heading}, ${name} ${t.emoji}`}</h1>
        <p className="lead">{d.greeting}</p>
        {d.sender && <small>— from {d.sender}</small>}
      </header>

      {countdown !== null && (
        <section className="gift-countdown center" aria-live="off">
          <span className="letter-kicker">A date worth looking forward to</span>
          <h2>{d.specialDateLabel || 'Our special day'}</h2>

          <p className="gift-countdown-date">
            {new Date(d.specialDate).toLocaleString(undefined, {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
            })}
          </p>

                    {countdown === 0 ? <p className="countdown-now">The day is here! ✨</p> : (
            <div className="countdown-units">
              {[['Days', Math.floor(countdown / 86400000)], ['Hours', Math.floor(countdown / 3600000) % 24], ['Minutes', Math.floor(countdown / 60000) % 60], ['Seconds', Math.floor(countdown / 1000) % 60]].map(([label, value]) => (
                <div key={label}><strong>{String(value).padStart(2, '0')}</strong><small>{label}</small></div>
              ))}
            </div>
          )}
        </section>
      )}

      {d.photos?.length > 0 && (
        <section>
          <h2>Our Memories</h2>
          <p className="section-note">Little moments, kept close forever</p>
          <div className="gal">
            {d.photos.map((p, i) => (
              <figure key={i} className="polaroid" style={{ '--r': (i % 2 ? 1 : -1) * (1 + (i % 3)) + 'deg' }}>
                <button type="button" className="polaroid-btn" onClick={() => setLb(p)} aria-label={`Enlarge photo${p.caption ? ': ' + p.caption : ''}`}>
                  <img loading="lazy" src={p.url} alt={p.caption || 'memory'} onError={(e) => (e.target.style.display = 'none')} />
                </button>
                <figcaption>{p.caption}<small>{p.date}</small></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {d.timeline?.length > 0 && (
        <section>
          <h2>Our Story, So Far</h2>
          <p className="section-note">Every milestone brought us here</p>
          <ol className="tl">
            {d.timeline.map((e, i) => (
              <li key={i}><span className="dot" /><b>{e.title}</b> <small>{e.date}</small><p>{e.text}</p></li>
            ))}
          </ol>
        </section>
      )}

      {d.letter && (
        <section className={'letter-experience' + (letterOpen ? ' is-open' : '')}>
          <div className="letter-envelope" aria-hidden="true"><span>💌</span></div>
          {!letterOpen ? (
            <button type="button" className="letter-invite" onClick={() => setLetterOpen(true)}>
              <span className="letter-kicker">A little note, just for you</span>
              <strong>You've got a letter</strong>
              <span>Tap to open your envelope <b>↗</b></span>
            </button>
          ) : (
            <article className="paper letter-paper">
              <span className="letter-kicker">Written from the heart</span>
              <h2>A Letter for You</h2>
              <p className="letter">{d.letter}</p>
            </article>
          )}
        </section>
      )}

      {d.cards?.length > 0 && (
        <section>
          <h2>Little Things I Adore</h2>
          <p className="section-note">Tap each card to uncover a little truth</p>
          <div className="reveal-grid">
            {d.cards.map((c, i) => (
              <button key={i} type="button" className={'flip' + (flip[i] ? ' on' : '')} aria-pressed={!!flip[i]} onClick={() => setFlip({ ...flip, [i]: !flip[i] })}>
                <span className="flip-face flip-front">💖 Tap to Reveal</span>
                <span className="flip-face flip-back">{c}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {q.q && choices.length > 0 && (
        <section className="center quiz">
          <h2>One Last Surprise</h2>
          <p>{q.q}</p>
          {q.choices.map((c, i) => c && (
            <button key={i} type="button" className="quiz-choice" onClick={() => setRes(i === +q.answer ? 'ok' : 'no')}>{c}</button>
          ))}
          {res === 'no' && <p role="alert">{q.hint || 'Try again! 😉'}</p>}
          {res === 'ok' && <div className="pop" role="status"><h3>🎉 Correct!</h3><p>{q.final}</p></div>}
        </section>
      )}

      <section className="center closing">
        <h2>{d.closing || 'With all my love 💗'}</h2>
        <button type="button" className="btn" onClick={replay}>Replay opening 🔁</button>
        <br />
        <Link className="link" to="/create">Create your own gift</Link>
      </section>

      {d.music && (
        <>
          <audio ref={a} src={d.music} loop onError={() => setPlay(false)} />
          <button type="button" className="btn btn--sm music" onClick={toggle} aria-label="Toggle music">♫ {play ? 'Pause' : 'Play'} Music</button>
        </>
      )}

      {lb && (
        <div className="lb" onClick={() => setLb(null)} role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button ref={closeBtn} type="button" className="lb-close" aria-label="Close photo" onClick={() => setLb(null)}><X size={22} aria-hidden="true" /></button>
          <button type="button" className="lb-nav lb-prev" aria-label="Previous photo" disabled={d.photos.length < 2} onClick={(e) => { e.stopPropagation(); setLb(d.photos[(d.photos.indexOf(lb) - 1 + d.photos.length) % d.photos.length]); }}>‹</button>
          <figure className="lb-fig">
            <img src={lb.url} alt={lb.caption || ''} />
            {lb.caption && <figcaption>{lb.caption}</figcaption>}
            <small>{d.photos.indexOf(lb) + 1} / {d.photos.length}</small>
          </figure>
          <button type="button" className="lb-nav lb-next" aria-label="Next photo" disabled={d.photos.length < 2} onClick={(e) => { e.stopPropagation(); setLb(d.photos[(d.photos.indexOf(lb) + 1) % d.photos.length]); }}>›</button>
        </div>
      )}
    </main>
  );
}
