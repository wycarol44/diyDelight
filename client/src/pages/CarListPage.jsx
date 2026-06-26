import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllCars, deleteCar } from '../services/CarsAPI'
import { formatPrice } from '../utilities/calcPrice'

export default function CarListPage() {
  const [cars, setCars]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  const fetchCars = async () => {
    try {
      const data = await getAllCars()
      setCars(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCars() }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this car?')) return
    try {
      await deleteCar(id)
      setCars(prev => prev.filter(c => c.id !== id))
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) return <p>Loading your garage…</p>
  if (error)   return <p className="error-msg">{error}</p>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>My Garage</h1>
        <Link to="/" className="btn btn-primary">+ New Build</Link>
      </div>

      {cars.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: '#888', marginBottom: '1rem' }}>Your garage is empty.</p>
          <Link to="/" className="btn btn-primary">Build Your First Car</Link>
        </div>
      ) : (
        <div className="car-list">
          {cars.map(car => (
            <div key={car.id} className="car-list-item">
              <div>
                <h3>{car.name}</h3>
                <p>{car.exterior} · {car.engine} · {car.wheels}</p>
                <p style={{ color: '#2d9e5f', fontWeight: '700', marginTop: '0.3rem' }}>
                  {formatPrice(car.total_price)}
                </p>
              </div>
              <div className="car-actions">
                <Link to={`/cars/${car.id}`} className="btn btn-secondary">View</Link>
                <Link to={`/cars/${car.id}/edit`} className="btn btn-primary">Edit</Link>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(car.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
