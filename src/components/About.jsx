function About() {
    return (
      <section id="about" className="section about">
        <div className="container about-grid">
          <div className="about-image">
            {/* Replace this <img> src with your own team photo if you have it */}
            <img
              src="https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Team working together"
            />
          </div>
  
          <div className="about-text">
            <p className="section-kicker">About Us</p>
            <h2>Expertise Meets Innovation</h2>
            <p>
              At PS Software Solutions, we&apos;re a team of passionate developers, designers,
              and strategists dedicated to transforming ideas into powerful digital solutions.
            </p>
            <p>
              With years of experience across mobile, web, and backend development, we take a
              design-driven approach to every project, ensuring that functionality and
              aesthetics work in perfect harmony.
            </p>
  
            <button className="btn btn-pill btn-primary">Learn More</button>
          </div>
        </div>
      </section>
    );
  }
  
  export default About;
  