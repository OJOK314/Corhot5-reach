
import "./App.css"
import Day1Page from "./Pages/Day1Page"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Blog from "./Pages/Blog"
import { BrowserRouter,Routes,Route, Link } from "react-router-dom"
import NavBar from "./components/NavBar"


function App() {
  return (
   <div className="app">
    <BrowserRouter>
    <NavBar/>
    <Routes>

      <Route path="/" element={ <Home/>}/>
      <Route path="/Day1Page" element={<Day1Page/>}/>
      <Route path="/Contact" element={<Contact/>} />
       <Route path="/About" element={<About/>} />
       <Route path="/Blog" element={<Blog/>}/>
    
    </Routes>
    </BrowserRouter>

    </div>
 
 
  )
}

export default App
