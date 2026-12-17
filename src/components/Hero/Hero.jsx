
import "./Hero.css"

export default function Hero({image,title}) {
  return (
    <main>
      <section className="heroSection">
        <img className="imgSection" src={image} alt="page"></img>
        <div className="contentSection">
          <div className="headerContent">
            <img src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/785116.png" alt="icon"></img>
            <p>Don't miss limited-time savings:</p>
            <span> Savings 20%</span>
          </div>
          <h2>{title}</h2>
          <p className="midContent" >Image from <span className="spanMidContent">Freepik</span></p>
          <div className="bottomContent">
            <button>Get Started</button>
            <div className="colBottomContent">
              <p >Starting at only</p>
              <span>$4.75/mo*</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
