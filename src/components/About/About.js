import React from 'react';
import './About.css';

const About = () => {
  const stats = [
    { number: '3+', label: 'Years of Study' },
    { number: '4+', label: 'Projects Completed' },
    { number: '8+', label: 'Technologies' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm Boutabout Ali Abderahmen, a mobile and web developer passionate about building smooth, functional, and user-friendly apps. I specialize in Flutter for mobile development and also work with HTML, CSS, React, PHP, and Oracle for the web. Currently, I'm a third-year computer science student, always learning and exploring new ways to turn ideas into real digital experiences.
            </p>
          </div>
          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
