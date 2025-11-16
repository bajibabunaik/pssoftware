import { toast } from "react-toastify";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success(" Message Sent! We'll get back to you shortly.", {
      position: "top-right",
      autoClose: 2500,
    });

    e.target.reset();
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header center">
          <button className="pill-label">Contact Us</button>
          <h2>Let&apos;s Work Together</h2>
          <p className="section-sub">
            Ready to start your next project? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Get in touch</h3>
            <p>
              Have a project in mind? Let&apos;s discuss how we can help bring your ideas to life.
            </p>

            <div className="contact-item">
              <div className="icon-box">✉️</div>
              <div>
                <p className="contact-label">Email</p>
                <p>contact@pssstech.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="icon-box">📞</div>
              <div>
                <p className="contact-label">Phone</p>
                <p>+91 63663 61944</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="icon-box">📍</div>
              <div>
                <p className="contact-label">Location</p>
                <p>Bangalore, Karnataka</p>
              </div>
            </div>

            <div className="note-card">
              “We typically respond within 24 hours and look forward to discussing your project!”
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Name
                <input type="text" placeholder="John Doe" required />
              </label>
            </div>

            <div className="form-row">
              <label>
                Email
                <input type="email" placeholder="john@example.com" required />
              </label>
            </div>

            <div className="form-row">
              <label>
                Subject
                <input type="text" placeholder="Project query" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Message
                <textarea placeholder="Tell us about your project..." rows={4} />
              </label>
            </div>

            <button type="submit" className="btn btn-pill btn-primary full-width">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
