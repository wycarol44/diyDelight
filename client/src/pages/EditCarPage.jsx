import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getCar, updateCar } from '../services/CarsAPI'
import { PRICES, calcTotalPrice, formatPrice } from '../utilities/calcPrice'
import { validateCarConfig } from '../utilities/validation'

const COLOR_MAP = {
  'Midnight Black': '#1a1a1a',
  'Pearl White':    '#f0f0ec',
  'Racing Red':     '#c0392b',
  'Ocean Blue':     '#2980b9',
  'Forest Green':   '#27ae60',
}

const OPTIONS = {
  exterior: Object.keys(PRICES.exterior),
  interior: Object.keys(PRICES.interior),
  wheels:   Object.keys(PRICES.wheels),
  engine:   Object.keys(PRICES.engine),
}

export default function EditCarPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [config, setConfig] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getCar(id)
      .then(car => setConfig({
        name:     car.name,
        exterior: car.exterior,
        interior: car.interior,
        wheels:   car.wheels,
        engine:   car.engine,
      }))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading…</p>
  if (error && !config) return <p className="error-msg">{error}</p>

  const totalPrice = calcTotalPrice(config)

  const select = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: value }))
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validateCarConfig(config)
    if (validationError) { setError(validationError); return }

    setSaving(true)
    try {
      await updateCar(id, { ...config, total_price: totalPrice })
      navigate(`/cars/${id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>Edit Build</h1>

      <div
        className="car-preview"
        style={{ background: COLOR_MAP[config.exterior] ?? '#ccc' }}
      >
        🚗
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card">
          <div className="form-group">
            <label>Car Name</label>
            <input
              type="text"
              value={config.name}
              onChange={e => select('name', e.target.value)}
            />
          </div>
        </div>

        {[
          { field: 'exterior', label: 'Exterior Color' },
          { field: 'interior', label: 'Interior Style' },
          { field: 'wheels',   label: 'Wheel Package' },
          { field: 'engine',   label: 'Engine' },
        ].map(({ field, label }) => (
          <div className="card" key={field}>
            <div className="form-group">
              <label>{label}</label>
              <div className="option-grid">
                {OPTIONS[field].map(opt => (
                  <button
                    key={opt}
                    type="button"
                    className={`option-pill ${config[field] === opt ? 'selected' : ''}`}
                    onClick={() => select(field, opt)}
                  >
                    {opt} (+{formatPrice(PRICES[field][opt])})
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}

        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Total Price</p>
          <div className="price-badge">{formatPrice(totalPrice)}</div>
          {error && <p className="error-msg">{error}</p>}
          <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center' }}>
            <button type="submit" className="btn btn-success" disabled={saving}>
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate(`/cars/${id}`)}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
