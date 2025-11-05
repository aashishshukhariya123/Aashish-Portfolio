import React, { useState } from 'react';
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaLinkedinIn, 
  FaGithub, 
  FaInstagram, 
  FaTwitter,
  FaPaperPlane
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      detail: 'Kathmandu, Nepal',
      link: 'https://maps.google.com/?q=Kathmandu,Nepal'
    },
    {
      icon: <FaPhone />,
      title: 'Phone',
      detail: '+977 981-9594534',
      link: 'tel:+9779819594534'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      detail: 'helloaashishtharu.com',
      link: 'mailto:hello@aashish.com'
    }
  ];

  const socialLinks = [
    { icon: <FaLinkedinIn />, url: '#', name: 'LinkedIn' },
    { icon: <FaGithub />, url: '#', name: 'GitHub' },
    { icon: <FaInstagram />, url: '#', name: 'Instagram' },
    { icon: <FaTwitter />, url: '#', name: 'Twitter' }
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Get In Touch</h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200" style={{
          textAlign: 'center',
          fontSize: '18px',
          color: 'var(--secondary)',
          maxWidth: '600px',
          margin: '0 auto 60px'
        }}>
          Let's discuss your project and bring your ideas to life
        </p>
        
        <div className="contact-container">
          {/* Contact Information */}
          <div className="contact-info" data-aos="fade-right">
            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ 
                fontSize: '32px', 
                marginBottom: '20px',
                background: 'var(--gradient-primary)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Let's Connect
              </h3>
              <p style={{ fontSize: '18px', color: 'var(--secondary)', lineHeight: '1.6' }}>
                I'm always open to discussing new opportunities, creative ideas, 
                or partnerships. Whether you have a project in mind or just want 
                to say hello, feel free to reach out!
              </p>
            </div>
            
            <div className="contact-items">
              {contactInfo.map((item, index) => (
                <a 
                  key={index}
                  href={item.link}
                  className="contact-item"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-aos="fade-right"
                  data-aos-delay={index * 100}
                >
                  <div className="contact-icon">
                    {item.icon}
                  </div>
                  <div className="contact-details">
                    <h4>{item.title}</h4>
                    <p style={{ fontWeight: '600', margin: 0 }}>{item.detail}</p>
                  </div>
                </a>
              ))}
            </div>
            
            {/* Social Links */}
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="social-link"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
          {/* Contact Form */}
          <div data-aos="fade-left">
            <div className="contact-form">
              <h3 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '28px' }}>Send Me a Message</h3>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Your Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Your Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What is this regarding?"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project or inquiry..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        border: '2px solid transparent',
                        borderTop: '2px solid white',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }}></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
            
            {/* Map Section */}
            <div className="map-container" data-aos="fade-up" data-aos-delay="300">
              <div style={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                textAlign: 'center',
                color: 'white'
              }}>
                <FaMapMarkerAlt size={40} style={{ marginBottom: '15px' }} />
                <h4 style={{ marginBottom: '10px', fontSize: '20px' }}>Kathmandu, Nepal</h4>
                <p style={{ marginBottom: '20px', opacity: 0.9 }}>Based in the heart of the Himalayas</p>
                <button 
                  className="btn"
                  onClick={() => window.open('https://maps.google.com/?q=Kathmandu,Nepal', '_blank')}
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.2)', 
                    color: 'white',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  View on Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Contact;