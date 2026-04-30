import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Register from './views/Register'
import GarageList from './views/GarageList'
import AddGarage from './views/AddGarage'
import AdminPanel from './views/AdminPanel'
import ReservationHistory from './views/ReservationHistory'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="content">
        <Routes>
          <Route path="/" element={
            <div className="hero-section">
              <h1>Bienvenido a ParkShare</h1>
              <p>La plataforma inteligente para compartir tu plaza de garaje.</p>
              <div className="cta-buttons">
                <a href="/garages" className="btn-primary">Buscar Garaje</a>
                <a href="/register" className="btn-secondary">Unirse ahora</a>
              </div>
            </div>
          } />
          <Route path="/register" element={<Register />} />
          <Route path="/garages" element={<GarageList />} />
          <Route path="/add-garage" element={<AddGarage />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/reservations" element={<ReservationHistory />} />
        </Routes>
      </main>
      <footer>
        <p>&copy; 2026 ParkShare - Fundamentos de Ingeniería de Software</p>
      </footer>
    </div>
  )
}

export default App
