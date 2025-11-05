import React, { useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      demoLink: '#',
      codeLink: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity application with drag & drop functionality, real-time updates, and team collaboration features.',
      category: 'frontend',
      technologies: ['React', 'Firebase', 'Material-UI', 'Context API'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      demoLink: '#',
      codeLink: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Travel Agency UI',
      description: 'Beautiful travel website design with modern aesthetics, smooth animations, and responsive layout.',
      category: 'design',
      technologies: ['Figma', 'Adobe XD', 'Photoshop', 'CSS3'],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      demoLink: '#',
      codeLink: '#',
      featured: false
    },
    {
      id: 4,
      title: 'Weather Dashboard',
      description: 'Real-time weather application with beautiful UI, charts, and location-based forecasts.',
      category: 'frontend',
      technologies: ['React', 'Chart.js', 'API', 'Styled Components'],
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      demoLink: '#',
      codeLink: '#',
      featured: false
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'fullstack', label: 'Full Stack' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'design', label: 'UI/UX Design' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Featured Projects</h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200" style={{
          textAlign: 'center',
          fontSize: '18px',
          color: 'var(--secondary)',
          maxWidth: '600px',
          margin: '0 auto 50px'
        }}>
          A collection of my recent work and personal projects
        </p>
        
        <div className="project-filter" data-aos="fade-up">
          {filters.map(filter => (
            <button
              key={filter.key}
              className={`btn ${activeFilter === filter.key ? 'btn-primary' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
              style={{ 
                background: activeFilter === filter.key ? '' : 'transparent',
                color: activeFilter === filter.key ? 'white' : 'var(--dark)',
                borderColor: activeFilter === filter.key ? 'transparent' : 'var(--secondary)'
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>
        
        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className="project-card"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} className="project-img" />
                {project.featured && (
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: 'var(--gradient-secondary)',
                    color: 'white',
                    padding: '5px 15px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '700'
                  }}>
                    Featured
                  </div>
                )}
                <div style={{
                  position: 'absolute',
                  bottom: '15px',
                  left: '15px',
                  display: 'flex',
                  gap: '10px'
                }}>
                  
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;