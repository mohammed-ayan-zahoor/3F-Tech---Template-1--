import React from 'react';
import ScrollReveal from './ScrollReveal';
import './Testimonials.css';

const testimonials = [
  { id: 1, name: 'Aditya R.', role: 'CEO, MiningCorp', text: '3F Tech modernized our entire surveillance grid. The precision and quality are unmatched in KGF.' },
  { id: 2, name: 'Priya S.', role: 'Principal, EduHeights', text: 'Their educational workshops transformed how our students engage with technology. Simply brilliant.' },
  { id: 3, name: 'Vikram J.', role: 'Homeowner', text: 'My home automation setup is flawless. Truly premium execution and support.' },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <ScrollReveal>
          <h2 className="section-title text-center">Client <span className="text-gradient-gold">Stories</span></h2>
        </ScrollReveal>

        <div className="testimonials-grid">
          {testimonials.map((t, index) => (
            <ScrollReveal key={t.id} delay={index * 0.1}>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <h4 className="author-name">{t.name}</h4>
                  <span className="author-role">{t.role}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
