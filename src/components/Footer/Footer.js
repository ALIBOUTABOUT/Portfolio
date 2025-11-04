import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaGithub />, link: 'https://github.com/ALIBOUTABOUT', label: 'GitHub' },
    { icon: <FaLinkedin />, link: 'https://www.linkedin.com/in/ali-boutabout-b0b0b3391', label: 'LinkedIn' },
    { icon: <FaInstagram />, link: 'https://www.instagram.com/aliboutabout', label: 'Instagram' },
    { icon: <FaEnvelope />, link: 'mailto:aliboutabout@gmail.com', label: 'Email' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; {currentYear} Boutabout Ali Abderahmen. All rights reserved.</p>
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
