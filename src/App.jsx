import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Inicio from './Inicio'
import ArbolNavideño from './ArbolNavideño'
import Villancicos from './Villancicos'
import Regalos from './Regalos'
import Recetas from './Recetas'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-light">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Navidad 2025</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">Inicio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/ArbolNavideño">Árbol Navideño</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/Villancicos">Villancicos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/Regalos">Regalos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/Recetas">Recetas</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio></Inicio>}></Route>
        <Route path='/ArbolNavideño' element={<ArbolNavideño></ArbolNavideño>}></Route>
        <Route path='/Villancicos' element={<Villancicos></Villancicos>}></Route>
        <Route path='/Regalos' element={<Regalos></Regalos>}></Route>
        <Route path='/Recetas' element={<Recetas></Recetas>}></Route>
      </Routes>

      <footer className="bg-dark text-white mt-5">
        <div className="bg-dark py-3">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 text-center mb-4">
                <p className="fs-5 mb-0">Vive el espíritu navideño en cada click</p>
              </div>
            </div>
            
            <div className="row justify-content-center">
              <div className="col-md-6 text-center">
                <div className="fs-5">
                  <p className="mb-2">📧 contacto@navidad.edu.co</p>
                  <p className="mb-0">📞 +591 123 456 78</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-2 bg-black">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                <p className="mb-0 small">© 2025 - <strong>Proyecto Universitario</strong></p>
              </div>
              <div className="col-md-6 text-center text-md-end">
                <p className="mb-0 small">Desarrollado por: Alejandra P. Bravo Iriarte</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
export default App
