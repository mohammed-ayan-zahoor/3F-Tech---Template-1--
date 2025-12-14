import React from 'react';
import ScrollReveal from './ScrollReveal';
import './Clients.css';

const clients = [
  'TechCorp', 'SecureNet', 'FutureHome', 'EduSmart', 'GoldSights', 'RapidSystems',
  'CyberGuard', 'K-Tech', 'AutoLife', 'Visionary', 'NextGen Ops', 'CoreSystems'
];

const Clients = () => {
  return (
    <section id="clients" className="clients-section">
      <div className="container overflow-hidden">
        <ScrollReveal>
          <h2 className="section-title text-center">Trusted <span className="text-gradient-gold">By</span></h2>
        </ScrollReveal>
        
        <div className="marquee-container">
          {/* First set of items */}
          <div className="marquee-content">
            {clients.map((client, index) => (
              <div key={`a-${index}`} className="client-logo-placeholder">
                {client}
              </div>
            ))}
          </div>
          
          {/* Second set of items for seamless loop */}
          <div className="marquee-content aria-hidden">
            {clients.map((client, index) => (
              <div key={`b-${index}`} className="client-logo-placeholder">
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
