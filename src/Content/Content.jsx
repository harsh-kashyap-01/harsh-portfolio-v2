
import './Content.css';
import ClickSound from '../../sound/keypress-001.wav';

import { ArrowUpRight, Code2, Sparkles, Mail, ExternalLink } from 'lucide-react';

function Content() {

    const play_sound = () => {
        const audio = new Audio(ClickSound);
        audio.play().catch(() => {});
    };

    const projects = [
        {
            name: 'Notely',
            category: 'PRODUCTIVITY APP',
            description: 'A modern notes app with categories, favorites, archive, trash and search.',
            tech: ['React', 'CSS', 'LocalStorage'],
            status: 'COMPLETED',
            number: '01'
        },
        {
            name: 'The Button Factory',
            category: 'FRONTEND PROJECT',
            description: 'An interactive button collection where users can explore designs and copy their code.',
            tech: ['HTML', 'CSS', 'JavaScript'],
            status: 'COMPLETED',
            number: '02'
        },
        {
            name: 'Finance Tracker',
            category: 'FINANCE APP',
            description: 'A personal finance tracker for managing accounts, income, expenses and transactions.',
            tech: ['React', 'JavaScript', 'Firebase'],
            status: 'IN DEVELOPMENT',
            number: '03'
        },
        {
            name: 'NEVO',
            category: 'WEB PLATFORM',
            description: 'A website designed to showcase applications and digital projects.',
            tech: ['React', 'Vite', 'CSS'],
            status: 'IN DEVELOPMENT',
            number: '04'
        },
        {
            name: 'React Editor',
            category: 'CREATIVE TOOL',
            description: 'An interactive photo and video editing project with a canvas-based editing interface.',
            tech: ['React', 'Konva', 'FFmpeg'],
            status: 'IN DEVELOPMENT',
            number: '05'
        }
    ];

    const skills = [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Vite',
        'Git',
        'GitHub',
        'Firebase',
        'LocalStorage',
        'Responsive Design'
    ];

    return (
        <main className="content_container">

            {/* HERO */}

            <section className="hero_section" id="home">

                <div className="hero_content">

                    <div className="availability">
                        <span className="status_dot"></span>
                        OPEN TO OPPORTUNITIES
                    </div>

                    <p className="hero_intro">HELLO, I'M HARSH</p>

                    <h1>
                        I BUILD
                        <span> THINGS </span>
                        FOR THE WEB.
                    </h1>

                    <p className="hero_description">
                        I'm a frontend developer who enjoys turning ideas
                        into interactive, creative and useful digital experiences.
                    </p>

                    <div className="hero_buttons">

                        <a
                            href="#projects"
                            className="primary_button"
                            onClick={play_sound}
                        >
                            Explore my work
                            <ArrowUpRight size={19} />
                        </a>

                        <a
                            href="#about"
                            className="secondary_button"
                            onClick={play_sound}
                        >
                            More about me
                        </a>

                    </div>

                    <div className="hero_bottom">
                        <span>BASED IN INDIA</span>
                        <span>FRONTEND DEVELOPMENT</span>
                    </div>

                </div>

                <div className="hero_visual">
                    <div className="visual_card">
                        <Code2 size={45} />
                        <span>CREATIVE DEVELOPER</span>
                        <h2>Ideas into<br />experiences.</h2>
                        <div className="visual_card_footer">
                            <span>HTML / CSS / JS / REACT</span>
                            <Sparkles size={19} />
                        </div>
                    </div>
                </div>

            </section>


            {/* ABOUT */}

            <section className="about_section" id="about">

                <div className="section_heading">
                    <span>01 / ABOUT</span>
                    <h2>A LITTLE ABOUT ME.</h2>
                </div>

                <div className="about_content">

                    <h3>
                        I LIKE CREATING
                        <span> THINGS THAT WORK </span>
                        AND LOOK GOOD.
                    </h3>

                    <div className="about_text">
                        <p>
                            I'm a self-taught frontend developer interested
                            in web development, UI design and creative projects.
                        </p>

                        <p>
                            I enjoy experimenting with new ideas, learning
                            new technologies and building projects that
                            solve real problems.
                        </p>

                        <p>
                            I'm currently improving my React skills and
                            working towards becoming a better developer
                            with every project I build.
                        </p>
                    </div>

                </div>

            </section>


            {/* SKILLS */}

            <section className="skills_section" id="skills">

                <div className="section_heading">
                    <span>02 / SKILLS</span>
                    <h2>MY TOOLKIT.</h2>
                </div>

                <p className="section_description">
                    Technologies and tools I use while building things.
                </p>

                <div className="skills_grid">

                    {skills.map((skill, index) => (
                        <div className="skill_item" key={skill}>
                            <span>0{index + 1}</span>
                            <h3>{skill}</h3>
                            <ArrowUpRight size={18} />
                        </div>
                    ))}

                </div>

            </section>


            {/* PROJECTS */}

            <section className="projects_section" id="projects">

                <div className="section_heading">
                    <span>03 / SELECTED WORK</span>
                    <h2>THINGS I'VE BUILT.</h2>
                </div>

                <p className="section_description">
                    A collection of experiments, ideas and projects
                    I've worked on.
                </p>

                <div className="projects_grid">

                    {projects.map((project) => (
                        <article className="project_card" key={project.name}>

                            <div className="project_top">
                                <span>{project.category}</span>
                                <span>{project.number}</span>
                            </div>

                            <div className="project_preview">
                                <Code2 size={45} />
                                <span>{project.name}</span>
                            </div>

                            <div className="project_info">

                                <div className="project_title">
                                    <h3>{project.name}</h3>
                                    <ArrowUpRight size={22} />
                                </div>

                                <p>{project.description}</p>

                                <div className="project_tech">
                                    {project.tech.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                                <div className="project_footer">
                                    <span>{project.status}</span>
                                    <a href="#contact" onClick={play_sound}>
                                        DISCUSS PROJECT
                                        <ExternalLink size={15} />
                                    </a>
                                </div>

                            </div>

                        </article>
                    ))}

                </div>

            </section>


            {/* CURRENTLY LEARNING */}

            <section className="learning_section" id="learning">

                <div className="section_heading">
                    <span>04 / WHAT'S NEXT</span>
                    <h2>ALWAYS BUILDING.</h2>
                </div>

                <div className="learning_content">
                    <Sparkles size={35} />

                    <h3>BETTER IDEAS. BETTER EXECUTION.</h3>

                    <p>
                        Currently exploring better React architecture,
                        component communication, animations and creative
                        frontend experiences.
                    </p>
                </div>

            </section>


            {/* CONTACT */}

            <section className="contact_section" id="contact">

                <span>05 / GET IN TOUCH</span>

                <h2>
                    HAVE AN IDEA?
                    <br />
                    <span>LET'S BUILD IT.</span>
                </h2>

                <p>
                    I'm always interested in learning, collaborating
                    and working on interesting projects.
                </p>

                <a
                    href="mailto:YOUR_EMAIL@example.com"
                    className="primary_button"
                    onClick={play_sound}
                >
                    <Mail size={19} />
                    Say hello
                    <ArrowUpRight size={19} />
                </a>

            </section>


            {/* FOOTER */}

            <footer className="footer_section">

                <h3>HARSH KASHYAP.</h3>

                <p>DESIGNED & BUILT WITH REACT.</p>

                <a href="#home" onClick={play_sound}>
                    BACK TO TOP ↑
                </a>

                <span>© 2026 ALL RIGHTS RESERVED.</span>

            </footer>

        </main>
    );
}

export default Content;
