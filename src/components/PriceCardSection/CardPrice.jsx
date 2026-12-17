import "./CardPrice.css"


export default function CardPrice({title,price,description,Text}) {
  return (
    <section className="card" >
        <div className="titleCard">
            <h2>{title}</h2>
        </div>
        <div className="colSpanCard">
            <span>{price}</span>
            <p>PER MONTH</p>
        </div>
         <p>Unlimited Support</p>
           <p>5GB Server Space</p>
           <p>2 Users per Project</p>
         <p>{description}</p>
        <p>{Text}</p>
        
        <button>CHOOSE PLAN</button>

    </section>
  )
}
