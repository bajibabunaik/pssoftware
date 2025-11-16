const projects = [
    {
      label: "Web Application",
      title: "Admin Dashboard",
      image:
        "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
    {
        label: "Mobile & Web",
        title: "E-Commerce App",
        image: "https://images.pexels.com/photos/5882683/pexels-photo-5882683.jpeg?auto=compress&cs=tinysrgb&w=1200"
      },
      
    {
      label: "Web Application",
      title: "Portfolio Website",
      image:
        "https://images.pexels.com/photos/2706379/pexels-photo-2706379.jpeg?auto=compress&cs=tinysrgb&w=1200"
    }
  ];
  
  function Portfolio() {
    return (
      <section id="portfolio" className="section portfolio">
        <div className="container">
          <div className="section-header center">
            <button className="pill-label">Portfolio</button>
            <h2>Featured Projects</h2>
            <p className="section-sub">
              Discover our latest work and success stories.
            </p>
          </div>
  
          <div className="portfolio-grid">
            {projects.map((p) => (
              <article key={p.title} className="portfolio-card">
                <div className="portfolio-image">
                  <img src={p.image} alt={p.title} />
                  <span className="project-label">{p.label}</span>
                </div>
                <h3>{p.title}</h3>
              </article>
            ))}
          </div>
  
          <div className="center">
            <button className="btn btn-pill btn-outline">View All Projects</button>
          </div>
        </div>
      </section>
    );
  }
  
  export default Portfolio;
  