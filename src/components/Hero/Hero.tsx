import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { FaChevronDown, FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from 'react-icons/fa';
import './Hero.css';

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState<string>('');
  const fullText = 'Crafting seamless digital experiences from concept to deployment';

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Create floating particles
  useEffect(() => {
    const createParticles = (): void => {
      const particlesContainer = document.querySelector('.particles');
      if (!particlesContainer) return;
      
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${5 + Math.random() * 10}s`;
        particlesContainer.appendChild(particle);
      }
    };

    createParticles();
  }, []);

  return (
    <section id="home" className="hero">
      <div className="particles"></div>
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="profile-image-wrapper">
            <div className="profile-ring"></div>
            <img 
              src={`${process.env.PUBLIC_URL}/assests/5785352808239401923.jpg`}
              alt="Boutabout Ali Abderahmen" 
              className="profile-image"
            />
          </div>
          <h1 className="hero-title">
            <span className="gradient-text">Boutabout Ali Abderahmen</span>
          </h1>
          <h2 className="hero-subtitle">Mobile & Web Developer</h2>
          <p className="hero-tagline">{displayText}<span className="cursor">|</span></p>
          <div className="hero-social">
            <a 
              href="https://github.com/ALIBOUTABOUT" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a 
              href="https://www.linkedin.com/in/ali-boutabout-b0b0b3391" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="https://www.instagram.com/aliboutabout" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a 
              href="mailto:aliboutabout@gmail.com" 
              className="social-icon"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
          <div className="hero-cta">
            <Link
              to="projects"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="btn btn-primary"
            >
              View My Work
            </Link>
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="btn btn-secondary"
            >
              Get In Touch
            </Link>
          </div>
          <div className="scroll-indicator">
            <Link
              to="about"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
            >
              <FaChevronDown />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
