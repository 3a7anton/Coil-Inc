// pages/LandingPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const PARTICLES = [
  { left: '8%', size: 8, duration: 18, delay: 0 },
  { left: '20%', size: 4, duration: 24, delay: 3 },
  { left: '33%', size: 6, duration: 21, delay: 6 },
  { left: '47%', size: 3, duration: 27, delay: 1 },
  { left: '58%', size: 7, duration: 19, delay: 9 },
  { left: '69%', size: 5, duration: 25, delay: 4 },
  { left: '81%', size: 4, duration: 22, delay: 7 },
  { left: '92%', size: 6, duration: 20, delay: 11 },
];

function LandingPage() {
  return (
    <div className="hero">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
        {PARTICLES.map((particle) => (
          <span
            key={particle.left}
            className="hero-particle"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="hero-content">
        <h1>Coil</h1>
        <p>We are a company that makes and distributes music. They stand out because they are home-made and shipped directly to your home. Our target audience is adults. We want to convey a sense of power, while at the same time being down-to-earth.</p>
        <Link to="/shop">
          <button>Order a Free Sample</button>
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;
