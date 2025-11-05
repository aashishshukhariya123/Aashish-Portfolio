import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Ramesh K. Sharma',
      position: 'Startup Founder',
      content: 'Aashish transformed our simple idea into a clean and responsive website that works perfectly across all devices. His attention to detail and creative approach made the project a great success.',
      rating: 5
    },
    {
      id: 2,
      name: 'Sita Gurung',
      position: 'Freelance Designer',
      content: 'Working with Aashish was smooth and professional. He understood our design needs quickly and delivered the project on time with excellent results.',
      rating: 4.5
    },
    {
      id: 3,
      name: 'Aashish Tharu',
      position: 'Web Developer',
      content: 'Through my projects, I’ve learned to balance clean design with efficient functionality. Every project I complete helps me grow as a developer and deliver better user experiences.',
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i}>★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half">½</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} style={{ opacity: 0.3 }}>★</span>);
    }

    return stars;
  };

  return (
    <section id="testimonials" className="section" style={{ background: 'var(--light)' }}>
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Client Testimonials</h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200" style={{
          textAlign: 'center',
          fontSize: '18px',
          color: 'var(--secondary)',
          maxWidth: '600px',
          margin: '0 auto 50px'
        }}>
          What my clients say about working with me
        </p>
        
        <div className="testimonials-container" data-aos="fade-up">
          <div className="testimonial-card">
            <div className="stars">
              {renderStars(testimonials[activeIndex].rating)}
            </div>
            <p className="testimonial-text">{testimonials[activeIndex].content}</p>
            <div className="testimonial-author">{testimonials[activeIndex].name}</div>
            <div className="testimonial-company">{testimonials[activeIndex].position}</div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '30px' }}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  border: 'none',
                  background: activeIndex === index ? 'var(--primary)' : '#e2e8f0',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;