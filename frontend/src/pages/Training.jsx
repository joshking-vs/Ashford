import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Training = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/content/')
      .then(res => setCourses(res.data.filter(i => i.content_type === 'COURSE')))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="pb-5">
      <div className="py-5 mb-5 text-white" style={{backgroundColor: '#38405F', borderRadius: '0 0 80px 0'}}>
        <Container className="py-5">
          <h1 className="display-4 fw-bold">Mandatory <span style={{color: '#7C0B2B'}}>Training</span></h1>
          <p className="lead opacity-75">UK Healthcare Standard Induction and Refresher Modules.</p>
        </Container>
      </div>

      <Container>
        <Row className="g-3">
          {courses.map((course, idx) => (
            <motion.Col 
              key={course.id} md={6} lg={4}
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-4 bg-white shadow-sm rounded-4 border-bottom border-4" style={{borderColor: '#7C0B2B'}}>
                <h5 className="fw-bold mb-2" style={{color: '#38405F'}}>{course.title}</h5>
                <p className="text-muted small mb-3">{course.description}</p>
                <Badge pill className="px-3" style={{backgroundColor: '#38405F'}}>Accredited</Badge>
              </div>
            </motion.Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Training;