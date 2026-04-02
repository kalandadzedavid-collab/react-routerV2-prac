import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import CardDetails from "./pages/CardDetails"

const App = () => {
  return (
    <>
    
    <Header />

    <main className="mt-auto mb-auto">


    <Routes>

    <Route path="/" element={<Home />}/>
    <Route path="/about" element={<About />}/>
    <Route path="/contact" element={<Contact />}/>
    <Route path="/details/:id" element={<CardDetails />} />
    </Routes>
    </main>
    

    <Footer />

    </>
  )
}

export default App
