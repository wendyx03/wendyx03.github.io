
import instagram from '../assets/Ig.png'
import instagramColour from '../assets/IgC.png'
import linkedin from '../assets/linkedin.png'
import linkedinColour from '../assets/linkedinC.png'
import gmail from '../assets/gmail.png'
import gmailColour from '../assets/gmailC.png'

export default function Contact() {
    return (
        <div className="main min-h-screen">
            <div className="contacts-container">
                <ul className="contact">

                    {/* Instagram */}
                    <li>
                        <a
                            href="https://www.instagram.com/wendy_xin_/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                src={instagram}
                                className="default-image"
                                alt="Instagram"
                            />
                            <img
                                src={instagramColour}
                                className="hover-image"
                                alt=""
                            />
                        </a>
                    </li>

                    {/* LinkedIn */}
                    <li>
                        <a
                            href="https://www.linkedin.com/in/wendy-xin03/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                src={linkedin}
                                className="default-image"
                                alt="LinkedIn"
                            />
                            <img
                                src={linkedinColour}
                                className="hover-image"
                                alt=""
                            />
                        </a>
                    </li>

                    {/* Gmail */}
                    <li>
                        <a href="mailto:wendyx137@gmail.com">
                            <img
                                src={gmail}
                                className="default-image"
                                alt="Gmail"
                            />
                            <img
                                src={gmailColour}
                                className="hover-image"
                                alt=""
                            />
                        </a>
                    </li>

                </ul>
            </div>
        </div>
    )
}
