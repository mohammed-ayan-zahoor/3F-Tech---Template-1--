import React from 'react';
import ScrollReveal from './ScrollReveal';
import './Process.css';

const steps = [
  { id: 1, title: 'Discovery', desc: 'We analyze your needs and understand your goals.' },
  { id: 2, title: 'Strategy', desc: 'Crafting a tailored plan combining tech & creativity.' },
  { id: 3, title: 'Build', desc: 'Constructing robust solutions with precision execution.' },
  { id: 4, title: 'Launch', desc: 'Deploying, optimizing, and ensuring ongoing success.' },
];

const Process = () => {
  return (
    <section className="process-section">
      <div className="container">
        <ScrollReveal>
          <h2 className="section-title text-center">Our <span className="text-gradient-blue">Process</span></h2>
        </ScrollReveal>
        
        <div className="process-steps">
          {steps.map((step, index) => (
            <ScrollReveal key={step.id} delay={index * 0.1}>
              <div className="process-step">
                <div className="step-number">0{step.id}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
                {index !== steps.length - 1 && <div className="step-connector"></div>}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
