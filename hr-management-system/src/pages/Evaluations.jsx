import { useState, useEffect } from 'react'
import { Plus, Star, Calendar, User } from 'lucide-react'

const Evaluations = () => {
  const [evaluations, setEvaluations] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    id_empleado: '',
    fecha_evaluacion: '',
    calificacion: '',
    comentarios: ''
  })

  useEffect(() => {
    const mockEvaluations = [
      {
        id_evaluacion: 1,
        empleado: 'Juan Pérez',
        puesto: 'Desarrollador Senior',
        fecha_evaluacion: '2024-06-15',
        calificacion: 4.5,
        comentarios: 'Excelente desempeño en proyectos críticos. Demuestra liderazgo técnico.'
      },
      {
        id_evaluacion: 2,
        empleado: 'María García',
        puesto: 'Gerente de RRHH',
        fecha_evaluacion: '2024-06-20',
        calificacion: 4.8,
        comentarios: 'Gestión excepcional del equipo. Implementó mejoras significativas en procesos.'
      },
      {
        id_evaluacion: 3,
        empleado: 'Carlos López',
        puesto: 'Ejecutivo de Ventas',
        fecha_evaluacion: '2024-07-01',
        calificacion: 4.2,
        comentarios: 'Cumplió objetivos de ventas. Buena relación con clientes.'
      },
      {
        id_evaluacion: 4,
        empleado: 'Ana Martínez',
        puesto: 'Especialista en Marketing',
        fecha_evaluacion: '2024-07-10',
        calificacion: 4.6,
        comentarios: 'Creatividad destacada en campañas. Excelentes resultados en redes sociales.'
      }
    ]
    setEvaluations(mockEvaluations)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const newEvaluation = {
      ...formData,
      id_evaluacion: evaluations.length + 1,
      empleado: 'Empleado',
      puesto: 'Puesto',
      calificacion: parseFloat(formData.calificacion)
    }
    setEvaluations([...evaluations, newEvaluation])
    closeModal()
  }

  const closeModal = () => {
    setShowModal(false)
    setFormData({
      id_empleado: '',
      fecha_evaluacion: '',
      calificacion: '',
      comentarios: ''
    })
  }

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-600'
    if (rating >= 4.0) return 'text-blue-600'
    if (rating >= 3.5) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getRatingBg = (rating) => {
    if (rating >= 4.5) return 'bg-green-100'
    if (rating >= 4.0) return 'bg-blue-100'
    if (rating >= 3.5) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Evaluaciones de Desempeño</h1>
          <p className="text-gray-600">Registro y seguimiento de evaluaciones</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Nueva Evaluación
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Star className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Calificación Promedio</p>
              <p className="text-2xl font-bold text-gray-800">4.53</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <User className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Evaluados</p>
              <p className="text-2xl font-bold text-gray-800">142</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Este Mes</p>
              <p className="text-2xl font-bold text-gray-800">24</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Star className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pendientes</p>
              <p className="text-2xl font-bold text-gray-800">18</p>
            </div>
          </div>
        </div>
      </div>

      {/* Evaluations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {evaluations.map((evaluation) => (
          <div key={evaluation.id_evaluacion} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {evaluation.empleado.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{evaluation.empleado}</h3>
                  <p className="text-sm text-gray-600">{evaluation.puesto}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full ${getRatingBg(evaluation.calificacion)}`}>
                <div className="flex items-center gap-1">
                  <Star size={16} className={getRatingColor(evaluation.calificacion)} fill="currentColor" />
                  <span className={`font-semibold ${getRatingColor(evaluation.calificacion)}`}>
                    {evaluation.calificacion}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar size={16} />
                <span>{evaluation.fecha_evaluacion}</span>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700 italic">"{evaluation.comentarios}"</p>
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    className={star <= evaluation.calificacion ? 'text-yellow-400' : 'text-gray-300'}
                    fill={star <= evaluation.calificacion ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Nueva Evaluación</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Empleado</label>
                <select
                  className="input-field"
                  value={formData.id_empleado}
                  onChange={(e) => setFormData({ ...formData, id_empleado: e.target.value })}
                  required
                >
                  <option value="">Seleccione un empleado</option>
                  <option value="1">Juan Pérez</option>
                  <option value="2">María García</option>
                  <option value="3">Carlos López</option>
                  <option value="4">Ana Martínez</option>
                </select>
              </div>

              <div>
                <label className="label">Fecha de Evaluación</label>
                <input
                  type="date"
                  className="input-field"
                  value={formData.fecha_evaluacion}
                  onChange={(e) => setFormData({ ...formData, fecha_evaluacion: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="label">Calificación (1-5)</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  className="input-field"
                  value={formData.calificacion}
                  onChange={(e) => setFormData({ ...formData, calificacion: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="label">Comentarios</label>
                <textarea
                  className="input-field"
                  rows="4"
                  value={formData.comentarios}
                  onChange={(e) => setFormData({ ...formData, comentarios: e.target.value })}
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  Crear Evaluación
                </button>
                <button type="button" onClick={closeModal} className="btn-secondary flex-1">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Evaluations
