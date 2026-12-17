import "./IconSocialSection.css"

export default function IconSocialSection({ image, title, Text}) {
  return (
     <div className="colmSocial">
                <div className="rowIcon">
                  <img src={image} alt={title} /> 
                  <h2>{title}</h2>
                </div>
                <p>{Text}</p>
             </div>
  )
}
