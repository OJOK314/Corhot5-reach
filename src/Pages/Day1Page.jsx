import Form from "../components/Form"
import image from "../assets/Photo8.jpg"
import photo from "../assets/photo9.jpg"
import photo7 from "../assets/photo7.jpg"
import photo6 from "../assets/photo6.jpg"

const Day1Page = () => {
    
let name = "joseph"

  return (
    <div>
        <h1>{name}</h1>
      <img src={image} alt=""/>
      <img src={photo} alt=""/>
      <img src={photo7} alt=""/>
       <img src={photo6} alt=""/>
      {console.log ("React is cool")}
      <p className="p" style={{textDecoration:"underline", cursor:"pointer", color:"white"}}>this is jsx code</p>
      
      <p className="p">{1+2}</p>
      <Form/>
      
    </div>
  )
}

export default Day1Page
