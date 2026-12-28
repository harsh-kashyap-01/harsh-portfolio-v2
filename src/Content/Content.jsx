import './Content.css';

import Home from '../components/Home.jsx';
import Project from '../components/Project.jsx';
import About from '../components/About.jsx';
import Contact from '../components/Contact.jsx';

function Content({ activePage }) {
    return (
        <main className="content_container">
            {activePage === 'home' && <Home />}
            {activePage === 'projects' && <Project />}
            {activePage === 'about' && <About />}
            {activePage === 'contact' && <Contact />}
        </main>
    );
}

export default Content;