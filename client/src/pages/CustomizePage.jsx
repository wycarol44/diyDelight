import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createCar } from '../services/CarsAPI'
import { PRICES, calcTotalPrice, formatPrice } from '../utilities/calcPrice'
import { validateCarConfig } from '../utilities/validation'

// Maps exterior colors to CSS color values for the live preview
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

const DEFAULT = {
  name:     '',
  exterior: OPTIONS.exterior[0],
  interior: OPTIONS.interior[0],
  wheels:   OPTIONS.wheels[0],
  engine:   OPTIONS.engine[0],
}

export default function CustomizePage() {
  const navigate = useNavigate()
  const [config, setConfig] = useState(DEFAULT)
  const [error, setError]   = useState(null)
  const [saving, setSaving] = useState(false)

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
      await createCar({ ...config, total_price: totalPrice })
      navigate('/cars')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>Build Your Car</h1>

      {/* Live visual preview — color changes with exterior selection */}
      <div
        className="car-preview"
        style={{ background: COLOR_MAP[config.exterior] }}
        title="Car preview updates with your exterior color"
      >
        🚗
      </div>

      <form onSubmit={handleSubmit}>
        {/* Car name */}
        <div className="card">
          <div className="form-group">
            <label htmlFor="car-name">Car Name</label>
            <input
              id="car-name"
              type="text"
              placeholder="e.g. My Dream Ride"
              value={config.name}
              onChange={e => select('name', e.target.value)}
            />
          </div>
        </div>

        {/* Exterior */}
        <div className="card">
          <div className="form-group">
            <label>Exterior Color</label>
            <div className="option-grid">
              {OPTIONS.exterior.map(opt => (
                <button
                  key={opt}
                  type="button"
                  className={`option-pill ${config.exterior === opt ? 'selected' : ''}`}
                  onClick={() => select('exterior', opt)}
                >
                  {opt} (+{formatPrice(PRICES.exterior[opt])})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interior */}
        <div className="card">
          <div className="form-group">
            <label>Interior Style</label>
            <div className="option-grid">
              {OPTIONS.interior.map(opt => (
                <button
                  key={opt}
                  type="button"
                  className={`option-pill ${config.interior === opt ? 'selected' : ''}`}
                  onClick={() => select('interior', opt)}
                >
                  {opt} (+{formatPrice(PRICES.interior[opt])})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Wheels */}
        <div className="card">
          <div className="form-group">
            <label>Wheel Package</label>
            <div className="option-grid">
              {OPTIONS.wheels.map(opt => (
                <button
                  key={opt}
                  type="button"
                  className={`option-pill ${config.wheels === opt ? 'selected' : ''}`}
                  onClick={() => select('wheels', opt)}
                >
                  {opt} (+{formatPrice(PRICES.wheels[opt])})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Engine */}
        <div className="card">
          <div className="form-group">
            <label>Engine</label>
            <div className="option-grid">
              {OPTIONS.engine.map(opt => (
                <button
                  key={opt}
                  type="button"
                  className={`option-pill ${config.engine === opt ? 'selected' : ''}`}
                  onClick={() => select('engine', opt)}
                >
                  {opt} (+{formatPrice(PRICES.engine[opt])})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price + submit */}
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Total Price</p>
          <div className="price-badge">{formatPrice(totalPrice)}</div>
          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save to My Garage'}
          </button>
        </div>
      </form>
    </div>
  )
}
