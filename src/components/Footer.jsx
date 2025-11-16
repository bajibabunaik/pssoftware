import logo from "../assets/logo.png";   // ⬅ your logo

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* BRAND + LOGO */}
        <div className="footer-brand">
          <img src={logo} alt="PS Software Solutions" className="footer-logo" />

          <p>Building future-ready digital experiences.</p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h4>Services</h4>
          <span>Android &amp; iOS Development</span>
          <span>Web Development</span>
          <span>UI/UX Design</span>
          <span>Python Backend APIs</span>
        </div>

        {/* SOCIAL */}
        <div className="footer-column">
          <h4>Connect With Us</h4>

          <div className="social-row">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="mailto:contact@pssstech.com" aria-label="Email">✉</a>
            <a href="#" aria-label="X">X</a>
            <a href="#" aria-label="Instagram">IG</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} PS Software Solutions. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
