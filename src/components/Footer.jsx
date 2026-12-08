import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="container foot-inner">
        <span>Made with 💝</span>
        <nav aria-label="Footer">
          <Link to="/how-it-works">How it works</Link>
          <Link to="/create">Create a gift</Link>
        </nav>
      </div>
    </footer>
  );
}
