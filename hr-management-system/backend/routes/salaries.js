import express from 'express'
import pool from '../config/database.js'

const router = express.Router()

// Get all salaries
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        s.*,
        CONCAT(e.nombre, ' ', e.apellido) as empleado_nombre,
        p.titulo_puesto
      FROM Salarios s
      JOIN Empleados e ON s.id_empleado = e.id_empleado
      LEFT JOIN Puestos p ON e.id_puesto = p.id_puesto
      ORDER BY s.fecha_efectiva DESC
    `)
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get salary history for an employee
router.get('/employee/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT * FROM Salarios 
      WHERE id_empleado = ? 
      ORDER BY fecha_efectiva DESC
    `, [req.params.id])
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create salary record
router.post('/', async (req, res) => {
  try {
    const { id_empleado, monto, fecha_efectiva } = req.body
    
    const [result] = await pool.query(
      'INSERT INTO Salarios (id_empleado, monto, fecha_efectiva) VALUES (?, ?, ?)',
      [id_empleado, monto, fecha_efectiva]
    )
    
    res.status(201).json({ id: result.insertId, message: 'Salary record created successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update salary
router.put('/:id', async (req, res) => {
  try {
    const { monto, fecha_efectiva } = req.body
    
    await pool.query(
      'UPDATE Salarios SET monto = ?, fecha_efectiva = ? WHERE id_salario = ?',
      [monto, fecha_efectiva, req.params.id]
    )
    
    res.json({ message: 'Salary updated successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete salary record
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Salarios WHERE id_salario = ?', [req.params.id])
    res.json({ message: 'Salary record deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
