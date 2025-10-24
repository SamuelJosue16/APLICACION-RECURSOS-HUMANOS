import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Building2, Users } from 'lucide-react'

const Departments = () => {
  const [departments, setDepartments] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [selectedDept, setSelectedDept] = useState(null)
  const [formData, setFormData] = useState({
    nombre_departamento: '',
    id_gerente: ''
  })

  useEffect(() => {
    const mockDepartments = [
      { id_departamento: 1, nombre_departamento: 'IT', gerente: 'Juan Pérez', empleados: 35 },
      { id_departamento: 2, nombre_departamento: 'RRHH', gerente: 'María García', empleados: 15 },
      { id_departamento: 3, nombre_departamento: 'Ventas', gerente: 'Carlos López', empleados: 28 },
      { id_departamento: 4, nombre_departamento: 'Marketing', gerente: 'Ana Martínez', empleados: 18 },
      { id_departamento: 5, nombre_departamento: 'Finanzas', gerente: 'Pedro Sánchez', empleados: 22 },
      { id_departamento: 6, nombre_departamento: 'Operaciones', gerente: 'Laura Rodríguez', empleados: 38 }
    ]
    setDepartments(mockDepartments)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedDept) {
      setDepartments(departments.map(dept =>
        dept.id_departamento === selectedDept.id_departamento
          ? { ...dept, ...formData }
          : dept
      ))
    } else {
      const newDept = {
        ...formData,
        id_departamento: departments.length + 1,
        gerente: 'Sin asignar',
        empleados: 0
      }
      setDepartments([...departments, newDept])
    }
    closeModal()
  }

  const handleEdit = (dept) => {
    setSelectedDept(dept)
    setFormData({
      nombre_departamento: dept.nombre_departamento,
      id_gerente: dept.id_gerente || ''
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('¿Está seguro de eliminar este departamento?')) {
      setDepartments(departments.filter(dept => dept.id_departamento !== id))
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedDept(null)
    setFormData({ nombre_departamento: '', id_gerente: '' })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Departamentos</h1>
          <p className="text-gray-600">Gestión de departamentos de la empresa</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Nuevo Departamento
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <div key={dept.id_departamento} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary-100 rounded-lg">
                  <Building2 className="text-primary-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{dept.nombre_departamento}</h3>
                  <p className="text-sm text-gray-600">ID: {dept.id_departamento}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(dept)}
                  className="text-green-600 hover:text-green-900"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(dept.id_departamento)}
                  className="text-red-600 hover:text-red-900"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Users size={16} className="text-gray-500" />
                <span className="text-gray-700">{dept.empleados} empleados</span>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-gray-600">Gerente</p>
                <p className="font-medium text-gray-800">{dept.gerente}</p>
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
              {selectedDept ? 'Editar Departamento' : 'Nuevo Departamento'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Nombre del Departamento</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.nombre_departamento}
                  onChange={(e) => setFormData({ ...formData, nombre_departamento: e.target.value })}
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  {selectedDept ? 'Actualizar' : 'Crear'}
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

export default Departments
