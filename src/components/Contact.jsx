import React from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

function Contact({ preview = false }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setForm({ name: "", email: "", message: "" });
    setSubmitted(true);
  };

  const handleChange = (event) => {
    setSubmitted(false);
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  return (
    <section className={`section page-section ${preview ? "" : "inner-page"}`} id="contact">
      <div className="container">
        <div className="section-heading">
          <span className="section-number">03</span>
          <div>
            <div className="eyebrow">SAY HELLO</div>
            <h2>Let's connect</h2>
          </div>
        </div>

        <div className="contact-layout">
          <div className="contact-copy">
            <p className="lead">Whether you want to talk about a post, share a recommendation, or simply say hi, send a message.</p>
            <div className="contact-detail"><Mail size={20} /><span><small>Email</small>kenluigidelatorre14@gmail.com</span></div>
            <div className="contact-detail"><MessageCircle size={20} /><span><small>Message</small>Always happy to hear from you.</span></div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Name<input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required /></label>
            <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required /></label>
            <label>Message<textarea name="message" value={form.message} onChange={handleChange} placeholder="Write your message..." rows="6" required /></label>
            <button className="button button-primary" type="submit"><Send size={17} /> Send message</button>
            {submitted && <p className="form-success">Thanks! Your message is ready.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;