import { useState } from 'react'
import './App.css'
import EjercicioPronombres from './components/EjercicioPronombres'

function App() {
  const [mostrarEjercicio, setMostrarEjercicio] = useState(false)

  if (mostrarEjercicio) {
    return (
      <div className="app">
        <button className="btn-volver" onClick={() => setMostrarEjercicio(false)}>
          ← Volver al Menú
        </button>
        <EjercicioPronombres />
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📚 Ejercicios de Pronombres en Inglés</h1>
        <p>Profesora - Aprende los pronombres de forma visual e interactiva</p>
      </header>

      <main className="main-menu">
        <div className="ejercicio-card" onClick={() => setMostrarEjercicio(true)}>
          <h2>🎯 Ejercicio de Pronombres</h2>
          <p>Elige el pronombre correcto según la imagen</p>
          <button className="btn-empezar">Empezar</button>
        </div>
      </main>
    </div>
  )
}

export default App
