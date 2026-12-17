import "./Cards.css"

export default function Card({image, title ,price, targetId }) {
  return (
    <a href={targetId} className="Card">
      <div className="icon">
        <img src={image} alt={title}/>
      </div>
      <h3 className="title">{title}</h3>
      <p className="price">{price}</p>
      <span className="arrow">⬇</span>
    </a>
  )
}
