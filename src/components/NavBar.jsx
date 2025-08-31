import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <header style={{backgroundColor:"black",display:"flex",margin:"0", justifyContent:"space-between" }} >
      <h1 style={{ border:"none", padding:"5px", fontSize:"16px", color:"white", }}> REACT. JSX</h1>
      <nav >
        <ul style={{display:"flex", listStyle:"none", gap:"20px", alignItems:"center"}}>
            <li> <Link to='/'>Home</Link></li>
            <li ><Link to="/Day1Page">Day1Page</Link></li>
            <li><Link to="/Contact">Contact us</Link></li>
           <li><Link to="/About">About us</Link></li>
           <li><Link to="/Blog">Blog</Link></li>
        </ul>
      </nav>
    </header>
    
  )
}

export default NavBar
