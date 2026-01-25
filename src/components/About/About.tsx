import React from 'react';
import { Stat } from '../../types';
import SectionTitle from '../SectionTitle/SectionTitle';
import './About.css';

const About: React.FC = () => {
  const stats: Stat[] = [
    { number: '3+', label: 'Years of Study' },
    { number: '7+', label: 'Projects Completed' },
    { number: '10+', label: 'Technologies' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <SectionTitle title="About Me" />
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm <strong>Boutabout Ali Abderahmen</strong>, a passionate mobile and web developer specializing in building functional, user-friendly applications that solve real-world problems. With expertise in <strong>Flutter</strong> and <strong>React</strong>, I transform ideas into seamless digital experiences.
            </p>
            <p>
              Currently pursuing my degree in computer science, I'm constantly exploring new technologies and methodologies to stay at the forefront of software development. My approach combines clean code principles with modern design patterns to create scalable, maintainable solutions.
            </p>
            <p>
              I believe in the power of technology to drive positive change, whether it's streamlining production processes, empowering farmers with data-driven insights, or improving communication in educational institutions.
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
