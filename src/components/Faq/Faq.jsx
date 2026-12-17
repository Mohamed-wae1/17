import "./Faq.css";

const questions = [
  { id: 1, question: "Does web hosting include a website builder?" },
  { id: 2, question: "What are the hosting packages you offer?" },
  { id: 3, question: "Does Web Hosting Include Email?" },
  { id: 4, question: "Can I “Test Drive” Any of Your Products?" },
];

export default function Faq() {
  return (
    <section className="Faq">
      <div className="FaqBox">
        <h2 className="FaqTitle">Frequently Asked Questions</h2>

        <img className="FaqImage" src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/hosting-2-min.png" alt="Servers and laptop" />

        <p className="FaqText">
          Sample text. Click to select the text box. Click again or double click
          to start editing the text. Image from{" "}
          <a href="https://www.freepik.com">Freepik</a>
        </p>

        <div className="FaqList">
          {questions.map((item) => (
            <div className="FaqItem" key={item.id}>
              <span className="FaqQuestion">{item.question}</span>
              <i className="FaqArrow"></i>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}