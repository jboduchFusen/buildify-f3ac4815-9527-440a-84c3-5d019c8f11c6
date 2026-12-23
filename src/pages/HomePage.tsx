
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Zap, Trophy, Cat } from 'lucide-react';
import CatCharacter from '../components/CatCharacter';
import DogCharacter from '../components/DogCharacter';
import FeatureCard from '../components/FeatureCard';

const features = [
  {
    title: 'Physics-Based Gameplay',
    description: 'Realistic physics for challenging shots',
    icon: <Zap className="w-8 h-8" />,
    color: '#4ecdc4',
  },
  {
    title: 'Multiple Levels',
    description: 'Progress through exciting challenges',
    icon: <Trophy className="w-8 h-8" />,
    color: '#ffd166',
  },
  {
    title: 'Unique Characters',
    description: 'Launch different cats with special abilities',
    icon: <Cat className="w-8 h-8" />,
    color: '#ff6b6b',
  },
];

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="home-characters">
          <div className="home-character home-character-cat" aria-hidden="true">
            <CatCharacter scale={1.8} animationState="bounce" />
          </div>
          <div className="home-character home-character-dog" aria-hidden="true">
            <DogCharacter scale={1.8} animationState="idle" />
          </div>
        </div>

        <div className="hero-section">
          <h1 className="game-title">Angry Cats</h1>
          <p className="game-subtitle">Launch cats, destroy structures, defeat dogs!</p>

          {isLoading ? (
            <div className="loading-spinner">
              <p style={{ color: '#000000', fontWeight: 'bold' }}>Loading game assets...</p>
            </div>
          ) : (
            <div className="menu-buttons">
              <Link to="/levels">
                <button className="primary-button play-button">Play Game</button>
              </Link>
              <Link to="/tutorial">
                <button className="secondary-button tutorial-button">Tutorial</button>
              </Link>
            </div>
          )}
        </div>

        <section className="feature-grid" aria-label="Game features">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              color={feature.color}
            />
          ))}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
