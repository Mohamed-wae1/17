import "./Launch.css";

export default function Launch() {
  function send(e) {
    e.preventDefault();
  }

  return (
    <section className="Launch">
      <div className="LaunchBox">
        <h2 className="LaunchTitle">Launch Now & Get a Free $100 Trial Bonus</h2>

        <p className="LaunchText">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit nullam nunc
          justo sagittis suscipit ultrices. Sample text. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit nullam nunc justo sagittis suscipit
          ultrices.
        </p>

        <form className="LaunchForm" onSubmit={send}>
          <div className="LaunchField">
            <label htmlFor="launch-name">Name</label>
            <input id="launch-name" type="text" placeholder="Enter your Name" />
          </div>

          <div className="LaunchField">
            <label htmlFor="launch-email">Email</label>
            <input
              id="launch-email"
              type="email"
              placeholder="Enter a valid email address"
            />
          </div>

          <button className="LaunchButton" type="submit">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}