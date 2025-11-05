import React from 'react';

const About = () => {
  const skills = [
    { name: 'HTML/CSS', percentage: 95 },
    { name: 'JavaScript', percentage: 90 },
    { name: 'React.js', percentage: 88 },
    { name: 'Node.js', percentage: 82 },
    { name: 'UI/UX Design', percentage: 85 },
    { name: 'MongoDB', percentage: 78 }
  ];

  const skillBadges = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git', 'Figma', 'Photoshop'];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div data-aos="fade-right">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=500&q=80" 
              alt="John Doe" 
              className="profile-img"
            />
          </div>
          <div className="about-text" data-aos="fade-left">
            <h3>Crafting Digital Excellence</h3>
            <p>
              Hello! I'm Aashish Tharu, a passionate Computer Science student and aspiring full-stack developer who loves transforming ideas into interactive digital experiences.
I specialize in building modern, responsive, and user-friendly websites using HTML, CSS, JavaScript, and React. My focus is on writing clean code, creating smooth user interfaces, and ensuring that every project I work on provides real value to users.
            </p>
            <p>
              My journey in web development began with curiosity and creativity. Over time, I’ve developed a deep interest in crafting solutions that are both visually appealing and technically efficient.
I continuously explore new technologies and design trends to sharpen my skills and build meaningful digital products that make a difference.
            </p>
            
            <div className="skill-badges">
              {skillBadges.map((skill, index) => (
                <span 
                  key={index} 
                  className="skill-badge"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  {skill}
                </span>
              ))}
            </div>
            
            <div className="skill-progress">
              {skills.map((skill, index) => (
                <div key={index} className="progress-item" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className="progress-header">
                    <span className="progress-label">{skill.name}</span>
                    <span className="progress-percentage">{skill.percentage}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .progress-item {
          margin-bottom: 25px;
        }
        
        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        
        .progress-label {
          font-weight: 600;
          color: var(--dark);
        }
        
        .progress-percentage {
          font-weight: 700;
          color: var(--primary);
        }
        
        .progress-bar-container {
          height: 10px;
          background: #e2e8f0;
          border-radius: 5px;
          overflow: hidden;
        }
        
        .dark-mode .progress-bar-container {
          background: #334155;
        }
        
        .progress-bar {
          height: 100%;
          background: var(--gradient-primary);
          border-radius: 5px;
          transition: width 1s ease-in-out;
        }
        
        .skill-progress {
          margin-top: 30px;
        }
      `}</style>
    </section>
  );
};

export default About;