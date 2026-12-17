import "./FastHosting.css";

const stats = [
  { id: 1, number: "300+", title: "Growth year on year", text: "Ut enim ad minim veniam" },
  { id: 2, number: "4.7M", title: "Hosted Websites", text: "Ut enim ad minim veniam" },
];

export default function FastHosting() {
  return (
    <section className="FastHosting">
      <div className="FastBox">
        <div className="FastImage">
          <img src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/server-min.png" alt="Fast Hosting Solutions" />
        </div>

        <div className="FastContent">
          <h2 className="FastTitle">Fast Hosting Solutions</h2>
          <p className="FastText">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, qui officia deserunt mollit anim. Image
            from <a href="https://www.freepik.com">Freepik</a>
          </p>

          <div className="FastLine"></div>

          <div className="FastStats">
            {stats.map((item) => (
              <div className="FastStat" key={item.id}>
                <h3>{item.number}</h3>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}