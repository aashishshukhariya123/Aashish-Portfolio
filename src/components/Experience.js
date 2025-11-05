import React from 'react';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      title: 'Frontend Developer (Freelance)',
      company: 'Self-Employed ',
      period: '2024 - Present',
      description: 'Designed and developed responsive websites for personal and small business projects.',
      achievements: ['Used HTML, CSS, JavaScript, and React to build modern interfaces. Focused on clean design and user-friendly experience.'],
      icon: <FaBriefcase />
    },
    {
      title: 'Web Development Intern',
      company: 'TechNepal Solutions',
      period: '2023 - 2024',
      description: 'Assisted in developing front-end interfaces using Bootstrap and React.',
      achievements: ['Collaborated with senior developers to test and debug projects.Improved website performance by optimizing assets and code.'],
      icon: <FaBriefcase />
    },
    {
      title: 'College Projects',
      company: 'WebCraft Studio',
      period: '2022 - 2023',
      description: 'Expense Tracker App: Built using React and Bootstrap.',
      achievements: ['Portfolio Website: Personal responsive website using HTML, CSS, JS. Learned version control with GitHub and teamwork coordination.'],
      icon: <FaBriefcase />
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Computer Science',
      school: 'Tribhuvan University',
      period: '2022 - Present',
      description: 'Coursework: Programming, Web Technologies, Database Systems, Software Engineering.',
      achievements: ['Building strong foundation in Frontend and Full-Stack Development. Actively working on self-learning through projects and online courses.'],
      icon: <FaGraduationCap />
    },
    {
      degree: 'Web Development Bootcamp (Online)',
      school: 'Udamy / FreeCodeCamp',
      period: '2023 - 2024',
      description: 'Completed hands-on training in HTML, CSS, JavaScript, React, Git, and APIs.',
      achievements: ['Developed multiple portfolio-ready projects. Strengthened UI/UX understanding and responsive design practices.'],
      icon: <FaGraduationCap />
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Experience & Education</h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200" style={{
          textAlign: 'center',
          fontSize: '18px',
          color: 'var(--secondary)',
          maxWidth: '600px',
          margin: '0 auto 60px'
        }}>
          My professional journey and educational background
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
          {/* Experience */}
          <div data-aos="fade-right">
            <h3 style={{ 
              fontSize: '32px', 
              marginBottom: '40px',
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textAlign: 'center'
            }}>
              Work Experience
            </h3>
            <div className="timeline">
              {experiences.map((exp, index) => (
                <div key={index} className="timeline-item" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'var(--gradient-primary)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '20px',
                      flexShrink: 0
                    }}>
                      {exp.icon}
                    </div>
                    <div>
                      <h4 style={{ marginBottom: '5px', fontSize: '20px' }}>{exp.title}</h4>
                      <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '10px' }}>
                        {exp.company} • {exp.period}
                      </p>
                      <p style={{ marginBottom: '15px', color: 'var(--secondary)' }}>{exp.description}</p>
                      <ul style={{ color: 'var(--secondary)', paddingLeft: '20px' }}>
                        {exp.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Education */}
          <div data-aos="fade-left">
            <h3 style={{ 
              fontSize: '32px', 
              marginBottom: '40px',
              background: 'var(--gradient-secondary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textAlign: 'center'
            }}>
              Education
            </h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'var(--gradient-secondary)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '20px',
                      flexShrink: 0
                    }}>
                      {edu.icon}
                    </div>
                    <div>
                      <h4 style={{ marginBottom: '5px', fontSize: '20px' }}>{edu.degree}</h4>
                      <p style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '10px' }}>
                        {edu.school} • {edu.period}
                      </p>
                      <p style={{ marginBottom: '15px', color: 'var(--secondary)' }}>{edu.description}</p>
                      <ul style={{ color: 'var(--secondary)', paddingLeft: '20px' }}>
                        {edu.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;