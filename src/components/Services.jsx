import React from 'react';
import ScrollReveal from './ScrollReveal';
import './Services.css';

const services = [
  {
    id: 1,
    title: 'Education',
    description: 'Empowering the next generation with cutting-edge technical training and workshops.',
    icon: '🎓' 
  },
  {
    id: 2,
    title: 'CCTV Surveillance',
    description: 'Advanced monitoring systems ensuring safety and security for homes and businesses.',
    icon: '👁️'
  },
  {
    id: 3,
    title: 'Web Development',
    description: 'Building robust, modern, and high-performance digital presence for brands.',
    icon: '💻'
  },
  {
    id: 4,
    title: 'Home Automation',
    description: 'Smart integration of appliances for a seamless, automated living experience.',
    icon: '⚡'
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <ScrollReveal>
          <h2 className="section-title">Our <span className="text-gradient-gold">Services</span></h2>
        </ScrollReveal>
        <div className="services-grid">
          {services.map((service, index) => (
            <ScrollReveal key={service.id} delay={index * 0.1}>
              <div className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="card-border"></div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
