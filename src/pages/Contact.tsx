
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
                src="/assets/Ig.png"
                className="default-image"
                alt="Instagram"
              />
              <img
                src="/assets/IgC.png"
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
                src="/assets/linkedin.png"
                className="default-image"
                alt="LinkedIn"
              />
              <img
                src="/assets/linkedinC.png"
                className="hover-image"
                alt=""
              />
            </a>
          </li>

          {/* Gmail */}
          <li>
            <a href="mailto:wendyx137@gmail.com">
              <img
                src="/assets/gmail.png"
                className="default-image"
                alt="Gmail"
              />
              <img
                src="/assets/gmailC.png"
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