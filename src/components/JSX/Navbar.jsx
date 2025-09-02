import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faUser, 
  faCogs, 
  faCode, 
  faEnvelope,
  faCertificate,
  faBars
} from '@fortawesome/free-solid-svg-icons';
import '../CSS/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.navbar-collapse') && !event.target.closest('.navbar-toggler')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen]);

  // Close sidebar on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Home', icon: faHome },
    { path: '/about', label: 'About', icon: faUser },
    { path: '/skills', label: 'Skills', icon: faCogs },
    { path: '/projects', label: 'Projects', icon: faCode },
    { path: '/certificates', label: 'Certificates', icon: faCertificate },
    { path: '/contact', label: 'Contact', icon: faEnvelope }
  ];

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        {/* Brand - Left Side (Desktop) */}
        <Link to="/" className="navbar-brand">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="brand-text"
          >
            &lt;Sahil.dev/&gt;
          </motion.span>
        </Link>

        {/* Mobile Menu Button - Left Side (Mobile Only) */}
        <button
          className="navbar-toggler mobile-menu-btn"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {navItems.map((item) => (
              <motion.li
                key={item.path}
                className="nav-item"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <FontAwesomeIcon icon={item.icon} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 