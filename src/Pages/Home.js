import React from 'react';
import './Home.css';
import heroImage from '../Images/laptop-with-program-code-isometric-icon-software-development-programming-applications-dark-neon.png';

const Home = () => {
  return (
    <div className="home-container">
      <div className="content">
        
        {/* Left Text Section */}
        <div className="heroBox1">
          <span className="heroTextTitle">Hello</span>
          <div className="myslef">
            <span className="heroText">I'm</span>{" "}
            <span className="name">Irfan Khan</span>
          </div>

          <span className="heroTextHadding">Frontend Developer</span>

          <p className="heroSubText">
            I specialize in building responsive and user-friendly websites using
            <span className="highlight"> React.js</span>, 
            <span className="highlight"> JavaScript</span>, and modern web tools.
          </p>

          <div className="buttonDiv">
            <button>Resume</button>
            <button>Contact Me</button>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="heroBox2">
          <img src={heroImage} alt="Laptop with code" />
        </div>
      </div>
    </div>
  );
};

export default Home;
