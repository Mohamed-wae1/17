import "./PriceCardSection.css"
import CardPrice from "./CardPrice"

const cards = [
    {
        id:1,
        title:"HATCHLING PLAN",
        description:"Email Integration",
        price:"$25",
        Text:"Unlimited Download"
    },
    {
        id:2,
        title:"BABY PLA​N",
        description:"Unlimited Support ",
        price:"$59",
        Text:"5GB Server Space"
    },
    {
        id:3,
        title:"BUSINESS PLAN",
        description:"Email Integration ",
        price:"$79",
        Text:"Unlimited Download"
    },
]

export default function PriceCardSection() {
  return (
    <div className="PriceCardSection">
        <h3>Choose Your Hosting Plan</h3>
        <div className="CardsGrid">
            {
                cards.map((e)=>(
                 <CardPrice 
                 key={e.id}
                 title={e.title}
                 price={e.price}
                 Text={e.Text}
                 description={e.description}
                 />

                ))}
        </div>

    </div>
  )
}
