
import './About.css'

function About(){
    return(
        <>
        <div className="about_container">

    <div className="about_header">
        <span>GET TO KNOW ME</span>
        <h1>A little about me.</h1>
        <p>
            Not just a developer, but someone who loves creating,
            experimenting and learning new things.
        </p>
    </div>

    <div className="about_content">

        <div className="about_text">

            <h2>Hey, I'm Harsh.</h2>

            <p>
                I'm a self-taught frontend developer who enjoys
                building things for the web. I started with HTML,
                CSS and JavaScript, and eventually found my way
                into React.
            </p>

            <p>
                I enjoy turning random ideas into real projects.
                Whether it's a small experiment or a complete
                application, I love figuring things out and
                bringing ideas to life through code.
            </p>

            <p>
                I'm still learning, still experimenting, and
                always looking for something new to build.
            </p>

            <div className="about_details">

                <div className="about_detail">
                    <span>01</span>
                    <h3>Currently learning</h3>
                    <p>React & JavaScript</p>
                </div>

                <div className="about_detail">
                    <span>02</span>
                    <h3>Interested in</h3>
                    <p>Frontend & UI Design</p>
                </div>

                <div className="about_detail">
                    <span>03</span>
                    <h3>My approach</h3>
                    <p>Learn by building</p>
                </div>

            </div>

        </div>

    </div>

</div>
        </>
    );
}

export default About