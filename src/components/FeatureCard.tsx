import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  className?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon,
  color,
  className = '',
}) => {
  return (
    <article className={`feature-card ${className}`} style={{ ['--feature-color' as string]: color }}>
      <div className="feature-card-icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-description">{description}</p>
    </article>
  );
};

export default FeatureCard;
