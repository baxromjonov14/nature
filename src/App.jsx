import { BrowserRouter, Route, Routes } from "react-router-dom"
import Nav from "./Components/Nav.jsx"
import About from "./Components/About.jsx"
import Gallery from "./Components/Gallery.jsx"
import Projects from "./Components/Projects.jsx"
import Contacts from "./Components/Contacts.jsx"
import Footer from "./Components/Footer.jsx"

const App = () => {
  return (
    <BrowserRouter>
      <Nav />
      <About />
      <Gallery />
      <Projects />
      <Contacts />
      <Footer />
    </BrowserRouter>
  )
}

export default App
