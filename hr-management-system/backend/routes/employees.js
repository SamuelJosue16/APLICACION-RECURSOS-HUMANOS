import express from 'express'
import pool from '../config/database.js'

const router = express.Router()

// Get all employees
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        e.*,
        d.nombre_departamento,
        p.titulo_puesto,
        (SELECT monto FROM Salarios WHERE id_empleado = e.id_empleado ORDER BY fecha_efectiva DESC LIMIT 1) as salario_actual
      FROM Empleados e
      LEFT JOIN Departamentos d ON e.id_departamento = d.id_departamento
      LEFT JOIN Puestos p ON e.id_puesto = p.id_puesto
    `)
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get employee by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        e.*,
        d.nombre_departamento,
        p.titulo_puesto,
        (SELECT monto FROM Salarios WHERE id_empleado = e.id_empleado ORDER BY fecha_efectiva DESC LIMIT 1) as salario_actual
      FROM Empleados e
      LEFT JOIN Departamentos d ON e.id_departamento = d.id_departamento
      LEFT JOIN Puestos p ON e.id_puesto = p.id_puesto
      WHERE e.id_empleado = ?
    `, [req.params.id])
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Employee not found' })
    }
    
    res.json(rows[0])
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create employee
router.post('/', async (req, res) => {
  try {
    const { nombre, apellido, fecha_nacimiento, direccion, telefono, correo_electronico, fecha_contratacion, id_departamento, id_puesto } = req.body
    
    const [result] = await pool.query(
      'INSERT INTO Empleados (nombre, apellido, fecha_nacimiento, direccion, telefono, correo_electronico, fecha_contratacion, id_departamento, id_puesto) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [nombre, apellido, fecha_nacimiento, direccion, telefono, correo_electronico, fecha_contratacion, id_departamento, id_puesto]
    )
    
    res.status(201).json({ id: result.insertId, message: 'Employee created successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update employee
router.put('/:id', async (req, res) => {
  try {
    const { nombre, apellido, fecha_nacimiento, direccion, telefono, correo_electronico, fecha_contratacion, id_departamento, id_puesto } = req.body
    
    await pool.query(
      'UPDATE Empleados SET nombre = ?, apellido = ?, fecha_nacimiento = ?, direccion = ?, telefono = ?, correo_electronico = ?, fecha_contratacion = ?, id_departamento = ?, id_puesto = ? WHERE id_empleado = ?',
      [nombre, apellido, fecha_nacimiento, direccion, telefono, correo_electronico, fecha_contratacion, id_departamento, id_puesto, req.params.id]
    )
    
    res.json({ message: 'Employee updated successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete employee
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM Empleados WHERE id_empleado = ?', [req.params.id])
    res.json({ message: 'Employee deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
