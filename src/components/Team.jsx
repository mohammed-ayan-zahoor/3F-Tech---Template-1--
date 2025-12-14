import React from 'react';
import ScrollReveal from './ScrollReveal';
import './Team.css';

const teamMembers = [
  { id: 1, name: 'Arjun K.', role: 'Founder & Tech Lead', initial: 'A' },
  { id: 2, name: 'Sarah M.', role: 'Creative Director', initial: 'S' },
  { id: 3, name: 'David R.', role: 'Security Ops Head', initial: 'D' },
];

const Team = () => {
  return (
    <section id="team" className="team-section">
      <div className="container">
        <ScrollReveal>
          <h2 className="section-title">The <span className="text-gradient-blue">Team</span></h2>
        </ScrollReveal>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <ScrollReveal key={member.id} delay={index * 0.1}>
              <div className="team-card">
                <div className="member-avatar">
                  <span className="member-initial">{member.initial}</span>
                </div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
