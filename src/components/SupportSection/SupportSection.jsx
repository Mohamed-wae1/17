import "./SupportSection.css"

export default function SupportSection({
    title,
    text,
    buttonText,
    image
}) {
  return (
    <section className="SupportSection">
      <div className="contentSupport">
        <h2>{title}</h2>
        <p>{text}</p>
        <p className="pContentSupport">Image from <span className="SpanContentSupport"> Freepik</span></p>
        <button>{buttonText}</button>
      </div>
        <img src={image} alt={title}/> 
    </section>
  )
}
