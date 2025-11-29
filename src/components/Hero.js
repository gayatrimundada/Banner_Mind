import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { gsap } from 'gsap';
import './Hero.css';

const AnimatedSphere = () => {
  return (
    <Sphere args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#6366f1"
        attach="material"
        distort={0.5}
        speed={2}
        roughness={0.1}
        metalness={0.8}
      />
    </Sphere>
  );
};

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // Set initial visible state first (fallback)
    if (titleRef.current) {
      gsap.set(titleRef.current, { opacity: 1, y: 0 });
    }
    if (subtitleRef.current) {
      gsap.set(subtitleRef.current, { opacity: 1, y: 0 });
    }
    if (ctaRef.current) {
      gsap.set(ctaRef.current, { opacity: 1, scale: 1 });
    }

    // Wait for refs to be ready
    const setupAnimation = () => {
      if (!titleRef.current || !subtitleRef.current || !ctaRef.current) {
        setTimeout(setupAnimation, 50);
        return;
      }
      
      // Set initial hidden state for animation
      gsap.set(titleRef.current, { opacity: 0, y: 50 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
      gsap.set(ctaRef.current, { opacity: 0, scale: 0.8 });
      
      const tl = gsap.timeline();
      
      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
      })
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.5')
      .to(ctaRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)'
      }, '-=0.3');
    };

    // Setup with delay to ensure DOM is ready
    const timeout = setTimeout(setupAnimation, 100);
    
    // Fallback: make visible after 500ms if animation doesn't run
    const fallbackTimeout = setTimeout(() => {
      if (titleRef.current) {
        const opacity = gsap.getProperty(titleRef.current, 'opacity');
        if (opacity === 0) {
          gsap.to(titleRef.current, { opacity: 1, y: 0, duration: 0.5 });
        }
      }
      if (subtitleRef.current) {
        const opacity = gsap.getProperty(subtitleRef.current, 'opacity');
        if (opacity === 0) {
          gsap.to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.5 });
        }
      }
      if (ctaRef.current) {
        const opacity = gsap.getProperty(ctaRef.current, 'opacity');
        if (opacity === 0) {
          gsap.to(ctaRef.current, { opacity: 1, scale: 1, duration: 0.5 });
        }
      }
    }, 500);

    return () => {
      clearTimeout(timeout);
      clearTimeout(fallbackTimeout);
      // Cleanup GSAP animations
      try {
        if (titleRef.current) {
          gsap.killTweensOf(titleRef.current);
        }
        if (subtitleRef.current) {
          gsap.killTweensOf(subtitleRef.current);
        }
        if (ctaRef.current) {
          gsap.killTweensOf(ctaRef.current);
        }
      } catch (e) {
        // Ignore cleanup errors
      }
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <h1 ref={titleRef} className="hero-title">
            Create Stunning Banners with{' '}
            <span className="gradient-text-ai">AI</span>{' '}
            <span className="gradient-text-power">Power</span>
          </h1>
          <p ref={subtitleRef} className="hero-subtitle">
            Transform your ideas into professional banners instantly. 
            Powered by cutting-edge AI technology.
          </p>
          <div ref={ctaRef} className="hero-cta">
            <button 
              className="btn-primary magnetic"
              onClick={() => scrollToSection('download')}
            >
              Get Started
            </button>
            <button 
              className="btn-secondary magnetic"
              onClick={() => scrollToSection('features')}
            >
              Explore Features
            </button>
          </div>
        </div>
        
        <div className="hero-3d rotate-3d">
          <Canvas 
            camera={{ position: [0, 0, 5] }}
            gl={{ 
              preserveDrawingBuffer: false,
              powerPreference: "high-performance",
              antialias: true
            }}
            onCreated={({ gl }) => {
              // Ensure WebGL context is properly managed
              gl.setClearColor('#0a0a0a', 0);
            }}
          >
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} intensity={0.5} />
            <AnimatedSphere />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
          </Canvas>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;

