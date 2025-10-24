import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const router = express.Router()


router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    // Simulación de autenticación
    const user = {
      id: 1,
      nombre: 'Admin',
      rol: 'Administrador'
    }

    const token = jwt.sign(
      { id: user.id, rol: user.rol },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '24h' }
    )

    res.json({
      success: true,
      token,
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
