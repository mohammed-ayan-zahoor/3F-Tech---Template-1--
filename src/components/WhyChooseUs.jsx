import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import './WhyChooseUs.css';

const stats = [
  { id: 1, label: 'Projects Delivered', value: '150+', delay: 0 },
  { id: 2, label: 'Happy Clients', value: '120+', delay: 0.1 },
  { id: 3, label: 'Years Experience', value: '8+', delay: 0.2 },
  { id: 4, label: 'Support', value: '24/7', delay: 0.3 },
];

const WhyChooseUs = () => {
  return (
    <section className="why-us-section">
      <div className="container">
        <ScrollReveal>
          <div className="why-us-header">
            <h2 className="section-title">Why choose <br /><span className="text-gradient-gold">3F Tech?</span></h2>
            <p className="why-us-desc">
              Born from the legacy of KGF, built for the future. We combine industrial-grade reliability with cutting-edge digital innovation. 
              We don't just deliver services; we engineer solutions that last.
            </p>
          </div>
        </ScrollReveal>

        <div className="stats-grid">
          {stats.map((stat) => (
            <ScrollReveal key={stat.id} delay={stat.delay}>
              <div className="stat-card">
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
