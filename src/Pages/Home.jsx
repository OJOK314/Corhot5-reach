import React from 'react'
import ProfileCard from '../components/ProfileCard'
const Home = () => {


  return (
    <div>
      <h1>Welcome Back home from school</h1>
      <p style={{color:"orangered",margin:"20px"}}>this is the home page </p>
      <a href='./pages/day2page' style={{color:"orangered", margin:"20px"}}>practice our page</a>
     <ProfileCard/>

     
    </div>

    
  )
}

export default Home
