import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Gift, Image as ImageIcon, Mail, MessageCircle, Music, Sparkles } from 'lucide-react';
import { themes } from '../lib/themes.js';
import ThemePicker from '../components/ThemePicker.jsx';
import { Steps } from './How.jsx';

const features = [
  { icon: Mail, title: 'Heartfelt letters', text: 'Write a personal letter, or start from a gentle template.' },
  { icon: ImageIcon, title: 'Photo memories', text: 'Upload photos with captions and dates in a polaroid gallery.' },
  { icon: Clock, title: 'A shared timeline', text: 'Walk through your story together, one moment at a time.' },
  { icon: Sparkles, title: 'Tap-to-reveal cards', text: 'Hide compliments, reasons and inside jokes behind flip cards.' },
  { icon: MessageCircle, title: 'A surprise quiz', text: 'Finish with a playful question and a final message.' },
  { icon: Music, title: 'Background music', text: 'Add a song so the gift feels like a little ceremony.' },
];

export default function Home() {
  return (
    <main id="main" className="page">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Digital gifts made with heart</p>
            <h1>Make someone feel <em>truly special</em> 💝</h1>
            <p className="hero-lead">
              Create a personalized digital gift filled with memories, heartfelt words, photos, and surprises.
            </p>
            <div className="hero-actions">
              <Link className="btn btn--lg" to="/create">Create your gift <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link className="btn btn--lg btn--ghost" to="/how-it-works">How it works</Link>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-gift"><span className="gift-bow">✦</span><span className="gift-ribbon" /><span className="gift-lid" /><span className="gift-box" /></div>
            <span className="hero-spark spark-one">✧</span><span className="hero-spark spark-two">✦</span><span className="hero-heart">♡</span>
            <div className="float-card fc-1"><Mail size={22} /><b>A heartfelt letter</b><span>Words that stay with them</span></div>
            <div className="float-card fc-2"><ImageIcon size={22} /><b>Photo memories</b><span>Captions and dates</span></div>
            <div className="float-card fc-3"><Gift size={22} /><b>A surprise reveal</b><span>Tap to open</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">THE ART OF MAKING SOMEONE SMILE</span>
            <h2>Everything for a gift they’ll keep</h2>
            <p>Mix and match the pieces that tell your story.</p>
          </div>
          <div className="features">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="card feature">
                <span className="chip-ico"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--band" id="occasions">
        <div className="container">
          <div className="section-head">
            <h2>Pick an occasion</h2>
            <p>Each occasion has its own colours, fonts and falling confetti.</p>
          </div>
          <div className="occasions">
            {Object.entries(themes).map(([k, t]) => (
              <Link
                key={k}
                to={`/create?theme=${k}`}
                className="occ-card"
                style={{ background: t.bg, color: t.ink, fontFamily: t.font }}
              >
                <span className="occ-emoji" aria-hidden="true">{t.emoji}</span>
                <h3>{t.name}</h3>
                <small>{t.sample}</small>
                <span className="occ-go">Use this theme <ArrowRight size={14} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Simple from start to finish</h2>
          </div>
          <Steps />
        </div>
      </section>

      <section className="section section--band" id="appearance">
        <div className="container">
          <div className="section-head">
            <h2>Make the site yours</h2>
            <p>Choose a look for the website. It only changes how this site appears, never the design of a gift.</p>
          </div>
          <ThemePicker />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta">
            <h2>Ready to surprise someone?</h2>
            <p>It takes a few minutes, and the recipient needs no account.</p>
            <Link className="btn btn--lg btn--invert" to="/create">Create your gift</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
