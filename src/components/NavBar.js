import React, { useState } from 'react';
import '../cssComponents/NavBar.css';
import { HiBars3, HiMiniXMark } from "react-icons/hi2";

const NavBar = ({ onHomeClick, onAboutClick, onContactClick, onProjectClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
     
      <div className='container'>
        <div className="nav-container">
         
          <div className="logo-container">
            <h1>Irfan Khan</h1>
          </div>

          
          <div className="links-container">
            <button className='Nav-Links' onClick={onHomeClick}>HOME</button>
            <button className='Nav-Links' onClick={onProjectClick}>PROJECTS</button>
            <button className='Nav-Links' onClick={onAboutClick}>ABOUT</button>
            <button className='Nav-Links' onClick={onContactClick}>CONTACT</button>
          </div>

         
          <button className='openClosed' onClick={toggleSidebar}>
            {isOpen ? <HiMiniXMark /> : <HiBars3 />}
          </button>
        </div>
      </div>

     
      <div className={`sidebar-item ${isOpen ? 'active' : ''}`}>
        <button className="NavSidBar-Links" onClick={() => { onHomeClick(); toggleSidebar(); }}>🏠 Home</button>
        <button className="NavSidBar-Links" onClick={() => { onProjectClick(); toggleSidebar(); }}>📂 Projects</button>
        <button className="NavSidBar-Links" onClick={() => { onAboutClick(); toggleSidebar(); }}>📄 About</button>
        <button className="NavSidBar-Links" onClick={() => { onContactClick(); toggleSidebar(); }}>📞 Contact</button>
      </div>
    </>
  );
};

export default NavBar;
