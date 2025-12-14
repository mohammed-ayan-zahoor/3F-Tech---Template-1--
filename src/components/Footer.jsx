import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <h2 className="footer-logo">3F <span className="text-warning">Tech</span></h2>
                    <p className="footer-tagline">Forging the Future in Kolar Gold Fields.</p>
                </div>
                
                <div className="footer-links">
                    <h3>Services</h3>
                    <ul>
                        <li><a href="#services">Education</a></li>
                        <li><a href="#services">CCTV</a></li>
                        <li><a href="#services">Web Development</a></li>
                        <li><a href="#services">Home Automation</a></li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h3>Contact</h3>
                    <p>K.G.F Kolar Gold Fields,<br />Karnataka, India</p>
                    <p className="contact-email">contact@3ftechsol.com</p>
                    <p className="contact-phone">+91 98765 43210</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} 3F Tech Solutions. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
