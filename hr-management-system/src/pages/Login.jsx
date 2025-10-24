import { useState } from 'react'
import { Users, Lock } from 'lucide-react'

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulación de login - en producción esto haría una llamada al backend
    onLogin({
      nombre: 'Admin',
      rol: 'Administrador',
      id: 1
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
            <Users className="text-primary-600" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">HR Management</h1>
          <p className="text-gray-600">Sistema de Gestión de Recursos Humanos</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="label">Usuario</label>
            <input
              type="text"
              className="input-field"
              placeholder="Ingrese su usuario"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="label">Contraseña</label>
            <div className="relative">
              <input
                type="password"
                className="input-field"
                placeholder="Ingrese su contraseña"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required
              />
              <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-3 text-lg">
            Iniciar Sesión
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Demo: Cualquier usuario/contraseña</p>
        </div>
      </div>
    </div>
  )
}

export default Login
