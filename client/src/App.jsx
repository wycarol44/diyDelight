import { Routes, Route, Link } from 'react-router-dom'
import CustomizePage from './pages/CustomizePage'
import CarListPage from './pages/CarListPage'
import CarDetailPage from './pages/CarDetailPage'
import EditCarPage from './pages/EditCarPage'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <Link to="/" className="nav-brand">🚗 DIY Delight</Link>
        <div className="nav-links">
          <Link to="/">Customize</Link>
          <Link to="/cars">My Garage</Link>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<CustomizePage />} />
          <Route path="/cars" element={<CarListPage />} />
          <Route path="/cars/:id" element={<CarDetailPage />} />
          <Route path="/cars/:id/edit" element={<EditCarPage />} />
        </Routes>
      </main>
    </div>
  )
}
