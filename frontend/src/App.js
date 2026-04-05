import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

// Import your page components
import Home from './pages/Home';
import About from './pages/About';
import Training from './pages/Training';
import Contact from './pages/Contact';
import Logo from './components/Logo';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      {/* 1. GLOBAL BACKGROUND - Placed here at the root, outside of all tags */}
      <div 
        className="position-fixed top-0 start-0 w-100 h-100" 
        style={{ 
          zIndex: 0, 
          backgroundSize: '25px 25px', 
          backgroundImage: 'radial-gradient(#38405F 1px, transparent 1px)',
          opacity: 0.3,
          pointerEvents: 'none'
        }}
      ></div>

      {/* 2. MAIN CONTENT WRAPPER - Ensure this sits on top of the background */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar expand="lg" sticky="top" className="bg-white shadow-sm py-3">
          <Container>
            <Navbar.Brand as={Link} to="/">
              <Logo height={35} />
            </Navbar.Brand> 
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/about">About Us</Nav.Link>
                <Nav.Link as={Link} to="/training">Training</Nav.Link>
                <Nav.Link as={Link} to="/contact" className="btn-ashford-red ms-lg-3 text-white px-4 rounded-pill">
                  Contact Us
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
              <Route path="/training" element={<PageWrapper><Training /></PageWrapper>} />
              <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

// A reusable wrapper for smooth page entry animations
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

export default App;