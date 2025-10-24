import express from 'express'
import pool from '../config/database.js'

const router = express.Router()

// Get all positions
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Puestos')
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get position by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Puestos WHERE id_puesto = ?', [req.params.id])
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Position not found' })
    }
    
    res.json(rows[0])
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create position
router.post('/', async (req, res) => {
  try {
    const { titulo_puesto, descripcion, nivel_salarial_min, nivel_salarial_max } = req.body
    
    const [result] = await pool.query(
      'INSERT INTO Puestos (titulo_puesto, descripcion, nivel_salarial_min, nivel_salarial_max) VALUES (?, ?, ?, ?)',
      [titulo_puesto, descripcion, nivel_salarial_min, nivel_salarial_max]
    )
    
    res.status(201).json({ id: result.insertId, message: 'Position created successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update position
router.put('/:id', async (req, res) => {
  try {
    const { titulo_puesto, descripcion, nivel_salarial_min, nivel_salarial_max } = req.body
    
    await pool.query(
      'UPDATE Puestos SET titulo_puesto = ?, descripcion = ?, nivel_salarial_min = ?, nivel_salarial_max = ? WHERE id_puesto = ?',
      [titulo_puesto, descripcion, nivel_salarial_min, nivel_salarial_max, req.params.id]
    )
    
    res.json({ message: 'Position updated successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete position
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Puestos WHERE id_puesto = ?', [req.params.id])
    res.json({ message: 'Position deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
