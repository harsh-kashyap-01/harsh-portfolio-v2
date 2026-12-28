
import './Project.css';

import NotelyImage from '../assets/notely.PNG';
import ButtonFactoryImage from '../assets/button_factory.PNG';

function Project() {
    return (
        <div className="project_container">

            <h1>Things I've built.</h1>

            <sub>
                A collection of projects I've worked on, ideas I've experimented with, and things I've learned along the way.
            </sub>

            <div className="projects_grid">

                {/* Notely */}
                <div className="project_card">

                    <div className="project_image">
                        <img src={NotelyImage} alt="Notely" />
                    </div>

                    <div className="project_info">

                        <div className="project_heading">
                            <h3>Notely</h3>
                            <a href="https://notely-app-eight.vercel.app/" target="_blank" aria-label="View Notely">↗</a>
                        </div>

                        <p>
                            A simple notes app to create, organize, search
                            and manage notes in one place.
                        </p>

                        <div className="project_tech">
                            <span>React</span>
                            <span>CSS</span>
                            <span>LocalStorage</span>
                        </div>

                    </div>
                </div>

                {/* The Button Factory */}
                <div className="project_card">

                    <div className="project_image">
                        <img src={ButtonFactoryImage} alt="The Button Factory" />
                    </div>

                    <div className="project_info">

                        <div className="project_heading">
                            <h3>The Button Factory</h3>
                            <a
                                href="https://the-button-factory.vercel.app/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Visit The Button Factory"
                            >
                                ↗
                            </a>
                        </div>

                        <p>
                            A collection of custom buttons with different
                            styles, animations and copyable code.
                        </p>

                        <div className="project_tech">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Project;
