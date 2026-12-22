
import "../component/ContactUs.css";

function ContactUs() {
  return (
    <div className="ct-page">

      <section className="ct-hero">
        <div className="ct-container">
          <span className="ct-tag">WE'D LOVE TO HEAR FROM YOU</span>
          <h1>
            Let's Start a <span>Conversation.</span>
          </h1>
          <p>
            Have a question, suggestion or feedback?
            We're always happy to hear from you.
          </p>
        </div>
      </section>

      <section className="ct-main">
        <div className="ct-container ct-grid">

          <div className="ct-info">
            <span className="ct-tag">GET IN TOUCH</span>
            <h2>
              We're Here to <span>Help You.</span>
            </h2>
            <p className="ct-description">
              Whether you have a question about your order,
              need assistance or simply want to share your
              experience, our team is ready to help.
            </p>

            <div className="ct-details">

              <div className="ct-item">
                <div className="ct-icon">✉</div>
                <div>
                  <h3>Email Us</h3>
                  <p>support@foodiehub.com</p>
                </div>
              </div>

              <div className="ct-item">
                <div className="ct-icon">☎</div>
                <div>
                  <h3>Call Us</h3>
                  <p>+91 98765 43210</p>
                </div>
              </div>

              <div className="ct-item">
                <div className="ct-icon">⌖</div>
                <div>
                  <h3>Our Location</h3>
                  <p>Jabalpur, Madhya Pradesh, India</p>
                </div>
              </div>

            </div>

            <div className="ct-social">
              <h3>Connect With Us</h3>
              <div className="ct-social-links">
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>

          <div className="ct-form-box">
            <span className="ct-tag">SEND US A MESSAGE</span>
            <h2>Drop Us a <span>Line.</span></h2>
            <p className="ct-form-description">
              Fill out the form below and we'll get back to you.
            </p>

            <form className="ct-form">
              <div className="ct-input-group">
                <label>Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="ct-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                />
              </div>

              <div className="ct-input-group">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="What is this regarding?"
                />
              </div>

              <div className="ct-input-group">
                <label>Your Message</label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                />
              </div>

              <button type="submit" className="ct-submit">
                Send Message →
              </button>
            </form>
          </div>

        </div>
      </section>

      <section className="ct-bottom">
        <div className="ct-container">
          <h2>Good Food. Great Conversations.</h2>
          <p>
            Your feedback makes our FoodieHub family better every day.
          </p>
        </div>
      </section>

    </div>
  );
}

export default ContactUs;
