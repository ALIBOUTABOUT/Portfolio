import React from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      value: 'aliboutabout@gmail.com',
      link: 'mailto:aliboutabout@gmail.com'
    },
    {
      icon: <FaGithub />,
      title: 'GitHub',
      value: 'github.com/ALIBOUTABOUT',
      link: 'https://github.com/ALIBOUTABOUT'
    },
    {
      icon: <FaLinkedin />,
      title: 'LinkedIn',
      value: 'Ali Boutabout',
      link: 'https://www.linkedin.com/in/ali-boutabout-b0b0b3391'
    },
    {
      icon: <FaInstagram />,
      title: 'Instagram',
      value: '@aliboutabout',
      link: 'https://www.instagram.com/aliboutabout'
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-underline"></div>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-item">
                <div className="contact-icon">
                  {info.icon}
                </div>
                <div className="contact-details">
                  <h3>{info.title}</h3>
                  <a href={info.link} target="_blank" rel="noopener noreferrer">
                    {info.value}
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="contact-cta">
            <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
            <a href="mailto:aliboutabout@gmail.com" className="btn btn-primary">Send Me an Email</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
