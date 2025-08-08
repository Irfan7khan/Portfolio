
import './App.css';
import NavBar from './components/NavBar';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact'
import { useRef } from 'react';
import Project from './Pages/Project';

function App() {
  const projectRef = useRef(null)
  const homeref = useRef(null)
  const aboutRef = useRef(null)
  const contactRef = useRef(null)
  const scrollSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" })
  }
  return (
    <div className="App">
      <NavBar
        onHomeClick={() => scrollSection(homeref)}
        onAboutClick={() => scrollSection(aboutRef)}
        onContactClick={() => scrollSection(contactRef)} 
        onProjectClick={() => scrollSection(projectRef)}
      />
      <div ref={homeref}>

        <Home />
      </div>
      <div ref={projectRef} >

        <Project/>
      </div>
      <div ref={aboutRef} >

        <About />
      </div>
      <div ref={contactRef} >

        <Contact />
      </div>
    </div>
  );
}

export default App;
