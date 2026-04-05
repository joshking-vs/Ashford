import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <Container className="py-5" style={{ marginTop: '80px', minHeight: '80vh' }}>
      {/* 1. Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-5"
      >
        <h1 className="display-4 fw-bold" style={{ color: '#38405F' }}>
          Get In <span style={{ color: '#7C0B2B' }}>Touch</span>
        </h1>
        <div className="mx-auto mt-2" style={{ width: '50px', height: '4px', backgroundColor: '#7C0B2B' }}></div>
      </motion.div>

      <Row className="justify-content-center">
        {/* 2. Message Form (NOW ON TOP) */}
        <Col lg={10} xl={8} className="mb-5">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="border-0 shadow-lg p-4 p-md-5 rounded-5 bg-white">
              <h4 className="fw-bold mb-4" style={{ color: '#38405F' }}>Send us a Message</h4>
              <Form>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label className="small fw-bold">Full Name</Form.Label>
                    <Form.Control type="text" placeholder="Your Name" className="rounded-3 p-3 border-light bg-light" />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label className="small fw-bold">Email</Form.Label>
                    <Form.Control type="email" placeholder="email@example.com" className="rounded-3 p-3 border-light bg-light" />
                  </Col>
                </Row>
                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold">How can we help?</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="Tell us about your requirements..." className="rounded-3 p-3 border-light bg-light" />
                </Form.Group>
                <div className="text-center">
                  <Button className="px-5 py-3 fw-bold border-0 shadow-sm transition-hover rounded-pill" style={{ backgroundColor: '#7C0B2B' }}>
                    Send Message <Send size={18} className="ms-2" />
                  </Button>
                </div>
              </Form>
            </Card>
          </motion.div>
        </Col>

        {/* 3. Map & Office Info (NOW BELOW) */}
        <Col lg={10} xl={8}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Row className="align-items-center mb-4 text-center text-md-start">
               <Col md={6}>
                  <h3 className="fw-bold" style={{ color: '#38405F' }}>Visit Our Office</h3>
                  <p className="text-muted">First Floor, 47-49 Whitfeld Road, Ashford, Kent, TN23 7TS</p>
               </Col>
               <Col md={6} className="text-md-end">
                  <div className="d-inline-block text-start">
                    <div className="mb-1"><Phone size={16} className="me-2 text-danger" /> <b>01233 877 400</b></div>
                    <div><Mail size={16} className="me-2 text-primary" /> <b>info@ashfordps.com</b></div>
                  </div>
               </Col>
            </Row>

            <div className="p-2 bg-white rounded-5 shadow-sm border overflow-hidden">
              <div style={{ height: '400px' }}>
                <iframe 
                  title="Ashford Office Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2508.461413867623!2d0.8687777761014167!3d51.1368936376045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47dedbb94d6e903b%3A0xc4765d78b8772a85!2sAshford%20Personnel%20and%20Solutions%20Limited!5e0!3m2!1sen!2ske!4v1711756000000!5m2!1sen!2ske" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, borderRadius: '25px' }} 
                  allowFullScreen="" 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;