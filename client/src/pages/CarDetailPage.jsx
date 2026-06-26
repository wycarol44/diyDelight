import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getCar, deleteCar } from '../services/CarsAPI'
import { formatPrice } from '../utilities/calcPrice'

const COLOR_MAP = {
  'Midnight Black': '#1a1a1a',
  'Pearl White':    '#f0f0ec',
  'Racing Red':     '#c0392b',
  'Ocean Blue':     '#2980b9',
  'Forest Green':   '#27ae60',
}

export default function CarDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [car, setCar]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    getCar(id)
      .then(setCar)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!confirm('Delete this car?')) return
    try {
      await deleteCar(id)
      navigate('/cars')
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) return <p>Loading…</p>
  if (error)   return <p className="error-msg">{error}</p>
  if (!car)    return <p>Car not found.</p>

  return (
    <div>
      <Link to="/cars" style={{ color: '#4361ee', textDecoration: 'none', fontSize: '0.9rem' }}>
        ← Back to Garage
      </Link>

      <h1 style={{ margin: '1rem 0' }}>{car.name}</h1>

      <div
        className="car-preview"
        style={{ background: COLOR_MAP[car.exterior] ?? '#ccc' }}
      >
        🚗
      </div>

      <div className="card">
        <div className="detail-grid">
          {[
            { label: 'Exterior', value: car.exterior },
            { label: 'Interior', value: car.interior },
            { label: 'Wheels',   value: car.wheels },
            { label: 'Engine',   value: car.engine },
          ].map(({ label, value }) => (
            <div key={label} className="detail-item">
              <div className="label">{label}</div>
              <div className="value">{value}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Total Price</p>
          <div className="price-badge">{formatPrice(car.total_price)}</div>
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', marginTop: '1rem' }}>
          <Link to={`/cars/${car.id}/edit`} className="btn btn-primary">Edit Build</Link>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  )
}
