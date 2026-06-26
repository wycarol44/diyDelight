import { pool } from '../config/database.js'

// GET /api/cars
export const getAllCars = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM custom_cars ORDER BY created_at DESC'
    )
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// GET /api/cars/:id
export const getCar = async (req, res) => {
  try {
    const { id } = req.params
    const result = await pool.query(
      'SELECT * FROM custom_cars WHERE id = $1',
      [id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Car not found' })
    }
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// POST /api/cars
export const createCar = async (req, res) => {
  try {
    const { name, exterior, interior, wheels, engine, total_price } = req.body

    if (!name || !exterior || !interior || !wheels || !engine) {
      return res.status(400).json({ error: 'All fields are required.' })
    }

    // Business rule: V8 Turbo is not compatible with Hybrid option
    if (engine === 'Hybrid 2.0L' && wheels === 'Off-Road 20"') {
      return res.status(400).json({
        error: 'Hybrid engine is not compatible with Off-Road wheels.'
      })
    }

    const result = await pool.query(
      `INSERT INTO custom_cars (name, exterior, interior, wheels, engine, total_price)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, exterior, interior, wheels, engine, total_price]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// PUT /api/cars/:id
export const updateCar = async (req, res) => {
  try {
    const { id } = req.params
    const { name, exterior, interior, wheels, engine, total_price } = req.body

    if (engine === 'Hybrid 2.0L' && wheels === 'Off-Road 20"') {
      return res.status(400).json({
        error: 'Hybrid engine is not compatible with Off-Road wheels.'
      })
    }

    const result = await pool.query(
      `UPDATE custom_cars
       SET name=$1, exterior=$2, interior=$3, wheels=$4, engine=$5, total_price=$6
       WHERE id=$7
       RETURNING *`,
      [name, exterior, interior, wheels, engine, total_price, id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Car not found' })
    }
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// DELETE /api/cars/:id
export const deleteCar = async (req, res) => {
  try {
    const { id } = req.params
    const result = await pool.query(
      'DELETE FROM custom_cars WHERE id=$1 RETURNING *',
      [id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Car not found' })
    }
    res.json({ message: 'Car deleted', car: result.rows[0] })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
