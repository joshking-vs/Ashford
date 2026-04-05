// src/components/Footer.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faLinkedinIn, faXTwitter, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { motion } from 'framer-motion';

// Replace with your actual Logo component or SVG
import Logo from './Logo'; 

const Footer = () => {
  const ashfordBlue = '#38405F';
  const ashfordRed = '#7C0B2B';

  const footerSections = [
    {
      title: "EXPLORE",
      links: [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Training", path: "/training" },
        { name: "Careers", path: "/careers" }
      ]
    },
    {
      title: "ABOUT US",
      links: [
        { name: "Our Mission", path: "/about" },
        { name: "Supported Living", path: "/supported-living" },
        { name: "Home Care", path: "/home-care" },
        { name: "Compliance (CQC)", path: "/compliance" }
      ]
    },
    {
      title: "GET INVOLVED",
      links: [
        { name: "Job Openings", path: "/jobs" },
        { name: "Application Form", path: "/download" },
        { name: "Partner With Us", path: "/partner" }
      ]
    }
  ];

  const socialLinks = [
    { icon: faLinkedinIn, path: "#" },
    { icon: faFacebook, path: "#" },
    { icon: faXTwitter, path: "#" },
    { icon: faInstagram, path: "#" },
    { icon: faWhatsapp, path: "#" }
  ];

  return (
    <footer className="w-100 bg-white shadow-lg mt-5 py-5" style={{ borderTop: `8px solid ${ashfordBlue}`, borderRadius: '60px 60px 0 0', position: 'relative', zIndex: 10 }}>
      <Container className="py-4">
        <Row className="mb-5 g-5">
          {/* Column 1: Logo and Slogan */}
          <Col md={12} lg={4} className="mb-4 mb-lg-0 pe-lg-5">
            <div className="mb-4 text-start">
              <Logo height={45} /> {/* Ensure your logo uses the deep blue color */}
            </div>
            <p className="text-muted small leading-relaxed" style={{ maxWidth: '350px' }}>
              Provides tailored support and accommodation within Ashford for individuals with complex needs, empowering independent living with dignity.
            </p>
          </Col>

          {/* Columns 2, 3, 4: Link Sections */}
          {footerSections.map((section, index) => (
            <Col key={index} xs={12} sm={4} lg={2} className="text-start">
              <h6 className="fw-bold mb-4" style={{ color: ashfordRed, letterSpacing: '1px' }}>
                {section.title}
              </h6>
              <ul className="list-unstyled">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx} className="mb-3">
                    <motion.a
                      href={link.path}
                      className="text-decoration-none small"
                      style={{ color: ashfordBlue, opacity: 0.8 }}
                      whileHover={{ opacity: 1, x: 5, color: ashfordRed }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>

        <hr className="my-5" style={{ borderColor: 'rgba(56,64,95,0.1)' }} />

        {/* Bottom Bar: Copyright and Social Icons */}
        <Row className="align-items-center gy-4 text-center text-md-start">
          <Col md={8}>
            <div className="d-flex flex-column lh-1" style={{ color: ashfordBlue, opacity: 0.7 }}>
              <span className="small fw-bold">© Ashford Personnel and Solutions 2026.</span>
              <span className="text-xs mt-2" style={{fontSize: '0.7rem'}}>
                First Floor, 47-49 Whitfeld Road, Ashford, Kent, TN23 7TS | 01233 877 400
              </span>
            </div>
          </Col>

          <Col md={4} className="text-md-end">
            <div className="d-flex gap-4 justify-content-center justify-content-md-end">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.path}
                  className="p-0 text-decoration-none"
                  style={{ color: ashfordBlue }}
                  whileHover={{ scale: 1.2, color: ashfordRed }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <FontAwesomeIcon icon={social.icon} size="lg" />
                </motion.a>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;