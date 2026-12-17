import "./FeaturesSection.css"
import FeatureCard from "../FeaturesSection/FeatureCard"


const items =[
{
    id:1,
    title:"Free domain",
   
}
,
{
    id:2,
    title:"Site transfers available ",

    
}
,
{
    id:3,
    title:"One-click installs",

   
}
,
{
    id:4,
    title:"Unmetered bandwidth",
  
}
,  
{
    id:5,
    title:"99.9% uptime",
  
    
}
,
{
    id:6,
    title:"Free SSL certificate",
 
    
}




]

export default function FeaturesSection() {
  return (
    <main className="FeaturesSection">
        {
            items.map((p)=>(
             <FeatureCard
             key={p.id}
             title={p.title}
             />
            ))}
    </main>
  )
}












