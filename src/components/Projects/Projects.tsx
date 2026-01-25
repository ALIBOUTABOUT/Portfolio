import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data/projects';
import ProjectCard from '../ProjectCard/ProjectCard';
import SectionTitle from '../SectionTitle/SectionTitle';
import './Projects.css';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'mobile' | 'web'>('all');
  
  const mobileProjects = projects.filter(p => p.category === 'mobile');
  const webProjects = projects.filter(p => p.category === 'web' || p.category === 'fullstack');
  
  const displayProjects = filter === 'all' 
    ? projects 
    : filter === 'mobile' 
      ? mobileProjects 
      : webProjects;

  return (
    <section id="projects" className="projects">
      <div className="container">
        <SectionTitle 
          title="My Projects" 
          subtitle={`${projects.length} real-world applications built with modern technologies`}
        />
        
        <div className="projects-filter">
          <button 
            className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
            onClick={() => setFilter('mobile')}
          >
            Mobile App ({mobileProjects.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => setFilter('web')}
          >
            Web ({webProjects.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects ({projects.length})
          </button>
        </div>
        
        <motion.div 
          className="projects-grid-modern"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {displayProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
