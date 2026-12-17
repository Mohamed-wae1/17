import "./Help.css";

const icons = [
  {
    id: 1,
    svg: (
      <svg viewBox="0 0 24 24">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
    ),
  },
  {
    id: 2,
    svg: (
      <svg viewBox="0 0 24 24">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
  },
  {
    id: 3,
    svg: (
      <svg viewBox="0 0 24 24">
        <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
        <circle cx="8" cy="10" r="1.3" fill="#1f4fd8" />
        <circle cx="12" cy="10" r="1.3" fill="#1f4fd8" />
        <circle cx="16" cy="10" r="1.3" fill="#1f4fd8" />
      </svg>
    ),
  },
  {
    id: 4,
    svg: (
      <svg viewBox="0 0 24 24">
        <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
];

export default function Help() {
  function send(e) {
    e.preventDefault();
  }

  return (
    <section className="Help">
      <div className="HelpBox">
        <h2 className="HelpTitle">Need Some Help?</h2>

        <div className="HelpCard">
          <div className="HelpInfo">
            <div className="HelpPart">
              <h3>Contact Sales</h3>
              <p>T: (010) 456 7890</p>
              <p>
                E: <a href="mailto:sales@hostingdomain.com">sales@hostingdomain.com</a>
              </p>
            </div>

            <div className="HelpPart">
              <h3>Service Hours:</h3>
              <p>Monday to Friday : 9am – 7pm</p>
            </div>

            <div className="HelpPart">
              <h3>Office Address:</h3>
              <p>822 Fancher Drive, Texas, USA</p>
            </div>
          </div>

          <form className="HelpForm" onSubmit={send}>
            <h3>Need help? Get in touch</h3>
            <input type="text" placeholder="Enter your Name" />
            <input type="email" placeholder="Enter a valid email address" />
            <textarea placeholder="Enter your message" rows="4"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}