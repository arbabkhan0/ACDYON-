/**
 * App.jsx
 * Root component — Navbar, page routes, API status banner, Footer.
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar          from './components/Navbar.jsx';
import Footer          from './components/Footer.jsx';
import ApiStatusBanner from './components/ApiStatusBanner.jsx';
import HomePage        from './pages/HomePage.jsx';
import NotFoundPage    from './pages/NotFoundPage.jsx';

const App = () => (
  <BrowserRouter>
    {/* Dev-only API connectivity banner */}
    <ApiStatusBanner />
    <Navbar />

    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>

    <Footer />
  </BrowserRouter>
);

export default App;
