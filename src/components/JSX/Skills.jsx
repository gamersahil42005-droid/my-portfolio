import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faNodeJs,
  faJs,
  faGithub,
  faNpm
} from '@fortawesome/free-brands-svg-icons';
import { 
  faServer, 
  faDatabase, 
  faShieldAlt, 
  faCode, 
  faDatabase as faMongoDB,
  faRocket
} from '@fortawesome/free-solid-svg-icons';
import '../CSS/Skills.css';

const Skills = () => {
  const navigate = useNavigate();
  
  const skills = [
    {
      category: "Backend Development",
      items: [
        { name: "Node.js", icon: faNodeJs, level: 95, color: "#40E0D0" },
        { name: "Express.js", icon: faCode, level: 90, color: "#00CED1" },
        { name: "JavaScript", icon: faJs, level: 92, color: "#40E0D0" },
        { name: "REST APIs", icon: faServer, level: 88, color: "#00CED1" }
      ]
    },
    {
      category: "Database & Storage",
      items: [
        { name: "MongoDB", icon: faMongoDB, level: 90, color: "#00CED1" },
        { name: "SQL", icon: faDatabase, level: 85, color: "#40E0D0" },
        { name: "Schema Design", icon: faCode, level: 88, color: "#40E0D0" },
        { name: "Data Modeling", icon: faCode, level: 88, color: "#40E0D0" }
      ]
    },
    {
      category: "DevOps & Tools",
      items: [
        { name: "Git & GitHub", icon: faGithub, level: 90, color: "#40E0D0" },
        { name: "NPM", icon: faNpm, level: 92, color: "#40E0D0" }
      ]
    },
    {
      category: "Security & Performance",
      items: [
        { name: "Authentication", icon: faShieldAlt, level: 88, color: "#40E0D0" },
        { name: "JWT", icon: faShieldAlt, level: 85, color: "#00CED1" },
        { name: "API Security", icon: faShieldAlt, level: 90, color: "#40E0D0" },
        { name: "Performance", icon: faRocket, level: 87, color: "#00CED1" }
      ]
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
      className="skills-container section-padding"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container">
        <motion.h2 className="section-title" variants={itemVariants}>
          My <span className="highlight">Skills</span>
        </motion.h2>

        <motion.p className="section-subtitle" variants={itemVariants}>
          Backend technologies and tools I use to build robust server solutions
        </motion.p>

        <div className="skills-grid">
          {skills.map((category, index) => (
            <motion.div
              key={index}
              className="skill-category"
              variants={itemVariants}
            >
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="skill-icon" style={{ color: skill.color }}>
                      <FontAwesomeIcon icon={skill.icon} />
                    </div>
                    <div className="skill-info">
                      <h4>{skill.name}</h4>
                      <div className="progress-container">
                        <div className="progress-bar">
                          <motion.div
                            className="progress"
                            style={{ 
                              width: `${skill.level}%`,
                              background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`
                            }}
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                          />
                        </div>
                        <span className="progress-text">{skill.level}%</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="skills-cta">
          <p>Ready to see my backend projects in action?</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              console.log('Button clicked, navigating to /projects');
              navigate('/projects');
            }}
          >
            View Projects
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Skills; 