import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaChevronRight, FaTimes } from 'react-icons/fa';
import { Project } from '../../types';
import TechBadge from '../TechBadge/TechBadge';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [showModal, setShowModal] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        delay: index * 0.2,
        ease: 'easeOut'
      }
    }
  };

  return (
    <>
      <motion.div
        className="project-card-modern"
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
      >
        <div className="project-card-header">
          <div className="project-category-badge">{project.category}</div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
        </div>

        <div className="project-card-body">
          <div className="project-tech-stack">
            <h4>Technologies</h4>
            <div className="tech-badges-container">
              {project.technologies.slice(0, 4).map((tech, idx) => (
                <TechBadge key={idx} technology={tech} size="small" />
              ))}
              {project.technologies.length > 4 && (
                <span className="tech-more">+{project.technologies.length - 4} more</span>
              )}
            </div>
          </div>

          <div className="project-features-preview">
            <h4>Key Features</h4>
            <ul>
              {project.features.slice(0, 3).map((feature, idx) => (
                <li key={idx}>
                  <FaChevronRight className="feature-icon" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="project-card-footer">
          <button 
            className="btn-view-details"
            onClick={() => setShowModal(true)}
          >
            View Details
          </button>
          <div className="project-links">
            {project.demoUrl && (
              <a 
                href={project.demoUrl} 
                className="project-link" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <FaExternalLinkAlt />
              </a>
            )}
            {project.githubUrl && (
              <a 
                href={project.githubUrl} 
                className="project-link" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <FaGithub />
              </a>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="project-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <FaTimes />
              </button>

              <div className="modal-content">
                <div className="modal-header">
                  <h2>{project.title}</h2>
                  <div className="modal-links">
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        <FaGithub /> GitHub
                      </a>
                    )}
                  </div>
                </div>

                <div className="modal-screenshots">
                  <div className="screenshot-main">
                    <img 
                      src={`${process.env.PUBLIC_URL}${project.screenshots[activeScreenshot]?.url}`}
                      alt={project.screenshots[activeScreenshot]?.alt || 'Project Screenshot'}
                      className="screenshot-image"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const placeholder = target.nextElementSibling as HTMLElement;
                        if (placeholder) placeholder.style.display = 'flex';
                      }}
                    />
                    <div className="screenshot-placeholder" style={{ display: 'none' }}>
                      <span>Screenshot {activeScreenshot + 1}</span>
                      <p>{project.screenshots[activeScreenshot]?.caption || 'Project Screenshot'}</p>
                    </div>
                  </div>
                  <div className="screenshot-thumbnails">
                    {project.screenshots.map((screenshot, idx) => (
                      <div
                        key={screenshot.id}
                        className={`screenshot-thumb ${idx === activeScreenshot ? 'active' : ''}`}
                        onClick={() => setActiveScreenshot(idx)}
                      >
                        <img 
                          src={`${process.env.PUBLIC_URL}${screenshot.url}`}
                          alt={`Thumbnail ${idx + 1}`}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const span = target.nextElementSibling as HTMLElement;
                            if (span) span.style.display = 'block';
                          }}
                        />
                        <span style={{ display: 'none' }}>{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h3>Overview</h3>
                  <p>{project.overview}</p>
                </div>

                {project.problem && (
                  <div className="modal-section">
                    <h3>Problem</h3>
                    <p>{project.problem}</p>
                  </div>
                )}

                {project.solution && (
                  <div className="modal-section">
                    <h3>Solution</h3>
                    <p>{project.solution}</p>
                  </div>
                )}

                <div className="modal-section">
                  <h3>Technologies</h3>
                  <div className="modal-tech-grid">
                    {project.technologies.map((tech, idx) => (
                      <TechBadge key={idx} technology={tech} size="medium" />
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h3>Features</h3>
                  <ul className="features-list">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>
                        <FaChevronRight className="feature-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectCard;
