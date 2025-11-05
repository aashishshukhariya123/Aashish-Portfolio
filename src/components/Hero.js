import React, { useState, useEffect } from 'react';
import { FaDownload, FaRocket, FaArrowRight } from 'react-icons/fa';
import Particles from './Particles';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const texts = ['Full Stack Developer', 'UI/UX Designer', 'React Specialist'];

  useEffect(() => {
    const type = () => {
      const currentText = texts[currentIndex];
      
      if (isDeleting) {
        if (displayText.length > 0) {
          setTimeout(() => {
            setDisplayText(currentText.substring(0, displayText.length - 1));
          }, 50);
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        if (displayText.length < currentText.length) {
          setTimeout(() => {
            setDisplayText(currentText.substring(0, displayText.length + 1));
          }, 100);
        } else {
          setTimeout(() => {
            setIsDeleting(true);
          }, 2000);
        }
      }
    };

    const timer = setTimeout(type, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentIndex]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    alert('Resume download started! In a real application, this would download your PDF resume.');
  };

  return (
    <section className="hero">
      <Particles />
      <div className="hero-content">
        <div className="hero-inner">
          <div className="hero-badge">
            👋 Welcome to My Portfolio
          </div>
          
          <h1>Aashish Tharu</h1>
          
          <div className="typewriter-container">
            <div className="typewriter">
              <span className="typewriter-text">
                {displayText}
              </span>
              <span className="typewriter-cursor"></span>
            </div>
          </div>
          
          <p className="hero-description">
           Hi, I’m Aashish Tharu, a passionate Computer Science student who loves creating modern and interactive websites using HTML, CSS, JavaScript, and React.
Let’s build something amazing together!
          </p>
          
          <div className="hero-btns">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              <FaRocket />
              View My Work
              <FaArrowRight />
            </button>
            <button 
              className="btn btn-outline-light"
              onClick={downloadResume}
            >
              <FaDownload />
              Download CV
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"></div>
              <div className="stat-label"></div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
      
      <div 
        className="scroll-indicator"
        onClick={() => scrollToSection('about')}
      >
        <div className="scroll-arrow">
          <div className="scroll-arrow-inner"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;