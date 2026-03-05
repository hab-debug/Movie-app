import React, { useState } from "react";
import "./Contact.css";
import featureImg from "../assets/feature1.png";

const Contact = () => {
  const [formData, setFormData] = useState({name:"", email:"", message:""});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just show success message
    setSuccess(true);
    setFormData({name:"", email:"", message:""});
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <img src={featureImg} alt="Contact Feature" />
        <div className="hero-text">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you! Reach out for support, feedback, or suggestions.</p>
        </div>
      </section>

      <section className="contact-form-section">
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
          {success && <p className="success-msg">Message sent successfully!</p>}
        </form>
      </section>
    </div>
  );
};

export default Contact;