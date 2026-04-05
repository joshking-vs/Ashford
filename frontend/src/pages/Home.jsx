// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Heart, ShieldCheck, Users, Activity } from 'lucide-react';

const Home = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/content/')
      .then(res => setServices(res.data.filter(i => i.content_type === 'SERVICE')))
      .catch(err => console.log("Fetch failed, using static fallback"));
  }, []);

  const getIcon = (name) => {
    const icons = {
      "Home": <Heart size={32} />,
      "Heart": <Heart size={32} />,
      "Users": <Users size={32} />,
      "Activity": <Activity size={32} />
    };
    return icons[name] || <ShieldCheck size={32} />;
  };

  return (
    <div className="position-relative w-100" style={{ minHeight: '100vh' }}>
      
      {/* 1. GLOBAL BACKGROUND PATTERN (Spans entire page)
      <div 
        className="position-absolute top-0 start-0 w-100 h-100 opacity-10" 
        style={{ 
          zIndex: -1,
          backgroundSize: '25px 25px', 
          backgroundImage: 'radial-gradient(#38405F 1px, transparent 1px)',
          backgroundAttachment: 'fixed' // Keeps pattern steady while scrolling
        }}
      ></div> */}

      {/* 2. HERO SECTION (Using padding-top instead of margin) */}
      <section className="position-relative" style={{ paddingTop: '100px', paddingBottom: '120px' }}>
        <Container>
          <Row className="align-items-center min-vh-75 g-lg-5">
            {/* Left Content Column */}
            <Col lg={7} className="text-start ps-lg-5">
              <motion.div 
                initial={{ x: -20, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h1 className="display-4 fw-bold mb-4" style={{ color: '#38405F', lineHeight: 1.1, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  ASHFORD<br /> <span style={{ color: '#7C0B2B', fontWeight: 600, textTransform: 'none', letterSpacing: '0px' }}>PERSONNEL AND SOLUTIONS</span>
                </h1>
                
                <p className="lead text-muted mb-5" style={{ fontSize: '1.15rem', maxWidth: '550px', lineHeight: '1.6' }}>
                  Provides tailored support and accommodation in residential and supported living services within Ashford for individuals with learning disabilities, autism, and complex needs.
                </p>
                
                <div className="d-flex flex-wrap gap-3">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="btn-ashford-red px-5 py-3 border-0 shadow">
                      Read More <ArrowRight className="ms-2" size={18} />
                    </Button>
                  </motion.div>
                  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline-primary" className="rounded-pill px-5 py-3" style={{borderColor: '#38405F', color: '#38405F', borderWidth: '2px'}}>
                      Contact Us
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </Col>
            
            {/* Right Column (Logo Box) */}
            <Col lg={5} className="mt-5 mt-lg-0 position-relative">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {/* Decorative Red Shadow Offset */}
                <div className="position-absolute top-0 end-0 m-2 mt-3 p-3 w-100 h-100 rounded-5 opacity-20" style={{ backgroundColor: '#7C0B2B', transform: 'rotate(5deg)', zIndex: -1 }}></div>
                
                {/* The Logo Box */}
                <div 
                  className="rounded-5 shadow-lg border-8 border-white d-flex align-items-center justify-content-center bg-white"
                  style={{ height: '450px' }}
                >
                  <img src="/logo1.png" alt="Logo" style={{ width: '85%', height: 'auto', objectFit: 'contain' }} />
                </div>

                {/* Floating Badge */}
                <motion.div 
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="position-absolute top-0 start-0 mt-n4 ms-n2 p-3 bg-white rounded-4 shadow-lg border d-flex align-items-center"
                >
                  <Zap className="text-danger me-2" size={20} />
                  <span className="fw-bold small" style={{color: '#38405F'}}>Tailored Care Plans</span>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3. SERVICES GRID SECTION */}
      <section className="py-5" style={{ backgroundColor: 'transparent' }}> 
        <Container className="py-5">
          <div className="text-center mb-5">
            <h6 className="text-uppercase fw-bold mb-2" style={{ color: '#7C0B2B', letterSpacing: '2px' }}>Our Expertise</h6>
            <h2 className="display-5 fw-bold" style={{ color: '#38405F' }}>Specialized Care Services</h2>
            <div className="mx-auto mt-3" style={{ width: '60px', height: '4px', backgroundColor: '#7C0B2B', borderRadius: '2px' }}></div>
          </div>

          <Row className="g-4">
            {services.map((service, index) => (
              <Col md={6} lg={4} key={service.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-100 border-0 shadow-sm rounded-4 p-4 transition-hover bg-white">
                    <Card.Body className="p-0">
                      <div className="mb-4 p-3 rounded-4 d-inline-block shadow-sm" style={{ backgroundColor: '#F8F9FA', color: '#38405F' }}>
                        {getIcon(service.icon_name)}
                      </div>
                      <h4 className="fw-bold mb-3" style={{ color: '#38405F' }}>{service.title}</h4>
                      <p className="text-muted leading-relaxed mb-0">
                        {service.description}
                      </p>
                      <Button variant="link" className="p-0 mt-4 text-decoration-none fw-bold shadow-none" style={{ color: '#7C0B2B' }}>
                        Learn More <ArrowRight size={16} className="ms-1" />
                      </Button>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

    </div>
  );
};

export default Home;