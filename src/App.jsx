import { Routes, Route } from 'react-router-dom';
import { SiteThemeProvider } from './components/SiteThemeProvider.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import Create from './pages/Create.jsx';
import Gift from './pages/Gift.jsx';
import How from './pages/How.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <SiteThemeProvider>
      <div className="app">
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/gift/:id" element={<Gift />} />
          <Route path="/how-it-works" element={<How />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </SiteThemeProvider>
  );
}
