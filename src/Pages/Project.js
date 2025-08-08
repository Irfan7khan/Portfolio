import React from 'react';
import './Project.css';

const projects = [
  {
    title: 'New-Movies',
    description: 'Built a responsive movie app using React.js and OMDb API with search, browse, and detailed movie info including ratings, release year, and plot.',
    tools: ['React.js', 'JavaScript', 'CSS', 'HTML'],
    liveLink: 'https://new-movies-kohl.vercel.app/',
    sourceLink: 'https://github.com/Irfan7khan/New-Movies'
  },
  {
    title: 'Best-Recipes',
    description: 'Developed a recipe app using React.js and TheMealDB API with recipe search, filtering, and detailed ingredient pages.',
    tools: ['React.js', 'JavaScript', 'CSS', 'HTML'],
    liveLink: 'https://best-recipes-six.vercel.app/',
    sourceLink: 'https://github.com/Irfan7khan/Best-Recipes'
  }
];

const Project = () => {
  return (
    <>
      <h1 className="projecttitle">PROJECTS</h1>
      <div className="project-container">
        <div className="cart-container">
          {projects.map((proj, index) => (
            <div key={index} className="card1">
              <h2 className="BocTitle">{proj.title}</h2>
              <p className="ShortDescription">{proj.description}</p>
              <div className="uselang">
                {proj.tools.map((tool, i) => (
                  <h3 key={i} className="pojectTool">{tool}</h3>
                ))}
              </div>
              <div className="liveButton">
                <a href={proj.liveLink} target="_blank" rel="noopener noreferrer">
                  <button>Live Demo</button>
                </a>
                <a href={proj.sourceLink} target="_blank" rel="noopener noreferrer">
                  <button>View Source</button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Project;
