import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Building.css';

gsap.registerPlugin(ScrollTrigger);

const Building = () => {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    itemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.fromTo(
          item,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.3,
            delay: index * 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    });
  }, []);

  const features = [
    {
      icon: '🚀',
      title: 'Advanced AI Models',
      description: 'We\'re integrating cutting-edge AI models for even better results',
      progress: 85
    },
    {
      icon: '🎨',
      title: 'More Templates',
      description: 'Expanding our template library with 500+ new designs',
      progress: 70
    },
    {
      icon: '🌐',
      title: 'Multi-language Support',
      description: 'Adding support for 20+ languages worldwide',
      progress: 60
    },
    {
      icon: '📱',
      title: 'Mobile App',
      description: 'Native iOS and Android apps coming soon',
      progress: 45
    },
    {
      icon: '🤝',
      title: 'Team Collaboration',
      description: 'Real-time collaboration features for teams',
      progress: 30
    },
    {
      icon: '⚡',
      title: 'Performance Boost',
      description: '10x faster rendering and processing speeds',
      progress: 90
    }
  ];

  return (
    <section id="building" className="building-section" ref={sectionRef}>
      <div className="building-container">
        <div className="building-header">
          <div className="building-badge">
            <span className="pulse-dot"></span>
            We're Building
          </div>
          <h2 className="building-title">
            Exciting <span className="gradient-text">Features</span> Coming Soon
          </h2>
          <p className="building-subtitle">
            We're constantly working on new features to make BannerMind even better
          </p>
        </div>

        <div className="building-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              className="building-card"
            >
              <div className="building-icon">{feature.icon}</div>
              <div className="building-content">
                <h3 className="building-card-title">{feature.title}</h3>
                <p className="building-card-description">{feature.description}</p>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${feature.progress}%` }}
                    >
                      <span className="progress-text">{feature.progress}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="building-cta">
          <p>Want to be notified when these features launch?</p>
          <button className="notify-btn">
            Notify Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Building;








