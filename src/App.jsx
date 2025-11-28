import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Candidates from './pages/Candidates';
import Expertise from './pages/Expertise';
import Contact from './pages/Contact';
import SubmitCV from './pages/SubmitCV';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="expertise" element={<Expertise />} />
          <Route path="contact" element={<Contact />} />
          <Route path="contact/cv" element={<SubmitCV />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

