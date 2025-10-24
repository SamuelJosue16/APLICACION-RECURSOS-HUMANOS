import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Briefcase, DollarSign } from 'lucide-react'

const Positions = () => {
  const [positions, setPositions] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [selectedPos, setSelectedPos] = useState(null)
  const [formData, setFormData] = useState({
    titulo_puesto: '',
    descripcion: '',
    nivel_salarial_min: '',
    nivel_salarial_max: ''
  })

  useEffect(() => {
    const mockPositions = [
      {
        id_puesto: 1,
        titulo_puesto: 'Desarrollador Senior',
        descripcion: 'Desarrollo de software y liderazgo técnico',
        nivel_salarial_min: 60000,
        nivel_salarial_max: 85000
      },
      {
        id_puesto: 2,
        titulo_puesto: 'Gerente de RRHH',
        descripcion: 'Gestión del departamento de recursos humanos',
        nivel_salarial_min: 70000,
        nivel_salarial_max: 95000
      },
      {
        id_puesto: 3,
        titulo_puesto: 'Ejecutivo de Ventas',
        descripcion: 'Ventas y atención al cliente',
        nivel_salarial_min: 45000,
        nivel_salarial_max: 65000
      },
      {
        id_puesto: 4,
        titulo_puesto: 'Especialista en Marketing',
        descripcion: 'Estrategias de marketing digital',
        nivel_salarial_min: 40000,
        nivel_salarial_max: 60000
      },
      {
        id_puesto: 5,
        titulo_puesto: 'Analista Financiero',
        descripcion: 'Análisis financiero y reportes',
        nivel_salarial_min: 50000,
        nivel_salarial_max: 70000
      }
    ]
    setPositions(mockPositions)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedPos) {
      setPositions(positions.map(pos =>
        pos.id_puesto === selectedPos.id_puesto
          ? { ...pos, ...formData }
          : pos
      ))
    } else {
      const newPos = {
        ...formData,
        id_puesto: positions.length + 1,
        nivel_salarial_min: parseFloat(formData.nivel_salarial_min),
        nivel_salarial_max: parseFloat(formData.nivel_salarial_max)
      }
      setPositions([...positions, newPos])
    }
    closeModal()
  }

  const handleEdit = (pos) => {
    setSelectedPos(pos)
    setFormData({
      titulo_puesto: pos.titulo_puesto,
      descripcion: pos.descripcion,
      nivel_salarial_min: pos.nivel_salarial_min,
      nivel_salarial_max: pos.nivel_salarial_max
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('¿Está seguro de eliminar este puesto?')) {
      setPositions(positions.filter(pos => pos.id_puesto !== id))
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedPos(null)
    setFormData({
      titulo_puesto: '',
      descripcion: '',
      nivel_salarial_min: '',
      nivel_salarial_max: ''
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Puestos</h1>
          <p className="text-gray-600">Catálogo de puestos y rangos salariales</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Nuevo Puesto
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {positions.map((pos) => (
          <div key={pos.id_puesto} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Briefcase className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{pos.titulo_puesto}</h3>
                  <p className="text-sm text-gray-600">ID: {pos.id_puesto}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(pos)}
                  className="text-green-600 hover:text-green-900"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(pos.id_puesto)}
                  className="text-red-600 hover:text-red-900"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-4">{pos.descripcion}</p>

            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <DollarSign size={18} className="text-green-600" />
              <div className="flex-1">
                <p className="text-xs text-gray-600">Rango Salarial</p>
                <p className="font-semibold text-gray-800">
                  ${pos.nivel_salarial_min?.toLocaleString()} - ${pos.nivel_salarial_max?.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {selectedPos ? 'Editar Puesto' : 'Nuevo Puesto'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Título del Puesto</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.titulo_puesto}
                  onChange={(e) => setFormData({ ...formData, titulo_puesto: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="label">Descripción</label>
                <textarea
                  className="input-field"
                  rows="3"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Salario Mínimo</label>
                  <input
                    type="number"
                    className="input-field"
                    value={formData.nivel_salarial_min}
                    onChange={(e) => setFormData({ ...formData, nivel_salarial_min: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="label">Salario Máximo</label>
                  <input
                    type="number"
                    className="input-field"
                    value={formData.nivel_salarial_max}
                    onChange={(e) => setFormData({ ...formData, nivel_salarial_max: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  {selectedPos ? 'Actualizar' : 'Crear'}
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

export default Positions
