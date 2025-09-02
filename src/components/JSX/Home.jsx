import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faServer, faDatabase, faCode, faTerminal } from '@fortawesome/free-solid-svg-icons';
import '../CSS/Home.css';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      className="home-container"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8 mx-auto text-center">
            <motion.div className="server-container" variants={itemVariants}>
              <FontAwesomeIcon icon={faServer} className="server-icon" />
            </motion.div>
            
            <motion.h1 className="hero-title" variants={itemVariants}>
              Hi, I'm <span className="highlight">Sahil Laha</span>
            </motion.h1>
            
            <motion.div className="typing-container" variants={itemVariants}>
              <h2 className="hero-subtitle">
                <span className="typing-text">Backend Developer</span>
              </h2>
            </motion.div>
            
            <motion.p className="hero-description" variants={itemVariants}>
              BCA Student at Calcutta Institute of Engineering and Management
              <br />
              <span className="text-accent">Building robust APIs & scalable server solutions</span>
            </motion.p>
            
            <motion.div className="cta-container" variants={itemVariants}>
              <Link to="/projects" className="cta-button primary-btn">
                View My APIs
              </Link>
              <Link to="/contact" className="cta-button secondary-btn">
                Get in Touch
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Home; 