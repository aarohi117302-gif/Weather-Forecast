
import { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  }

  return (
    <div className="content-page">

      <h1>Contact Us</h1>

      <p>Have any questions? Send us a message.</p>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          required
        />

        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
        />

        <button type="submit">Send Message</button>

      </form>

      {submitted && (
        <p className="success">
          Thank you! Your message has been submitted.
        </p>
      )}

    </div>
  );
}

export default Contact;