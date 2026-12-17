import "./FeatureCard.css"

export default function FeatureCard({title}) {
  return (
    <div className="cardItem" >
        <h2>{title}</h2>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
    </div>
  )
}
