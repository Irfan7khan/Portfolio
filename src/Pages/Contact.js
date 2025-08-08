import React from 'react';
import './Contact.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      
      {/* Left Info */}
      <div className="footer-info">
        <p>© {new Date().getFullYear()} Irfan Khan. All rights reserved.</p>
        <p><FaPhone /> 9696255752</p>
        <p><FaEnvelope /> ik854997@gmail.com</p>
      </div>

      {/* Social Icons */}
      <div className="social">
        <a href="https://github.com/Irfan7khan" target="_blank" rel="noreferrer"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/irfan-khan-5215b" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        <a href="mailto:ik854997@gmail.com"><FaEnvelope /></a>
      </div>
    </div>
  </footer>
);

export default Footer;
