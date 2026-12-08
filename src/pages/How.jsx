import { Link } from 'react-router-dom';

export const steps = [
  { title: 'Pick a theme', text: 'Choose the occasion that fits: birthday, friendship, love, family and more.' },
  { title: 'Make it personal', text: 'Add names, a letter, photos, memories, reveal cards and a quiz.' },
  { title: 'Generate your link', text: 'Press “Generate My Gift Link 💝” and your gift is saved instantly.' },
  { title: 'Share the surprise', text: 'Copy the link or share it on WhatsApp. No account needed for the recipient.' },
];

export function Steps() {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title} className="card">
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function How() {
  return (
    <main id="main" className="page section">
      <div className="container">
        <header className="page-head">
          <h1>How it works</h1>
          <p>Four simple steps from idea to a gift they will never forget.</p>
        </header>
        <Steps />
        <p className="page-cta">
          <Link className="btn btn--lg" to="/create">Start creating</Link>
        </p>
      </div>
    </main>
  );
}
