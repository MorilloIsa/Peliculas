import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Inicio from "./pages/Inicio"
import Detalle from "./pages/Detalle"
import Tendencia from "./pages/Tendencia"
import Categorias from "./pages/Categorias"

const App = () => {
  return (
    <BrowserRouter>
    <div className="app">
    
      <Header/>
      <Routes>

        <Route path="/" element={<Inicio/>}/>
        <Route path="/inicio" element={<Inicio/>}/>
        <Route path="/detalle/:id/:titulo" element={<Detalle/>}/>
        <Route path="/tendencia" element={<Tendencia/>}/>
        <Route path="/categorias" element={<Categorias/>}/>
        <Route path="/*" element={<Inicio/>}/>



      </Routes>
      <Footer/>

    </div>
    </BrowserRouter>
    
  )
}

export default App