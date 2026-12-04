import {
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaXTwitter,
} from "react-icons/fa6";

function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/sachintambre-309732217",
      icon: FaLinkedin,
      className: "social-linkedin",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/",
      icon: FaInstagram,
      className: "social-instagram",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/9606402174",
      icon: FaWhatsapp,
      className: "social-whatsapp",
    },
    {
      name: "Email",
      url: "mailto:sachinvtambre@gmail.com",
      icon: FaEnvelope,
      className: "social-email",
    },
    {
      name: "X",
      url: "https://x.com/",
      icon: FaXTwitter,
      className: "social-x",
    },
  ];

  return (
    <footer className="textutils-footer" id="about">
      <div className="footer-brand">
        <div>
          <h4>TextUtils</h4>
          <p>Your All-in-One Text Toolkit</p>
        </div>
      </div>
      <div className="footer-social-section">
        <h5>Connect With Us</h5>
        <div className="textform-social-icons">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target={social.name === "Email" ? undefined : "_blank"}
                rel={
                  social.name === "Email" ? undefined : "noopener noreferrer"
                }
                aria-label={social.name}
                title={social.name}
                className={`social-icon ${social.className}`}
              >
                <Icon aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
      <div className="footer-divider"></div>
      <div className="footer-bottom">
        <p>© {currentYear} TextUtils. All rights reserved.</p>
        <span>Simple • Fast • Easy to Use</span>
      </div>
    </footer>
  );
}

export default Footer;
