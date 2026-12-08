import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowDown, ArrowLeft, ArrowUp, Check, Copy, Eye, Heart, MessageCircle, Plus, Share2, Trash2, Upload,
} from 'lucide-react';
import { sb, configured } from '../lib/supabase.js';
import { upload } from '../lib/upload.js';
import { themes, blank } from '../lib/themes.js';
import GiftView from '../components/GiftView.jsx';
import useImmersive from '../hooks/useImmersive.js';

const mv = (a, i, j) => {
  const b = [...a];
  if (j < 0 || j >= b.length) return b;
  [b[i], b[j]] = [b[j], b[i]];
  return b;
};

// A numbered card that groups one part of the form.
function Step({ n, title, hint, children }) {
  return (
    <section className="card step" aria-labelledby={`step-${n}`}>
      <header className="step-head">
        <span className="step-n" aria-hidden="true">{n}</span>
        <div>
          <h2 id={`step-${n}`}>{title}</h2>
          {hint && <p className="hint">{hint}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}

// Reorderable list of rows (photos, timeline, reveal cards).
function List({ items, set, add, addLabel, render, mediaRow = false }) {
  return (
    <div className="list">
      {items.map((x, i) => (
        <div className="item" key={i}>
          <div className={'item-fields' + (mediaRow ? ' item-fields--media' : '')}>
            {render(x, (v) => set(items.map((y, k) => (k === i ? v : y))))}
          </div>
          <div className="item-actions" role="group" aria-label={`Item ${i + 1} actions`}>
            <button type="button" className="icon-btn icon-btn--sm" disabled={i === 0} onClick={() => set(mv(items, i, i - 1))} aria-label="Move up"><ArrowUp size={16} aria-hidden="true" /></button>
            <button type="button" className="icon-btn icon-btn--sm" disabled={i === items.length - 1} onClick={() => set(mv(items, i, i + 1))} aria-label="Move down"><ArrowDown size={16} aria-hidden="true" /></button>
            <button type="button" className="icon-btn icon-btn--sm icon-btn--danger" onClick={() => set(items.filter((_, k) => k !== i))} aria-label="Remove"><Trash2 size={16} aria-hidden="true" /></button>
          </div>
        </div>
      ))}
      <button type="button" className="btn btn--secondary btn--sm" onClick={() => set([...items, add])}>
        <Plus size={16} aria-hidden="true" /> {addLabel}
      </button>
    </div>
  );
}

export default function Create() {
  const [sp] = useSearchParams();
  const init = useMemo(() => blank(themes[sp.get('theme')] ? sp.get('theme') : 'romantic'), []);
  const [theme, setTheme] = useState(init.theme);
  const [d, setD] = useState(init.data);
  const [busy, setBusy] = useState(''); // '' | 'upload' | 'save'
  const [err, setErr] = useState('');
  const [link, setLink] = useState('');
  const [prev, setPrev] = useState(false);
  const [copied, setCopied] = useState(false);
  useImmersive(prev); // preview shows the gift full-screen

  const p = (k, v) => setD((o) => ({ ...o, [k]: v }));
  const text = (k) => (
    <input className="input" value={d[k]} onChange={(e) => p(k, e.target.value)} />
  );

  const up = async (files, kind) => {
    setErr('');
    try {
      setBusy('upload');
      const urls = [];
      for (const f of files) {
        const url = await upload(f, kind);
        urls.push(url);
        // add each photo as soon as it finishes so a later failure doesn't lose earlier ones
        if (kind === 'image') setD((o) => ({ ...o, photos: [...o.photos, { url, caption: '', date: '' }] }));
      }
      if (kind !== 'image') p('music', urls[0]);
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy('');
    }
  };

  const gen = async () => {
    if (busy) return;
    setErr('');
    if (!d.recipient.trim() || !d.sender.trim()) return setErr('Recipient and sender names are required.');
    if (!configured) return setErr('Supabase is not configured. See README.');
    setBusy('save');
    const { data, error } = await sb.rpc('create_gift', { p_theme: theme, p_data: d });
    setBusy('');
    if (error) return setErr('Could not save your gift: ' + error.message + '. Please retry.');
    localStorage.setItem('edit-' + data.id, data.edit_token);
    setLink(`${location.origin}/gift/${data.id}`);
  };

  const msg = `I made something special for you! 💝 Open your surprise here: ${link}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      prompt('Copy this link:', link);
    }
  };

  /* ---------- Result screen ---------- */
  if (link) {
    return (
      <main id="main" className="page section">
        <div className="container narrow">
          <div className="card result">
            <span className="result-ico" aria-hidden="true"><Heart size={32} /></span>
            <h1>Your gift is ready!</h1>
            <p className="hint">Share this link with someone special.</p>
            <div className="copy-row">
              <input className="input" readOnly value={link} aria-label="Gift link" onFocus={(e) => e.target.select()} />
              <button type="button" className="btn" onClick={copy}>
                {copied ? <><Check size={18} aria-hidden="true" /> Copied</> : <><Copy size={18} aria-hidden="true" /> Copy Link</>}
              </button>
            </div>
            <div className="share-grid">
              <a className="btn btn--secondary" target="_blank" rel="noreferrer" href={'https://wa.me/?text=' + encodeURIComponent(msg)}>
                <MessageCircle size={18} aria-hidden="true" /> Share on WhatsApp
              </a>
              {navigator.share && (
                <button type="button" className="btn btn--secondary" onClick={() => navigator.share({ text: msg, url: link }).catch(() => {})}>
                  <Share2 size={18} aria-hidden="true" /> Share…
                </button>
              )}
              <Link className="btn btn--secondary" to={new URL(link).pathname}><Eye size={18} aria-hidden="true" /> Preview Gift</Link>
            </div>
            <p className="hint">Opening WhatsApp only prepares the message; you still need to press send.</p>
            {/* plain link on purpose: a full reload gives a fresh, empty form */}
            <a className="btn btn--ghost" href="/create">Create Another Gift</a>
          </div>
        </div>
      </main>
    );
  }

  /* ---------- Preview ---------- */
  if (prev) {
    return (
      <>
        <button type="button" className="btn btn--sm preview-back" onClick={() => setPrev(false)}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to editing
        </button>
        <GiftView id="preview-tmp" theme={theme} data={d} />
      </>
    );
  }

  /* ---------- Editor ---------- */
  const o = d.opening;
  const qz = d.quiz;
  const uploading = busy === 'upload';

  return (
    <main id="main" className="page create">
      <div className="container narrow">
        <header className="page-head create-heading">
          <span className="eyebrow">YOUR STORY, BEAUTIFULLY WRAPPED</span>
          <h1>Create a little <em>magic</em></h1>
          <p>Build a one-of-a-kind surprise, one lovely detail at a time.</p>
        </header>
        <nav className="create-progress" aria-label="Gift creation sections">
          {['Style','Details','Letter','Photos','Timeline','Cards','Quiz','Finish'].map((label, i) => (
            <a href={`#step-${i + 1}`} key={label}><span>{i + 1}</span><small>{label}</small></a>
          ))}
        </nav>

        <Step n={1} title="Choose an occasion" hint="This sets the colours, fonts and effects of the gift.">
          <div className="occ-grid">
            {Object.entries(themes).map(([k, t]) => (
              <button key={k} type="button" className={'occ' + (k === theme ? ' is-on' : '')} aria-pressed={k === theme} onClick={() => setTheme(k)}>
                <span className="occ-top" style={{ background: t.bg }} aria-hidden="true">{t.emoji}</span>
                <span className="occ-name">{t.name}</span>
                {k === theme && <span className="tp-check" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>}
              </button>
            ))}
          </div>
        </Step>

        <Step n={2} title="Details">
          <div className="form-grid">
            <label className="field"><span className="field-label">Recipient name*</span>{text('recipient')}</label>
            <label className="field"><span className="field-label">Your name*</span>{text('sender')}</label>
            <label className="field"><span className="field-label">Occasion</span>{text('occasion')}</label>
            <label className="field"><span className="field-label">Gift title (optional)</span>{text('title')}</label>
            <label className="field span-2"><span className="field-label">Greeting</span>
              <textarea className="input" rows="2" value={d.greeting} onChange={(e) => p('greeting', e.target.value)} />
            </label>
          </div>
        </Step>

        <Step n={3} title="Letter" hint="Write from the heart, or start from a template.">
          <textarea className="input" rows="8" aria-label="Letter" value={d.letter} onChange={(e) => p('letter', e.target.value)} placeholder="Write from the heart…" />
          <button type="button" className="btn btn--secondary btn--sm mt" onClick={() => p('letter', `Dear ${d.recipient || '___'},\n\n${themes[theme].sample}\n\nWith love,\n${d.sender || '___'}`)}>
            Use a template
          </button>
        </Step>

        <Step n={4} title="Photos" hint="JPG, PNG, WebP or GIF, up to 8 MB each.">
          <label className={'drop' + (busy ? ' is-disabled' : '')}>
            <input type="file" accept="image/*" multiple disabled={!!busy} onChange={(e) => { const files = [...e.target.files]; e.target.value = ''; up(files, 'image'); }} />
            <Upload size={26} aria-hidden="true" />
            <b>{uploading ? 'Uploading…' : 'Add photos'}</b>
            <small>Tap to choose from your device</small>
          </label>
          <List
            items={d.photos} set={(v) => p('photos', v)} add={{ url: '', caption: '', date: '' }} addLabel="Add photo row" mediaRow
            render={(x, s) => (
              <>
                {x.url ? <img className="th" src={x.url} alt="" /> : <span className="th th--empty" aria-hidden="true" />}
                <div className="fields fields--2">
                  <input className="input" aria-label="Photo caption" placeholder="Caption" value={x.caption} onChange={(e) => s({ ...x, caption: e.target.value })} />
                  <input className="input" aria-label="Photo date" placeholder="Date" value={x.date} onChange={(e) => s({ ...x, date: e.target.value })} />
                </div>
              </>
            )}
          />
        </Step>

        <Step n={5} title="Timeline" hint="Key moments in your story together.">
          <List
            items={d.timeline} set={(v) => p('timeline', v)} add={{ title: '', date: '', text: '' }} addLabel="Add moment"
            render={(x, s) => (
              <div className="fields fields--2">
                <input className="input" aria-label="Moment title" placeholder="Title" value={x.title} onChange={(e) => s({ ...x, title: e.target.value })} />
                <input className="input" aria-label="Moment date" placeholder="Date" value={x.date} onChange={(e) => s({ ...x, date: e.target.value })} />
                <input className="input full" aria-label="Moment description" placeholder="Description" value={x.text} onChange={(e) => s({ ...x, text: e.target.value })} />
              </div>
            )}
          />
        </Step>

        <Step n={6} title="Tap-to-reveal cards" hint="Reasons, compliments, inside jokes.">
          <List
            items={d.cards} set={(v) => p('cards', v)} add="" addLabel="Add card"
            render={(x, s) => <input className="input" aria-label="Card text" placeholder="A reason, compliment, inside joke…" value={x} onChange={(e) => s(e.target.value)} />}
          />
        </Step>

        <Step n={7} title="Final quiz" hint="Select the circle next to the correct answer.">
          <label className="field"><span className="field-label">Question</span>
            <input className="input" value={qz.q} onChange={(e) => p('quiz', { ...qz, q: e.target.value })} />
          </label>
          {qz.choices.map((c, i) => (
            <div className="choice" key={i}>
              <input type="radio" name="ans" checked={+qz.answer === i} onChange={() => p('quiz', { ...qz, answer: i })} aria-label={`Choice ${i + 1} is the correct answer`} />
              <input className="input" aria-label={`Choice ${i + 1}`} placeholder={'Choice ' + (i + 1)} value={c} onChange={(e) => p('quiz', { ...qz, choices: qz.choices.map((x, k) => (k === i ? e.target.value : x)) })} />
            </div>
          ))}
          <div className="form-grid mt">
            <label className="field"><span className="field-label">Hint for wrong answers</span>
              <input className="input" value={qz.hint} onChange={(e) => p('quiz', { ...qz, hint: e.target.value })} />
            </label>
            <label className="field"><span className="field-label">Final message</span>
              <textarea className="input" rows="2" value={qz.final} onChange={(e) => p('quiz', { ...qz, final: e.target.value })} />
            </label>
          </div>
        </Step>

        <Step n={8} title="Opening, music and closing">
          <label className="field"><span className="field-label">Opening popup ({'{name}'} = recipient)</span>
            <input className="input" value={o.message} onChange={(e) => p('opening', { ...o, message: e.target.value })} />
          </label>
          <div className="checks">
            <label className="check"><input type="checkbox" checked={o.countdown} onChange={(e) => p('opening', { ...o, countdown: e.target.checked })} /> Countdown</label>
            <label className="check"><input type="checkbox" checked={o.celebration} onChange={(e) => p('opening', { ...o, celebration: e.target.checked })} /> Celebration</label>
          </div>
          <label className="field"><span className="field-label">Music (optional, up to 15 MB)</span>
            <input className="input input--file" type="file" accept="audio/*" disabled={!!busy} onChange={(e) => { const f = e.target.files[0]; e.target.value = ''; if (f) up([f], 'audio'); }} />
          </label>
          {d.music && <p className="ok"><Check size={16} aria-hidden="true" /> Music uploaded</p>}
          <div className="form-grid">
            <label className="field"><span className="field-label">Special date (optional)</span>
              <input className="input" type="datetime-local" value={d.specialDate || ''} onChange={(e) => p('specialDate', e.target.value)} />
            </label>
            <label className="field"><span className="field-label">Countdown title</span>
              <input className="input" value={d.specialDateLabel || ''} onChange={(e) => p('specialDateLabel', e.target.value)} placeholder="Our special day" />
            </label>
          </div>
          <label className="field"><span className="field-label">Closing message</span>
            <input className="input" value={d.closing} onChange={(e) => p('closing', e.target.value)} />
          </label>
        </Step>

        {err && <p className="alert alert--error" role="alert">{err}</p>}
      </div>

      <div className="bar">
        <div className="container narrow bar-inner">
          <button type="button" className="btn btn--secondary btn--preview" aria-label="Preview gift" onClick={() => setPrev(true)}><Eye size={18} aria-hidden="true" /> <span className="btn-label">Preview</span></button>
          <button type="button" className="btn btn--grow" disabled={!!busy} onClick={gen}>
            {busy === 'save' ? 'Working…' : uploading ? 'Uploading…' : 'Generate My Gift Link 💝'}
          </button>
        </div>
      </div>
    </main>
  );
}
