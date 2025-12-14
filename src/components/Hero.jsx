import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <div className="ore-glow"></div>
                <div className="grid-overlay"></div>
            </div>
            
            <div className="hero-container container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        <motion.span 
                          initial={{ y: 100, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          className="block-reveal"
                        >
                          Powering
                        </motion.span>
                        <motion.span 
                          initial={{ y: 100, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className="block-reveal text-gradient-gold"
                        >
                          Progress.
                        </motion.span>
                    </h1>
                    
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="hero-subtitle"
                    >
                        From Kolar Gold Fields to the digital frontier. 
                        We deliver elite CCTV, Automation, and Web Solutions.
                    </motion.p>

                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="hero-actions"
                    >
                        <a href="#services" className="btn-primary">Explore Services</a>
                        <a href="#contact" className="btn-outline">Get a Quote</a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
