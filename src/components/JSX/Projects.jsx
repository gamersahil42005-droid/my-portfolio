import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { 
  faCode
} from '@fortawesome/free-solid-svg-icons';
import '../CSS/Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Food Ordering System Backend",
      description: "A comprehensive backend system for food delivery platform with restaurant management, order processing, payment integration, and real-time order tracking.",
      image: "https://placehold.co/600x400/1a1a1a/40E0D0?text=Food+Ordering+System",
      category: "backend",
      technologies: ["Node.js", "Express.js", "Mongoose", "JWT", "Cookies"],
      github: "https://github.com/Sahil200541/Food-ordering-System-Backend",
      live: "#",
      features: ["Restaurant Management", "Order Processing", "Real-time Tracking", "Payment Integration", "User Authentication"]
    },
    {
      id: 2,
      title: "Online Scholarship Portal",
      description: "Backend system for scholarship management with student applications, admin panel, document verification, and automated eligibility checking.",
      image: "https://placehold.co/600x400/1a1a1a/00CED1?text=Scholarship+Portal",
      category: "backend",
      technologies: ["Node.js", "Express.js", "Mongoose", "JWT", "Cookies", "File Upload", "Email Service"],
      github: "https://github.com/Sahil200541/Online-Scholarship-System-Backend",
      live: "#",
      features: ["Student Applications", "Admin Panel", "Document Verification", "Eligibility Check", "Email Notifications"]
    },
    {
      id: 3,
      title: "Ecommerce Backend",
      description: "Full-featured ecommerce backend with product management, inventory control, shopping cart, order management, and secure payment processing.",
      image: "https://placehold.co/600x400/1a1a1a/20B2AA?text=Ecommerce+Backend",
      category: "backend",
      technologies: ["Node.js", "Express.js", "Mongoose", "JWT", "Cookies"],
      github: "https://github.com/Sahil200541/E-Commerce-Backend",
      live: "#",
      features: ["Product Management", "Shopping Cart", "Order Processing", "Payment Gateway", "Inventory Control"]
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
      id="projects"
      className="projects-container section-padding"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container">
        <motion.h2 className="section-title" variants={itemVariants}>
          My <span className="highlight">Backend Projects</span>
        </motion.h2>

        <motion.p className="section-subtitle" variants={itemVariants}>
          Three comprehensive backend projects built with Node.js, Express, Mongoose, JWT, and Cookies
        </motion.p>

        <motion.div className="projects-grid" layout>
          <AnimatePresence>
            {projects.map((project) => (
              <motion.div
                key={project.id}
                className="project-card featured"
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer" onClick={() => console.log('GitHub clicked:', project.github)}>
                      <FontAwesomeIcon icon={faGithub} />
                    </a>
                  </div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-features">
                    {project.features.map((feature, index) => (
                      <span key={index} className="feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="project-tech">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Projects;
