const services = [
    {
      icon: "📱",
      title: "Android & iOS App Development",
      desc: "Native and cross-platform mobile solutions that deliver exceptional user experiences on any device."
    },
    {
      icon: "🌐",
      title: "Web App Development",
      desc: "Scalable, responsive web applications built with cutting-edge frameworks and best practices."
    },
    {
      icon: "🎨",
      title: "UI/UX Design Services",
      desc: "User-centered design that combines aesthetics with functionality to create intuitive interfaces."
    },
    {
      icon: "</>",
      title: "Python Backend APIs",
      desc: "Robust, high-performance APIs built with Python to power your applications seamlessly."
    }
  ];
  
  function Services() {
    return (
      <section id="services" className="section services">
        <div className="container">
          <div className="section-header center">
            <button className="pill-label">Our Services</button>
            <h2>What We Offer</h2>
            <p className="section-sub">
              Comprehensive digital solutions tailored to your business needs.
            </p>
          </div>
  
          <div className="services-grid">
            {services.map((s) => (
              <article key={s.title} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export default Services;
  