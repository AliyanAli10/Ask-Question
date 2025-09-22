import React, { useState } from "react";
import "./styles/Contact.css";

const Contact = ({ message }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! We will contact you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="contact-page">
      <header className="contact-header">
        <h1>Contact Us</h1>
        {message && <small className="top-message">{message}</small>}
        <p>Have a question? We’re here to help and answer any question you might have.</p>
      </header>

      <section className="contact-container">

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              placeholder="Message subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </label>

          <button type="submit" className="send-btn">Send Message</button>
        </form>


        <div className="contact-info">
          <h2>Our Contact Info</h2>
          <p>Email: <a href="mailto:support@askquery.com">support@askquery.com</a></p>
          <p>Phone: +92 312 6335614</p>
          <p>Address: Rawalpindi, Pakistan</p>
        </div>
      </section>
    </main>
  );
};

export default Contact;
