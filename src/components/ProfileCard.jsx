import image from "../assets/IMG_20230812_111659_530.jpg"
import "./ProfileCard.css"

const ProfileCard = () => {
  return (
    <div className="container">
     <div className="card">
        <img src={image} alt='ProfilCard'/>
        <p className="p">JOHN DEO</p>
     </div>
     
    </div>
  )
}

export default ProfileCard
