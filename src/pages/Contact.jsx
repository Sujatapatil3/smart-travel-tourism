
import Inquiry from "./Inquiry";

function Contact() {
  return (
    <div className="contact-section">
      <div className="contact-heading">
        <p className="section-tag">GET IN TOUCH</p>
        <h2>Contact Us</h2>
        <p>
          Have questions or need help planning your next trip?
          We'd love to hear from you.
        </p>
      </div>

      <div className="contact-details">
        <div className="contact-card">
          <h3>Email Us</h3>
          <p>hello.roamora@example.com</p>
        </div>

        <div className="contact-card">
          <h3>India Contact</h3>
          <p>+91 93548 98456</p>
        </div>

        <div className="contact-card">
          <h3>International Contact</h3>
          <p>+1 123 555 7896</p>
        </div>
      </div>

      <Inquiry />
    </div>
  );
}

export default Contact;
