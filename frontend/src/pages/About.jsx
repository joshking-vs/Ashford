import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Download, Heart, ShieldCheck, Users, Zap, Eye, MapPin } from 'lucide-react';

const About = () => {
  const values = [
    { title: "Empowerment", text: "Helping individuals take control of their lives.", icon: <Zap /> },
    { title: "Compassion", text: "Treating every person with dignity and respect.", icon: <Heart /> },
    { title: "Consistency", text: "Providing reliable, flexible, and high-quality support.", icon: <ShieldCheck /> },
    { title: "Collaboration", text: "Working closely with families and professionals.", icon: <Users /> },
    { title: "Safety", text: "Creating emotionally and physically safe environments.", icon: <ShieldCheck /> },
    { title: "Inclusivity", text: "Welcoming individuals from all walks of life.", icon: <Eye /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="pb-5">
      <Container className="py-5">
        <Row className="mb-5 justify-content-center text-center">
          <Col lg={8}>
            <h2 className="display-5 fw-bold" style={{color: '#38405F'}}>Our Mission</h2>
            <p className="lead mt-3" style={{color: '#7C0B2B', fontWeight: 500}}>
              "Safe, person-centred support that empowers individuals to live fulfilling, independent lives."
            </p>
          </Col>
        </Row>

        {/* Values Grid */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Row className="g-4 mb-5">
            {values.map((v, i) => (
              <Col md={4} key={i}>
                <motion.div variants={itemVariants}>
                  <Card className="h-100 border-0 shadow-sm p-3 rounded-4 transition-hover">
                    <Card.Body>
                      <div className="mb-3" style={{color: '#7C0B2B'}}>{v.icon}</div>
                      <h5 className="fw-bold" style={{color: '#38405F'}}>{v.title}</h5>
                      <p className="text-muted small mb-0">{v.text}</p>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Resources / Downloads */}
        <div className="bg-light p-5 rounded-5 mt-5 shadow-sm">
          <h4 className="fw-bold mb-4" style={{color: '#38405F'}}>Important Resources</h4>
          <Row className="g-3">
            {['Application Form', 'DBS Requirements'].map((item, i) => (
              <Col md={6} key={i}>
                <div className="d-flex align-items-center justify-content-between bg-white p-3 rounded-4">
                  <span className="fw-bold text-muted">{item}</span>
                  <Button variant="link" className="text-decoration-none" style={{color: '#7C0B2B'}}>
                    <Download size={20} className="me-2" /> Download
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default About;