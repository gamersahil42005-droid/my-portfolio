import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faServer, 
  faDatabase, 
  faCode, 
  faShieldAlt, 
  faRocket,
  faNetworkWired,
  faCogs,
  faLaptopCode,
  faTools,
  faLightbulb,
  faGraduationCap,
  faDownload
} from '@fortawesome/free-solid-svg-icons';
import '../CSS/About.css';

const About = () => {
  const [showFullContent, setShowFullContent] = useState(false);
  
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

  const fullContentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const handleResumeDownload = () => {
    // Create a link element to trigger download
    const link = document.createElement('a');
    link.href = '/cv/resume.pdf';
    link.download = 'Sahil_Laha_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGraduationDownload = () => {
    // Force download with timestamp to avoid caching
    const timestamp = new Date().getTime();
    const link = document.createElement('a');
    link.href = `/graduation/mygraduation.pdf?t=${timestamp}`;
    link.download = 'Sahil_Laha_Graduation_Certificate.pdf';
    link.setAttribute('rel', 'noopener noreferrer');
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
    }, 100);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !showFullContent) {
            setShowFullContent(true);
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the element is visible
        rootMargin: '0px 0px -100px 0px' // Trigger a bit before the element comes into view
      }
    );

    const aboutSection = document.querySelector('.about-container');
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => {
      if (aboutSection) {
        observer.unobserve(aboutSection);
      }
    };
  }, [showFullContent]);

  return (
    <motion.div
      className="about-container section-padding"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container">
        <motion.h2 className="section-title" variants={itemVariants}>
          About <span className="highlight">Me</span>
        </motion.h2>
        
        <div className="row align-items-center">
          <motion.div className="col-lg-6" variants={itemVariants}>
            <div className="about-image">
              <div className="image-wrapper">
                <img
                  src="/profile-picture.jpg"
                  alt="Sahil Laha - Backend Developer"
                  className="img-fluid"
                />
              </div>
            </div>
          </motion.div>

          <motion.div className="col-lg-6" variants={itemVariants}>
            <div className="about-content">
              <h3 className="mb-4">Building Scalable Backend Solutions</h3>
              <p className="lead mb-4">
                Hey there! 👋 I'm a passionate BCA student at Calcutta Institute of Engineering and Management,
                under MAKAUT University. I specialize in creating robust, scalable backend systems and APIs
                that power modern web applications.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Temporary test button */}
        {!showFullContent && (
          <div className="text-center mt-4">
            <button 
              className="btn btn-outline-primary"
              onClick={() => setShowFullContent(true)}
            >
              Test: Show Content
            </button>
          </div>
        )}

        {/* Full content that appears after scrolling */}
        {showFullContent && (
          <motion.div
            className="full-content"
            initial="hidden"
            animate="visible"
            variants={fullContentVariants}
          >
            <div className="row mt-5">
              <div className="col-12">
                <div className="feature-grid">
                  <motion.div className="feature-item" variants={itemVariants}>
                    <div className="feature-icon">
                      <FontAwesomeIcon icon={faServer} />
                    </div>
                    <div className="feature-text">
                      <h4>Server Architecture</h4>
                      <p>Designing efficient server-side solutions with Node.js & Express</p>
                    </div>
                  </motion.div>
                  
                  <motion.div className="feature-item" variants={itemVariants}>
                    <div className="feature-icon">
                      <FontAwesomeIcon icon={faDatabase} />
                    </div>
                    <div className="feature-text">
                      <h4>Database Design</h4>
                      <p>Optimizing data structures and query performance</p>
                    </div>
                  </motion.div>

                  <motion.div className="feature-item" variants={itemVariants}>
                    <div className="feature-icon">
                      <FontAwesomeIcon icon={faShieldAlt} />
                    </div>
                    <div className="feature-text">
                      <h4>Security First</h4>
                      <p>Implementing authentication and authorization systems</p>
                    </div>
                  </motion.div>

                  <motion.div className="feature-item" variants={itemVariants}>
                    <div className="feature-icon">
                      <FontAwesomeIcon icon={faRocket} />
                    </div>
                    <div className="feature-text">
                      <h4>Performance</h4>
                      <p>Optimizing APIs for speed and scalability</p>
                    </div>
                  </motion.div>

                  <motion.div className="feature-item" variants={itemVariants}>
                    <div className="feature-icon">
                      <FontAwesomeIcon icon={faCogs} />
                    </div>
                    <div className="feature-text">
                      <h4>System Integration</h4>
                      <p>Integrating third-party services and APIs</p>
                    </div>
                  </motion.div>

                  <motion.div className="feature-item" variants={itemVariants}>
                    <div className="feature-icon">
                      <FontAwesomeIcon icon={faLaptopCode} />
                    </div>
                    <div className="feature-text">
                      <h4>Full Stack</h4>
                      <p>Frontend development with React and modern CSS</p>
                    </div>
                  </motion.div>
                </div>

                {/* Additional content boxes */}
                <div className="row mt-5">
                  <motion.div className="col-md-6 mb-4" variants={itemVariants}>
                    <div className="content-box">
                      <div className="content-icon">
                        <FontAwesomeIcon icon={faTools} />
                      </div>
                      <h4>Development Tools</h4>
                      <p>Proficient with Git, VS Code, Postman, and various development environments. Experienced with debugging and testing tools.</p>
                    </div>
                  </motion.div>

                  <motion.div className="col-md-6 mb-4" variants={itemVariants}>
                    <div className="content-box">
                      <div className="content-icon">
                        <FontAwesomeIcon icon={faLightbulb} />
                      </div>
                      <h4>Problem Solving</h4>
                      <p>Strong analytical skills with a passion for finding elegant solutions to complex technical challenges.</p>
                    </div>
                  </motion.div>
                </div>

                <motion.div className="text-center mt-5" variants={itemVariants}>
                  <div className="download-buttons">
                    <motion.button
                      className="btn btn-primary resume-btn me-3"
                      onClick={handleResumeDownload}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FontAwesomeIcon icon={faDownload} className="me-2" />
                      Download Resume
                    </motion.button>
                    <motion.button
                      className="btn btn-outline-primary graduation-btn"
                      onClick={handleGraduationDownload}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FontAwesomeIcon icon={faGraduationCap} className="me-2" />
                      Download Graduation Certificate
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default About; 