// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

// Layout wrapper cho Outlet
function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">  {/* Full height flex */}
      <Header />
      <main className="flex-grow-1">  {/* Grow để push footer xuống */}
        <Outlet />  {/* Render page content */}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />  {/* Home */}
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}