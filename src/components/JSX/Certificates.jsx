import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCertificate,
  faGraduationCap,
  faDownload
} from '@fortawesome/free-solid-svg-icons';
import '../CSS/Certificates.css';
import { AnimatePresence } from 'framer-motion';

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: "MERN Stack Development",
      issuer: "Ardent Computech",
      date: "2024",
      category: "fullstack",
      image: "/certificate/mern.jpg",
      description: "Comprehensive MERN stack development course covering MongoDB, Express.js, React.js, and Node.js for full-stack web development.",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Full-Stack Development", "JavaScript", "REST APIs"]
    }
  ];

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
      className="certificates-container section-padding"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container">
        <motion.h2 className="section-title" variants={itemVariants}>
          My <span className="highlight">Certificates</span>
        </motion.h2>

        <motion.p className="section-subtitle" variants={itemVariants}>
          Professional certifications and courses that validate my expertise in various technologies and development practices
        </motion.p>

        <motion.div className="certificates-grid" layout>
          <AnimatePresence>
            {certificates.map((certificate) => (
              <motion.div
                key={certificate.id}
                className="certificate-card featured"
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >

                <div className="certificate-content">
                  <div className="certificate-header">
                    <h3>{certificate.title}</h3>
                    <span className="issuer">{certificate.issuer}</span>
                  </div>
                  <p>{certificate.description}</p>
                  <div className="certificate-meta">
                    <span className="date">
                      <FontAwesomeIcon icon={faCertificate} /> {certificate.date}
                    </span>
                  </div>
                  <div className="certificate-skills">
                    {certificate.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <a 
                    href="/certificate/mern_doc.pdf" 
                    download="MERN_Stack_Certificate_Ardent_Computech_2024.pdf"
                    className="download-btn"
                  >
                    <FontAwesomeIcon icon={faDownload} />
                    Download PDF
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Certificates;
