import "./Footer.css";

const contacts = [
  {
    id: 1,
    text: "14 E 12th St, New York",
    svg: (
      <svg viewBox="0 0 24 24">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
    ),
  },
  {
    id: 2,
    text: "+1 299-670-9615",
    svg: (
      <svg viewBox="0 0 24 24">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
  },
  {
    id: 3,
    text: "Live chat",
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
    text: "hi@company.com",
    svg: (
      <svg viewBox="0 0 24 24">
        <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
];

const helpLinks = ["FAQs", "Services", "Contact Us", "News & Blog"];

const serviceLinks = [
  "Shared Hosting",
  "Managed VPS",
  "Dedicated Services",
  "Domain Registration",
];

export default function Footer() {
  return (
    <footer className="Footer">
      <div className="FooterBox">
        <div className="FooterContacts">
          {contacts.map((item) => (
            <div className="FooterContact" key={item.id}>
              {item.svg}
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        <div className="FooterLine"></div>

        <div className="FooterMain">
          <div className="FooterAbout">
            <img src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/logo-hostig-w.png" alt="Hostaro" />
            <h3>
              Reliable web hosting services tailored for your needs. Powered by
              expert support and trusted infrastructure.
            </h3>
            <p>
              Images from <a href="https://www.freepik.com">Freepik</a>
            </p>
          </div>

          <div className="FooterColumn">
            <h4>Help</h4>
            <ul>
              {helpLinks.map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="FooterColumn">
            <h4>Services</h4>
            <ul>
              {serviceLinks.map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}