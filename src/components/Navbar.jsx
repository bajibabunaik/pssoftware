import logo from "../assets/logo.png";  



function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">

        {/* LOGO SECTION */}
        <div className="logo">
          <img src={logo} alt="PS Software Solutions" className="logo-img" />

          <div className="logo-text">
            <span>PS Software</span>
            <span className="logo-sub">Solutions</span>
          </div>
        </div>

        {/* NAV LINKS */}
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Projects</a>
          <a href="#contact">Contact Us</a>
        </nav>

        {/* CTA BUTTON */}
        <button className="btn btn-pill btn-primary-light">Let&apos;s talk</button>
      </div>
    </header>
  );
}

export default Navbar;
