import React from 'react';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJsSquare, 
  FaReact, 
  FaNodeJs, 
  FaGitAlt,
  FaFigma
} from 'react-icons/fa';
import { SiTypescript, SiMongodb, SiExpress } from 'react-icons/si';

const Skills = () => {
  const skills = [
    { 
      icon: <FaHtml5 />, 
      name: 'HTML5', 
      level: 'Expert',
      description: 'Semantic markup, accessibility, modern standards'
    },
    { 
      icon: <FaCss3Alt />, 
      name: 'CSS3', 
      level: 'Expert',
      description: 'Flexbox, Grid, animations, responsive design'
    },
    { 
      icon: <FaJsSquare />, 
      name: 'JavaScript', 
      level: 'Advanced',
      description: 'ES6+, async programming, DOM manipulation'
    },
    { 
      icon: <SiTypescript />, 
      name: 'TypeScript', 
      level: 'Intermediate',
      description: 'Type safety, interfaces, advanced types'
    },
    { 
      icon: <FaReact />, 
      name: 'React.js', 
      level: 'Advanced',
      description: 'Hooks, Context API, performance optimization'
    },
    { 
      icon: <FaNodeJs />, 
      name: 'Node.js', 
      level: 'Intermediate',
      description: 'REST APIs, authentication, file handling'
    },
    { 
      icon: <SiExpress />, 
      name: 'Express.js', 
      level: 'Intermediate',
      description: 'Middleware, routing, error handling'
    },
    { 
      icon: <SiMongodb />, 
      name: 'MongoDB', 
      level: 'Intermediate',
      description: 'Database design, queries, aggregation'
    },
    { 
      icon: <FaGitAlt />, 
      name: 'Git & GitHub', 
      level: 'Advanced',
      description: 'Version control, collaboration, CI/CD'
    },
    { 
      icon: <FaFigma />, 
      name: 'UI/UX Design', 
      level: 'Intermediate',
      description: 'Wireframing, prototyping, design systems'
    }
  ];

  return (
    <section id="skills" className="section" style={{ background: 'var(--light)' }}>
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Tech Stack</h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200" style={{
          textAlign: 'center',
          fontSize: '18px',
          color: 'var(--secondary)',
          maxWidth: '600px',
          margin: '0 auto 60px'
        }}>
          Technologies and tools I use to bring ideas to life
        </p>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="skill-card"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="tech-icon">
                {skill.icon}
              </div>
              <h4>{skill.name}</h4>
              <p style={{ fontWeight: '600', color: 'var(--primary)', marginBottom: '10px' }}>{skill.level}</p>
              <small style={{ color: 'var(--secondary)' }}>
                {skill.description}
              </small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;