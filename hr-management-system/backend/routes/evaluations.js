import express from 'express'
import pool from '../config/database.js'

const router = express.Router()

// Get all evaluations
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        ev.*,
        CONCAT(e.nombre, ' ', e.apellido) as empleado_nombre,
        p.titulo_puesto
      FROM Evaluaciones_Desempeno ev
      JOIN Empleados e ON ev.id_empleado = e.id_empleado
      LEFT JOIN Puestos p ON e.id_puesto = p.id_puesto
      ORDER BY ev.fecha_evaluacion DESC
    `)
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get evaluations for an employee
router.get('/employee/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT * FROM Evaluaciones_Desempeno 
      WHERE id_empleado = ? 
      ORDER BY fecha_evaluacion DESC
    `, [req.params.id])
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create evaluation
router.post('/', async (req, res) => {
  try {
    const { id_empleado, fecha_evaluacion, comentarios, calificacion } = req.body
    
    const [result] = await pool.query(
      'INSERT INTO Evaluaciones_Desempeno (id_empleado, fecha_evaluacion, comentarios, calificacion) VALUES (?, ?, ?, ?)',
      [id_empleado, fecha_evaluacion, comentarios, calificacion]
    )
    
    res.status(201).json({ id: result.insertId, message: 'Evaluation created successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update evaluation
router.put('/:id', async (req, res) => {
  try {
    const { fecha_evaluacion, comentarios, calificacion } = req.body
    
    await pool.query(
      'UPDATE Evaluaciones_Desempeno SET fecha_evaluacion = ?, comentarios = ?, calificacion = ? WHERE id_evaluacion = ?',
      [fecha_evaluacion, comentarios, calificacion, req.params.id]
    )
    
    res.json({ message: 'Evaluation updated successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete evaluation
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Evaluaciones_Desempeno WHERE id_evaluacion = ?', [req.params.id])
    res.json({ message: 'Evaluation deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
