import React from 'react';
import { Technology } from '../../types';
import './TechBadge.css';

interface TechBadgeProps {
  technology: Technology;
  size?: 'small' | 'medium' | 'large';
}

const TechBadge: React.FC<TechBadgeProps> = ({ technology, size = 'medium' }) => {
  const getCategoryColor = (category: Technology['category']): string => {
    const colors = {
      frontend: '#61dafb',
      backend: '#68a063',
      mobile: '#02569b',
      database: '#f29111',
      tools: '#8e44ad',
      cloud: '#ff9900'
    };
    return colors[category];
  };

  return (
    <span 
      className={`tech-badge tech-badge-${size}`}
      style={{ 
        borderColor: getCategoryColor(technology.category),
        color: getCategoryColor(technology.category)
      }}
    >
      {technology.name}
    </span>
  );
};

export default TechBadge;
