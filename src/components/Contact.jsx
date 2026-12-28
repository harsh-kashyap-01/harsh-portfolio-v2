import './Contact.css';

function Contact() {
    return (
        <div className="contact_container">

            <div className="contact_header">
                <span>CONTACT</span>
                <h1>Let's talk.</h1>
                <p>
                    Have an idea, a project, or just want to say hello?
                    My inbox is always open.
                </p>
            </div>

            <div className="contact_content">

                <div className="contact_info">
                    <h2>Get in touch.</h2>

                    <p>
                        I'm always interested in meeting new people,
                        discussing ideas, and exploring opportunities.
                    </p>

                    <div className="contact_links">

                        <a href="mailto:harsh1111kashyap@gmail.com">
                            <span>Email</span>
                            <span>harsh1111kashyap@gmail.com ↗</span>
                        </a>

                        <a
                            href="https://github.com/harsh-kashyap-01"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span>GitHub</span>
                            <span>Visit profile ↗</span>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/harsh-kashyap-98465241b/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span>LinkedIn</span>
                            <span>Connect with me ↗</span>
                        </a>

                    </div>
                </div>

                <div className="contact_message">
                    <h2>Have something in mind?</h2>

                    <p>
                        Whether it's a collaboration, an opportunity,
                        or a simple conversation, feel free to reach out.
                    </p>

                    <a
                        href="mailto:harsh1111kashyap@gmail.com"
                        className="contact_button"
                    >
                        Say Hello ↗
                    </a>
                </div>

            </div>
        </div>
    );
}

export default Contact;