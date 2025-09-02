import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
  faTwitter
} from '@fortawesome/free-brands-svg-icons';
import {
  faEnvelope,
  faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';
import '../CSS/Contact.css';

const Contact = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="contact-container section-padding"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container">
        <motion.h2 className="section-title" variants={itemVariants}>
          Get in <span className="highlight">Touch</span>
        </motion.h2>

        <motion.p className="section-subtitle" variants={itemVariants}>
          Let's work together to bring your ideas to life
        </motion.p>

        <div className="row justify-content-center">
          <motion.div className="col-lg-8" variants={itemVariants}>
            <div className="contact-info">
              <div className="info-item">
                <div className="info-icon">
                  <FontAwesomeIcon icon={faEnvelope} />
                </div>
                <div className="info-content">
                  <h3>Email</h3>
                  <p>sahillaha4@gmail.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                </div>
                <div className="info-content">
                  <h3>Location</h3>
                  <p>Kolkata, West Bengal, India</p>
                </div>
              </div>

              <div className="social-links">
                <a 
                  href="https://github.com/Sahil200541" 
                  className="social-link" 
                  rel="noopener noreferrer"
                  onClick={() => console.log('GitHub clicked')}
                  style={{ cursor: 'pointer' }}
                >
                  <FontAwesomeIcon icon={faGithub} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/sahil-laha" 
                  className="social-link" 
                  rel="noopener noreferrer"
                  onClick={() => console.log('LinkedIn clicked')}
                  style={{ cursor: 'pointer' }}
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
                <a href="#" className="social-link" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact; 