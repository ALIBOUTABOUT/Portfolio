import React from 'react';
import { FaPaw, FaHeart, FaCircleNotch, FaGraduationCap, FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      icon: <FaPaw />,
      title: 'Pet Tracker',
      description: 'A Flutter app for managing pet care and appointments. Track your pet\'s health, schedule vet visits, and keep all important information in one place.',
      tech: ['Flutter', 'Firebase', 'Dart'],
      github: 'https://github.com/ALIBOUTABOUT/Pet-Tracker'
    },
    {
      icon: <FaHeart />,
      title: 'Blood Donation App',
      description: 'A Flutter app that helps users schedule and manage blood donations. Connect donors with recipients and save lives through technology.',
      tech: ['Flutter', 'Firebase', 'Maps API'],
      github: 'https://github.com/ALIBOUTABOUT/blood_donation_app'
    },
    {
      icon: <FaCircleNotch />,
      title: 'CircularFlow',
      description: 'A small experimental app built with React for UI animation testing. Showcasing smooth transitions and creative visual effects.',
      tech: ['React', 'Animations', 'UI/UX'],
      github: 'https://github.com/ALIBOUTABOUT/CircularFlow'
    },
    {
      icon: <FaGraduationCap />,
      title: 'Student Management System',
      description: 'A simple web project using PHP and Oracle for managing students\' data. Complete CRUD operations with a clean interface.',
      tech: ['PHP', 'Oracle', 'HTML/CSS'],
      github: 'https://github.com/ALIBOUTABOUT/system_manage_student'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-underline"></div>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <div className="project-icon">
                  {project.icon}
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-footer">
                <a href={project.github} className="btn-project" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
