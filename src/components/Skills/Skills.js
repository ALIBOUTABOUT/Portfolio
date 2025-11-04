import React from 'react';
import { FaReact, FaHtml5, FaCss3Alt, FaPhp, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiFlutter, SiFirebase } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const skills = [
    { icon: <SiFlutter />, name: 'Flutter', description: 'Mobile Development' },
    { icon: <FaHtml5 />, name: 'HTML', description: 'Web Structure' },
    { icon: <FaCss3Alt />, name: 'CSS', description: 'Web Styling' },
    { icon: <FaReact />, name: 'React', description: 'Frontend Framework' },
    { icon: <FaPhp />, name: 'PHP', description: 'Backend Development' },
    { icon: <FaDatabase />, name: 'Oracle', description: 'Database Management' },
    { icon: <SiFirebase />, name: 'Firebase', description: 'Backend Services' },
    { icon: <FaGitAlt />, name: 'Git', description: 'Version Control' }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="title-underline"></div>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-icon">
                {skill.icon}
              </div>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
