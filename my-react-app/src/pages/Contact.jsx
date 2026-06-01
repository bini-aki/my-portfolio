function Contact() {
  return (
    <div className="container">
      <h1>Contact Me</h1>

      <form>
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Email" />

        <textarea placeholder="Message"></textarea>

        <button>Send</button>
      </form>
    </div>
  );
}

export default Contact;