
const Contact = () => {
  return (
    <div className="form-box">
      <h2>Contact Us</h2>
      <form onSubmit={(e) => { e.preventDefault(); alert("Message Sent!"); }}>
        <div className="form-group">
          <input type="text" placeholder="Your Name" required />
        </div>
        <div className="form-group">
          <input type="email" placeholder="Your Email" required />
        </div>
        <div className="form-group">
          <input type="text" placeholder="Your Message" required />
        </div>
        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
