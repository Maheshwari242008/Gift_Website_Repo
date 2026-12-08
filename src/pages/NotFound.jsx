import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main id="main" className="page state">
      <div className="container narrow">
        <p className="state-emoji" aria-hidden="true">🫥</p>
        <h1>Page not found</h1>
        <p>We couldn’t find what you were looking for.</p>
        <Link className="btn" to="/">Go home</Link>
      </div>
    </main>
  );
}
