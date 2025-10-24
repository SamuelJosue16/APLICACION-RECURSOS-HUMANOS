import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import employeesRoutes from './routes/employees.js'
import departmentsRoutes from './routes/departments.js'
import positionsRoutes from './routes/positions.js'
import salariesRoutes from './routes/salaries.js'
import evaluationsRoutes from './routes/evaluations.js'
import authRoutes from './routes/auth.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/employees', employeesRoutes)
app.use('/api/departments', departmentsRoutes)
app.use('/api/positions', positionsRoutes)
app.use('/api/salaries', salariesRoutes)
app.use('/api/evaluations', evaluationsRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'HR Management API is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
