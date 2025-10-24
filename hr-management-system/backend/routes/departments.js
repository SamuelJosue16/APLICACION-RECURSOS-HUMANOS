import express from 'express'
import pool from '../config/database.js'

const router = express.Router()

// Get all departments
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        d.*,
        CONCAT(e.nombre, ' ', e.apellido) as gerente_nombre,
        (SELECT COUNT(*) FROM Empleados WHERE id_departamento = d.id_departamento) as total_empleados
      FROM Departamentos d
      LEFT JOIN Empleados e ON d.id_gerente = e.id_empleado
    `)
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get department by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        d.*,
        CONCAT(e.nombre, ' ', e.apellido) as gerente_nombre
      FROM Departamentos d
      LEFT JOIN Empleados e ON d.id_gerente = e.id_empleado
      WHERE d.id_departamento = ?
    `, [req.params.id])
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Department not found' })
    }
    
    res.json(rows[0])
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create department
router.post('/', async (req, res) => {
  try {
    const { nombre_departamento, id_gerente } = req.body
    
    const [result] = await pool.query(
      'INSERT INTO Departamentos (nombre_departamento, id_gerente) VALUES (?, ?)',
      [nombre_departamento, id_gerente || null]
    )
    
    res.status(201).json({ id: result.insertId, message: 'Department created successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update department
router.put('/:id', async (req, res) => {
  try {
    const { nombre_departamento, id_gerente } = req.body
    
    await pool.query(
      'UPDATE Departamentos SET nombre_departamento = ?, id_gerente = ? WHERE id_departamento = ?',
      [nombre_departamento, id_gerente || null, req.params.id]
    )
    
    res.json({ message: 'Department updated successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete department
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Departamentos WHERE id_departamento = ?', [req.params.id])
    res.json({ message: 'Department deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
