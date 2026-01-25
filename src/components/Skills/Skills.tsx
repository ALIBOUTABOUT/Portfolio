import React from 'react';
import { FaReact, FaHtml5, FaCss3Alt, FaPhp, FaDatabase, FaGitAlt, FaNodeJs } from 'react-icons/fa';
import { SiFlutter, SiFirebase, SiTypescript, SiMongodb, SiPostgresql, SiDocker } from 'react-icons/si';
import { SkillCategory } from '../../types';
import SectionTitle from '../SectionTitle/SectionTitle';
import './Skills.css';

const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      skills: [
        { icon: <FaReact />, name: 'React', description: 'UI Library', category: 'frontend' },
        { icon: <SiTypescript />, name: 'TypeScript', description: 'Type-safe JavaScript', category: 'frontend' },
        { icon: <FaHtml5 />, name: 'HTML5', description: 'Web Structure', category: 'frontend' },
        { icon: <FaCss3Alt />, name: 'CSS3', description: 'Web Styling', category: 'frontend' }
      ]
    },
    {
      title: 'Mobile Development',
      skills: [
        { icon: <SiFlutter />, name: 'Flutter', description: 'Cross-platform Mobile', category: 'mobile' }
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { icon: <FaNodeJs />, name: 'Node.js', description: 'JavaScript Runtime', category: 'backend' },
        { icon: <FaPhp />, name: 'PHP', description: 'Server-side Language', category: 'backend' }
      ]
    },
    {
      title: 'Database & Tools',
      skills: [
        { icon: <SiMongodb />, name: 'MongoDB', description: 'NoSQL Database', category: 'database' },
        { icon: <SiPostgresql />, name: 'PostgreSQL', description: 'SQL Database', category: 'database' },
        { icon: <FaDatabase />, name: 'Oracle', description: 'Enterprise Database', category: 'database' },
        { icon: <SiFirebase />, name: 'Firebase', description: 'Backend Services', category: 'tools' },
        { icon: <FaGitAlt />, name: 'Git', description: 'Version Control', category: 'tools' },
        { icon: <SiDocker />, name: 'Docker', description: 'Containerization', category: 'tools' }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <SectionTitle 
          title="Skills & Technologies" 
          subtitle="A diverse toolkit for building modern applications"
        />
        
        {skillCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="skill-category">
            <h3 className="category-title">{category.title}</h3>
            <div className="skills-grid">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-card">
                  <div className="skill-icon">
                    {skill.icon}
                  </div>
                  <h4>{skill.name}</h4>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
